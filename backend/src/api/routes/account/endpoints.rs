use axum::{Json, Router, extract::State, http::StatusCode, response::IntoResponse, routing::post};

use crate::{
    api::routes::account::schemas::{
        CredentialsData, PasswordResetRequest, RegisterData, SuccessAuthData,
    },
    app_state::AppState,
    services::auth::{
        access_token::create_access_token,
        account::{auth_user, register_user},
        errors::AuthError,
    },
};

async fn _auth(state: State<AppState>, Json(json): Json<CredentialsData>) -> impl IntoResponse {
    let Ok(profile_data) = auth_user(&json.login, &json.password, &state.db).await else {
        return (StatusCode::BAD_REQUEST, "Invalid credentials").into_response();
    };

    let body = Json(SuccessAuthData {
        access_token: create_access_token(profile_data.user_id).await,
        profile: profile_data,
    });
    (StatusCode::OK, body).into_response()
}

async fn _reg(
    State(state): State<AppState>,
    Json(payload): Json<RegisterData>,
) -> impl IntoResponse {
    match register_user(
        &payload.login,
        &payload.password,
        &payload.first_name,
        &payload.last_name,
        payload.kind,
        &state.db,
    )
    .await
    {
        Ok(profile) => (
            StatusCode::CREATED,
            Json(SuccessAuthData {
                access_token: create_access_token(profile.user_id).await,
                profile,
            }),
        )
            .into_response(),
        Err(AuthError::UserAlreadyExists) => {
            (StatusCode::CONFLICT, "User already exists").into_response()
        }
        _ => (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response(),
    }
}

pub async fn _reset_password(
    State(state): State<AppState>,
    Json(payload): Json<PasswordResetRequest>,
) -> impl IntoResponse {
    match state
        .interaction_service
        .request_password_reset(&payload.email)
        .await
    {
        Ok(_) => (
            StatusCode::OK,
            Json("If account exists, email will be sent"),
        )
            .into_response(),
        Err(_) => (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response(),
    }
}

pub fn get_router() -> Router<AppState> {
    Router::new()
        .route("/auth", post(_auth))
        .route("/reg", post(_reg))
        .route("/recovery", post(_reset_password))
}
