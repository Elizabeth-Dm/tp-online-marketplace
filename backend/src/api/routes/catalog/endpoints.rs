use crate::services::catalog::CatalogService;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
    routing::get,
};
use serde::Deserialize;
use std::sync::Arc;

pub fn router(service: Arc<CatalogService>) -> Router {
    Router::new()
        .route("/products", get(list_products_handler))
        .route("/products/:id", get(get_product_handler))
        .with_state(service)
}

#[derive(Deserialize)]
struct ProductParams {
    search: Option<String>,
}

async fn list_products_handler(
    State(service): State<Arc<CatalogService>>,
    Query(params): Query<ProductParams>,
) -> impl IntoResponse {
    if let Some(ref search_term) = params.search {
        if !search_term.trim().is_empty() {
            return (StatusCode::NOT_FOUND, "Search is not implemented yet").into_response();
        }
    }

    match service.list_products().await {
        Ok(products) => (StatusCode::OK, Json(products)).into_response(),
        Err(err) => {
            tracing::error!("Database error fetching product list: {:?}", err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
    }
}

async fn get_product_handler(
    State(service): State<Arc<CatalogService>>,
    Path(id): Path<i64>,
) -> impl IntoResponse {
    match service.get_product_by_id(id).await {
        Ok(Some(product)) => (StatusCode::OK, Json(product)).into_response(),
        Ok(None) => (StatusCode::NOT_FOUND, "Product not found").into_response(),
        Err(err) => {
            tracing::error!("Database error fetching product {}: {:?}", id, err);
            (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response()
        }
    }
}
