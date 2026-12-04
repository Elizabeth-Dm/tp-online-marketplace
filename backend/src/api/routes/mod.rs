pub mod account;
pub mod auth;
pub mod catalog;
pub mod order;

use crate::app_state::AppState;
use axum::{
    Router,
    routing::{get, post},
};

pub fn get_catalog_router() -> Router<AppState> {
    Router::new()
        .route("/products", get(catalog::endpoints::list_products_handler))
        .route(
            "/products/:id",
            get(catalog::endpoints::get_product_handler),
        )
        .route("/products/:id/bid", post(catalog::bids::place_bid_handler))
}
