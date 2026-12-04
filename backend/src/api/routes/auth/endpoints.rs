use super::dto::{AuthResponse, LoginRequest, RegisterRequest};
use crate::app_state::AppState;
use crate::services::auth::access_token::create_access_token;
use crate::services::auth::account::{auth_user, register_user};
use crate::services::auth::errors::AuthError;
use axum::{Json, extract::State, http::StatusCode, response::IntoResponse};

pub async fn register_handler(
    State(state): State<AppState>,
    Json(payload): Json<RegisterRequest>,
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
        Ok(profile) => {
            let token = create_access_token(profile.user_id).await;
            (
                StatusCode::CREATED,
                Json(AuthResponse {
                    access_token: token,
                    profile,
                }),
            )
                .into_response()
        }
        Err(AuthError::UserAlreadyExists) => {
            (StatusCode::CONFLICT, "User already exists").into_response()
        }
        _ => (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response(),
    }
}

pub async fn login_handler(
    State(state): State<AppState>,
    Json(payload): Json<LoginRequest>,
) -> impl IntoResponse {
    match auth_user(&payload.login, &payload.password, &state.db).await {
        Ok(profile) => {
            let token = create_access_token(profile.user_id).await;
            (
                StatusCode::OK,
                Json(AuthResponse {
                    access_token: token,
                    profile,
                }),
            )
                .into_response()
        }
        Err(AuthError::InvalidCredentials) => {
            (StatusCode::UNAUTHORIZED, "Invalid login or password").into_response()
        }
        _ => (StatusCode::INTERNAL_SERVER_ERROR, "Internal server error").into_response(),
    }
}
