pub mod dto;
pub mod endpoints;

use crate::app_state::AppState;
use axum::{Router, routing::post};

pub fn get_router() -> Router<AppState> {
    Router::new()
        .route("/register", post(endpoints::register_handler))
        .route("/login", post(endpoints::login_handler))
}
