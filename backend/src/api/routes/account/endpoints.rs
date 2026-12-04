use axum::{Json, Router, extract::State, http::StatusCode, response::IntoResponse, routing::post};

use crate::{
    api::routes::account::schemas::{AuthData, SuccessAuthData},
    app_state::AppState,
    services::auth::{access_token::create_access_token, account::auth_user},
};

async fn _auth(state: State<AppState>, Json(json): Json<AuthData>) -> impl IntoResponse {
    let Ok(account_data) = auth_user(&json.login, &json.password, &state.db).await else {
        return (StatusCode::BAD_REQUEST, "Invalid credentials").into_response();
    };

    let body = Json(SuccessAuthData {
        access_token: create_access_token(account_data.user_id).await,
        account: account_data,
    });
    (StatusCode::OK, body).into_response()
}

pub fn get_router() -> Router<AppState> {
    Router::new().route("/auth", post(_auth))
}
