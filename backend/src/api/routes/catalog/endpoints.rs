use super::dto::{AnswerQuestionRequest, AskQuestionRequest, PasswordResetRequest};
use crate::app_state::AppState;
use crate::services::catalog::filters::ProductParams;
use crate::services::catalog::questions::{AnswerResult, QuestionResult};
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

pub async fn password_reset_handler(
    State(state): State<AppState>,
    Json(payload): Json<PasswordResetRequest>,
) -> impl IntoResponse {
    match state
        .interaction_service
        .request_password_reset(&payload.email)
        .await
    {
        Ok(_) => (
            StatusCode::OK,
            Json("If account exists, email will be sent"),
        )
            .into_response(),
        Err(_) => (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response(),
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
