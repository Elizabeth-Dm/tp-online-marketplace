use sqlx::{PgPool, postgres::PgConnectOptions};

use crate::settings::Settings;

#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
}

impl AppState {
    pub async fn new(settings: Settings) -> Self {
        Self {
            db: Self::db(&settings).await,
        }
    }

    async fn db(settings: &Settings) -> PgPool {
        let connect_options = PgConnectOptions::new()
            .host("localhost")
            .username(&settings.db_username)
            .password(&settings.db_password)
            .database(&settings.db_name);

        PgPool::connect_with(connect_options)
            .await
            .expect("Failed to connect to database")
    }
}
