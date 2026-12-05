use super::routes::{account, auth, get_catalog_router, order};
use crate::app_state::AppState;
use axum::Router;

pub fn get_api_router() -> Router<AppState> {
    Router::new()
        .nest("/account", account::get_router())
        .nest("/auth", auth::get_router())
        .nest("/catalog", get_catalog_router())
        .nest("/orders", order::get_router())
        .route("/health", axum::routing::get(async || "true"))
}
