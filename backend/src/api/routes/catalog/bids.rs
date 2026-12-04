use crate::app_state::AppState;
use crate::services::catalog::bids::BidResult;
use axum::{
    Json,
    extract::{Path, State},
    http::StatusCode,
    response::IntoResponse,
};
use serde::Deserialize;

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PlaceBidRequest {
    pub amount: u64,
    pub user_id: i64,
}

pub async fn place_bid_handler(
    State(state): State<AppState>,
    Path(id): Path<i64>,
    Json(payload): Json<PlaceBidRequest>,
) -> impl IntoResponse {
    match state
        .bid_service
        .place_bid(id, payload.user_id, payload.amount)
        .await
    {
        Ok(BidResult::Success) => (StatusCode::OK, Json("Bid placed successfully")).into_response(),
        Ok(BidResult::ProductNotFound) => {
            (StatusCode::NOT_FOUND, "Product not found").into_response()
        }
        Ok(BidResult::NotAnAuction) => (
            StatusCode::BAD_REQUEST,
            "This product is not up for auction",
        )
            .into_response(),
        Ok(BidResult::AuctionEnded) => {
            (StatusCode::BAD_REQUEST, "The auction has already ended").into_response()
        }
        Ok(BidResult::BidTooLow { min_required }) => (
            StatusCode::UNPROCESSABLE_ENTITY,
            Json(format!("Bid too low. Minimum required: {}", min_required)),
        )
            .into_response(),
        Err(err) => {
            eprintln!(
                "Database error while placing a bid on product {}: {:?}",
                id, err
            );
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
    }
}
