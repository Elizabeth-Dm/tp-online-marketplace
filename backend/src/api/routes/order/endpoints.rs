use super::dto::CreateOrderRequest;
use crate::app_state::AppState;
use crate::services::order::OrderResult;
use axum::{Json, extract::State, http::StatusCode, response::IntoResponse};

pub async fn create_order_handler(
    State(state): State<AppState>,
    Json(payload): Json<CreateOrderRequest>,
) -> impl IntoResponse {
    match state
        .order_service
        .create_order(
            payload.product_id,
            payload.address,
            payload.phone_number,
            payload.comment,
        )
        .await
    {
        Ok(OrderResult::Success(order)) => (StatusCode::CREATED, Json(order)).into_response(),
        Ok(OrderResult::ProductNotFound) => {
            (StatusCode::NOT_FOUND, "Product not found").into_response()
        }
        Ok(OrderResult::ProductAlreadySold) => {
            (StatusCode::CONFLICT, "Product is already sold").into_response()
        }
        Err(err) => {
            eprintln!("Database error creating order: {:?}", err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
    }
}

pub async fn list_orders_handler(State(state): State<AppState>) -> impl IntoResponse {
    match state.order_service.list_orders().await {
        Ok(orders) => (StatusCode::OK, Json(orders)).into_response(),
        Err(err) => {
            eprintln!("Database error fetching orders list: {:?}", err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
    }
}
