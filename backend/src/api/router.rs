use super::routes;
use crate::app_state::AppState;
use axum::Router;

pub fn get_api_router() -> Router<AppState> {
    Router::new()
        .nest("/account", routes::account::get_router())
        .nest("/catalog", routes::catalog::get_router())
        .nest("/orders", routes::order::get_router())
        .route("/health", axum::routing::get(async || "true"))
}
