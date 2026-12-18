use crate::services::auth::access_token::get_user_id_by_access_token;
use axum::{
    extract::FromRequestParts,
    http::{StatusCode, header::AUTHORIZATION, request::Parts},
};

pub struct ApiUser(pub i64);

impl<S: Send + Sync> FromRequestParts<S> for ApiUser {
    type Rejection = (StatusCode, &'static str);

    async fn from_request_parts(parts: &mut Parts, _state: &S) -> Result<Self, Self::Rejection> {
        let token = parts
            .headers
            .get(AUTHORIZATION)
            .and_then(|v| v.to_str().ok())
            .and_then(|s| s.strip_prefix("Bearer "))
            .map(str::trim)
            .filter(|t| !t.is_empty())
            .ok_or((
                StatusCode::UNAUTHORIZED,
                "Missing or invalid Authorization header",
            ))?;

        let user_id = get_user_id_by_access_token(token)
            .await
            .ok_or((StatusCode::UNAUTHORIZED, "Invalid or expired token"))?;

        Ok(ApiUser(user_id))
    }
}
