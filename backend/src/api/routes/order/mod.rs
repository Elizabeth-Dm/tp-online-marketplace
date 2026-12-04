pub mod dto;
pub mod endpoints;

use crate::app_state::AppState;
use axum::{
    Router,
    routing::{get, post},
};

pub fn get_router() -> Router<AppState> {
    Router::new()
        .route("/", post(endpoints::create_order_handler))
        .route("/", get(endpoints::list_orders_handler))
}
