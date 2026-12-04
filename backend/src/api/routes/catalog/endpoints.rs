use crate::app_state::AppState;
use axum::{
    Json,
    extract::{Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
};
use serde::Deserialize;

#[derive(Deserialize)]
pub struct ProductParams {
    pub search: Option<String>,
}

pub async fn list_products_handler(
    State(state): State<AppState>,
    Query(params): Query<ProductParams>,
) -> impl IntoResponse {
    if let Some(ref search_term) = params.search {
        if !search_term.trim().is_empty() {
            return (StatusCode::NOT_FOUND, "Search is not implemented yet").into_response();
        }
    }

    match state.catalog_service.list_products().await {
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
