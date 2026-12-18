use crate::api::routes::catalog::bids::place_bid_handler;
use crate::api::routes::catalog::schemas::{
    AnswerQuestionRequest, AskQuestionRequest, CreateProductRequest, EditProductRequest,
};
use crate::app_state::AppState;
use crate::schemas::product::{
    BaseProductData, DefaultProductData, ProductData, ProductParams, ProductStatus,
};
use crate::services::catalog::questions::{AnswerResult, QuestionResult};
use axum::Router;
use axum::routing::{get, post, put};
use axum::{
    Json,
    extract::{Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
};

pub async fn list_products_handler(
    State(state): State<AppState>,
    Query(params): Query<ProductParams>,
) -> impl IntoResponse {
    if let Some(ref search_term) = params.search {
        if !search_term.trim().is_empty() {
            return (StatusCode::NOT_FOUND, "Search is not implemented yet").into_response();
        }
    }

    match state.catalog_service.list_products(params).await {
        Ok(products) => (StatusCode::OK, Json(products)).into_response(),
        Err(err) => {
            eprintln!("Database error fetching product list: {:?}", err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
    }
}

pub async fn get_product_handler(
    State(state): State<AppState>,
    Path(id): Path<i64>,
) -> impl IntoResponse {
    match state.catalog_service.get_product_by_id(id).await {
        Ok(Some(product)) => (StatusCode::OK, Json(product)).into_response(),
        Ok(None) => (StatusCode::NOT_FOUND, "Product not found").into_response(),
        Err(err) => {
            eprintln!("Database error fetching product {}: {:?}", id, err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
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
        Err(err) => {
            eprintln!("Database error adding question: {:?}", err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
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
        Err(err) => {
            eprintln!("Database error answering question: {:?}", err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
    }
}

pub async fn _create_product(
    // State(state): State<AppState>,
    Json(payload): Json<CreateProductRequest>,
) -> impl IntoResponse {
    let product = ProductData::Default(DefaultProductData {
        base: BaseProductData {
            name: payload.name,
            description: payload.description,
            kind: payload.kind,
            status: ProductStatus::Active,
            seller_name: payload.seller_name,
            seller_avatar_url: payload.seller_avatar_url,
            photos: payload.photos,
            questions: Vec::new(),
        },
        price: payload.price,
        rating: 0,
        reviews_count: 0,
    });

    (StatusCode::OK, Json(product)).into_response()
}

pub async fn _edit_product(
    // State(state): State<AppState>,
    Json(_payload): Json<EditProductRequest>,
) -> impl IntoResponse {
    (StatusCode::OK, Json("ok")).into_response()
}

pub fn get_router() -> Router<AppState> {
    Router::new()
        .route("/products", get(list_products_handler))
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
