use axum::Router;
use backend::{api, app_state::AppState, openapi::save_openapi, settings::Settings};
use tokio::net::TcpListener;

#[tokio::main]
async fn main() {
    dotenvy::dotenv().ok();
    let settings = Settings::new().unwrap();

    save_openapi("../openapi.json");

    let app_state = AppState::new(settings).await;

    let _ = sqlx::migrate!("./migrations").run(&app_state.db).await;

    let app = Router::new()
        .nest("/api", api::get_api_router())
        .with_state(app_state);

    let listener = TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
