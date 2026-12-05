use crate::services::catalog::CatalogInteractionService;
use crate::services::catalog::{BidService, CatalogService};
use crate::services::order::OrderService;
use crate::settings::Settings;
use sqlx::{PgPool, postgres::PgConnectOptions};
use std::sync::Arc;

#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
    pub catalog_service: Arc<CatalogService>,
    pub bid_service: Arc<BidService>,
    pub order_service: Arc<OrderService>,
    pub interaction_service: Arc<CatalogInteractionService>,
}

impl AppState {
    pub async fn new(settings: Settings) -> Self {
        let db = Self::db(&settings).await;

        let catalog_service = Arc::new(CatalogService::new(db.clone()));
        let bid_service = Arc::new(BidService::new(db.clone()));
        let order_service = Arc::new(OrderService::new(db.clone()));
        let interaction_service = Arc::new(CatalogInteractionService::new(db.clone()));

        Self {
            db,
            catalog_service,
            bid_service,
            order_service,
            interaction_service,
        }
    }

    async fn db(settings: &Settings) -> PgPool {
        let connect_options = PgConnectOptions::new()
            .host(&settings.db_host)
            .username(&settings.db_username)
            .password(&settings.db_password)
            .database(&settings.db_name);

        PgPool::connect_with(connect_options)
            .await
            .expect("Failed to connect to database")
    }
}
