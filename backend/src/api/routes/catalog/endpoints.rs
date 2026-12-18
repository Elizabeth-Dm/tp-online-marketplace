use crate::api::extractors::ApiUser;
use crate::api::helpers::{
    UPLOADS_DIR, UploadError, parse_json_field, resolve_image_ext, save_image_field,
};
use crate::api::routes::catalog::bids::place_bid_handler;
use crate::api::routes::catalog::schemas::{
    AnswerQuestionRequest, AskQuestionRequest, CreateProductRequest, EditProductQuery,
    EditProductRequest,
};
use crate::app_state::AppState;
use crate::schemas::product::ProductParams;
use crate::services::catalog::products::EditProductResult;
use crate::services::catalog::questions::{AnswerResult, QuestionResult};
use axum::extract::Multipart;
use axum::extract::{Path, Query, State};
use axum::http::StatusCode;
use axum::response::{IntoResponse, Response};
use axum::routing::{get, post, put};
use axum::{Json, Router};
use uuid::Uuid;

fn db_error(context: &str, err: impl std::fmt::Debug) -> Response {
    eprintln!("Database error {context}: {err:?}");
    (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
}

pub async fn list_products_handler(
    State(state): State<AppState>,
    Query(params): Query<ProductParams>,
) -> impl IntoResponse {
    if params
        .search
        .as_deref()
        .is_some_and(|s| !s.trim().is_empty())
    {
        return (StatusCode::NOT_FOUND, "Search is not implemented yet").into_response();
    }

    match state.catalog_service.list_products(params).await {
        Ok(products) => (StatusCode::OK, Json(products)).into_response(),
        Err(err) => db_error("fetching product list", err),
    }
}

pub async fn list_my_products_handler(
    State(state): State<AppState>,
    ApiUser(user_id): ApiUser,
) -> impl IntoResponse {
    match state.catalog_service.list_my_products(user_id).await {
        Ok(products) => (StatusCode::OK, Json(products)).into_response(),
        Err(err) => db_error("fetching my product list", err),
    }
}

pub async fn get_product_handler(
    State(state): State<AppState>,
    Path(id): Path<i64>,
) -> impl IntoResponse {
    match state.catalog_service.get_product_by_id(id).await {
        Ok(Some(product)) => (StatusCode::OK, Json(product)).into_response(),
        Ok(None) => (StatusCode::NOT_FOUND, "Product not found").into_response(),
        Err(err) => db_error(&format!("fetching product {id}"), err),
    }
}

pub async fn ask_question_handler(
    State(state): State<AppState>,
    Path(id): Path<i64>,
    Json(payload): Json<AskQuestionRequest>,
) -> impl IntoResponse {
    match state
        .interaction_service
        .add_question(id, payload.question)
        .await
    {
        Ok(QuestionResult::Success) => {
            (StatusCode::CREATED, Json("Question added")).into_response()
        }
        Ok(QuestionResult::ProductNotFound) => {
            (StatusCode::NOT_FOUND, "Product not found").into_response()
        }
        Err(err) => db_error("adding question", err),
    }
}

pub async fn answer_question_handler(
    State(state): State<AppState>,
    Path((product_id, question_id)): Path<(i64, i64)>,
    Json(payload): Json<AnswerQuestionRequest>,
) -> impl IntoResponse {
    match state
        .interaction_service
        .answer_question(product_id, question_id, payload.answer)
        .await
    {
        Ok(AnswerResult::Success) => (StatusCode::OK, Json("Answer updated")).into_response(),
        Ok(AnswerResult::ProductNotFound) => {
            (StatusCode::NOT_FOUND, "Product not found").into_response()
        }
        Ok(AnswerResult::QuestionNotFound) => {
            (StatusCode::NOT_FOUND, "Question not found").into_response()
        }
        Err(err) => db_error("answering question", err),
    }
}

async fn parse_create_product_multipart(
    mut multipart: Multipart,
) -> Result<(CreateProductRequest, Vec<String>), UploadError> {
    let mut payload: Option<CreateProductRequest> = None;
    let mut saved_photos = Vec::new();

    while let Some(field) = multipart.next_field().await.map_err(|err| {
        (
            StatusCode::BAD_REQUEST,
            format!("Invalid multipart body: {err}"),
        )
    })? {
        match field.name() {
            Some("data") => payload = Some(parse_json_field(field).await?),
            Some("images") => saved_photos.push(save_image_field(field).await?),
            _ => {}
        }
    }

    let payload =
        payload.ok_or_else(|| (StatusCode::BAD_REQUEST, "Missing 'data' field".to_owned()))?;

    Ok((payload, saved_photos))
}

pub async fn _create_product(
    State(state): State<AppState>,
    ApiUser(user_id): ApiUser,
    multipart: Multipart,
) -> impl IntoResponse {
    let (mut payload, saved_photos) = match parse_create_product_multipart(multipart).await {
        Ok(res) => res,
        Err(err) => return err.into_response(),
    };

    payload.photos.extend(saved_photos);

    match state
        .catalog_service
        .create_product(
            user_id,
            payload.name,
            payload.description,
            payload.kind,
            payload.seller_name,
            payload.seller_avatar_url,
            payload.photos,
            payload.price,
            payload.is_auction,
        )
        .await
    {
        Ok(product) => (StatusCode::OK, Json(product)).into_response(),
        Err(err) => db_error("creating product", err),
    }
}

pub async fn _edit_product(
    State(state): State<AppState>,
    ApiUser(user_id): ApiUser,
    Query(query): Query<EditProductQuery>,
    Json(payload): Json<EditProductRequest>,
) -> impl IntoResponse {
    match state
        .catalog_service
        .edit_product(
            query.id,
            user_id,
            payload.name,
            payload.description,
            payload.price,
        )
        .await
    {
        Ok(EditProductResult::Success) => (StatusCode::OK, Json("ok")).into_response(),
        Ok(EditProductResult::Forbidden) => {
            (StatusCode::FORBIDDEN, "Not the product owner").into_response()
        }
        Ok(EditProductResult::NotFound) => {
            (StatusCode::NOT_FOUND, "Product not found").into_response()
        }
        Err(err) => db_error("editing product", err),
    }
}

pub fn get_router() -> Router<AppState> {
    Router::new()
        .route("/products", get(list_products_handler))
        .route("/my-products", get(list_my_products_handler))
        .route("/products/{id}", get(get_product_handler))
        .route("/products/{id}/bid", post(place_bid_handler))
        .route("/products/{id}/questions", post(ask_question_handler))
        .route(
            "/products/{product_id}/questions/{question_id}/answer",
            post(answer_question_handler),
        )
        .route("/create-product", post(_create_product))
        .route("/edit-product", put(_edit_product))
}
