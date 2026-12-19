use crate::api::extractors::ApiUser;
use crate::app_state::AppState;
use axum::extract::{Path, State};
use axum::http::StatusCode;
use axum::response::{IntoResponse, Response};
use axum::routing::{get, post};
use axum::{Json, Router};
use sqlx::Postgres;

use super::schemas::{ReviewData, SendReviewRequest};

#[derive(sqlx::FromRow)]
struct ReviewRow {
    first_name: String,
    last_name: String,
    rating: i32,
    comment: String,
}

fn db_error(context: &str, err: impl std::fmt::Debug) -> Response {
    eprintln!("Database error {context}: {err:?}");
    (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
}

pub async fn get_product_reviews_handler(
    State(state): State<AppState>,
    Path(product_id): Path<i64>,
) -> impl IntoResponse {
    let rows = match sqlx::query_as::<Postgres, ReviewRow>(
        r#"
        SELECT first_name, last_name, rating, comment
        FROM reviews
        WHERE product_id = $1
        ORDER BY id DESC
        "#,
    )
    .bind(product_id)
    .fetch_all(&state.db)
    .await
    {
        Ok(rows) => rows,
        Err(err) => return db_error("fetching product reviews", err),
    };

    let reviews: Vec<ReviewData> = rows
        .into_iter()
        .map(|row| ReviewData {
            first_name: row.first_name,
            last_name: row.last_name,
            rating: u8::try_from(row.rating).unwrap_or(0),
            comment: row.comment,
        })
        .collect();

    (StatusCode::OK, Json(reviews)).into_response()
}

pub async fn send_review_handler(
    State(state): State<AppState>,
    ApiUser(user_id): ApiUser,
    Json(payload): Json<SendReviewRequest>,
) -> impl IntoResponse {
    if !(1..=5).contains(&payload.rating) {
        return (StatusCode::BAD_REQUEST, "Rating must be between 1 and 5").into_response();
    }

    let mut tx = match state.db.begin().await {
        Ok(tx) => tx,
        Err(err) => return db_error("starting review transaction", err),
    };

    let author = match sqlx::query_as::<Postgres, (String, String)>(
        "SELECT first_name, last_name FROM accounts WHERE id = $1",
    )
    .bind(user_id)
    .fetch_optional(&mut *tx)
    .await
    {
        Ok(Some(author)) => author,
        Ok(None) => return (StatusCode::UNAUTHORIZED, "Account not found").into_response(),
        Err(err) => return db_error("fetching review author", err),
    };

    let inserted = match sqlx::query(
        r#"
        INSERT INTO reviews (product_id, first_name, last_name, rating, comment)
        SELECT p.id, $2, $3, $4, $5
        FROM products p
        WHERE p.id = $1
        "#,
    )
    .bind(payload.product_id)
    .bind(author.0)
    .bind(author.1)
    .bind(i32::from(payload.rating))
    .bind(payload.comment)
    .execute(&mut *tx)
    .await
    {
        Ok(res) => res.rows_affected(),
        Err(err) => return db_error("inserting review", err),
    };

    if inserted == 0 {
        return (StatusCode::NOT_FOUND, "Product not found").into_response();
    }

    if let Err(err) = sqlx::query(
        r#"
        UPDATE products p
        SET rating = COALESCE((SELECT ROUND(AVG(r.rating))::INT FROM reviews r WHERE r.product_id = p.id), 0),
            reviews_count = (SELECT COUNT(*)::INT FROM reviews r WHERE r.product_id = p.id)
        WHERE p.id = $1
        "#,
    )
    .bind(payload.product_id)
    .execute(&mut *tx)
    .await
    {
        return db_error("updating product rating", err);
    }

    if let Err(err) = tx.commit().await {
        return db_error("committing review transaction", err);
    }

    (StatusCode::CREATED, Json(serde_json::Value::Null)).into_response()
}

pub fn get_router() -> Router<AppState> {
    Router::new()
        .route("/", post(send_review_handler))
        .route("/products/{product_id}", get(get_product_reviews_handler))
}
