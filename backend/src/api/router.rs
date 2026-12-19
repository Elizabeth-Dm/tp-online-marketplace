use super::routes;
use crate::app_state::AppState;
use axum::{
    Router,
    http::{HeaderValue, header::X_CONTENT_TYPE_OPTIONS},
};
use tower::ServiceBuilder;
use tower_http::{services::ServeDir, set_header::SetResponseHeaderLayer};

pub fn get_api_router() -> Router<AppState> {
    let uploads_service = ServiceBuilder::new()
        .layer(SetResponseHeaderLayer::overriding(
            X_CONTENT_TYPE_OPTIONS,
            HeaderValue::from_static("nosniff"),
        ))
        .service(ServeDir::new("uploads"));

    Router::new()
        .nest("/account", routes::account::get_router())
        .nest("/catalog", routes::catalog::get_router())
        .nest("/orders", routes::order::get_router())
        .nest("/reviews", routes::reviews::get_router())
        .nest_service("/uploads", uploads_service)
        .route("/health", axum::routing::get(async || "true"))
}
