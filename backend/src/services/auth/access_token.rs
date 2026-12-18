use std::sync::OnceLock;

use chrono::{Duration, Utc};
use jsonwebtoken::{Algorithm, DecodingKey, EncodingKey, Header, Validation, decode, encode};
use serde::{Deserialize, Serialize};

const ACCESS_TOKEN_TTL_HOURS: i64 = 6;

#[derive(Debug, Serialize, Deserialize)]
struct AccessTokenClaims {
    sub: String,
    iat: usize,
    exp: usize,
}

fn jwt_secret() -> &'static [u8] {
    static SECRET: OnceLock<Vec<u8>> = OnceLock::new();
    SECRET
        .get_or_init(|| {
            std::env::var("JWT_SECRET")
                .unwrap_or("secret_token".to_string())
                .into_bytes()
        })
        .as_slice()
}

pub async fn create_access_token(user_id: i64) -> String {
    let now = Utc::now();
    let claims = AccessTokenClaims {
        sub: user_id.to_string(),
        iat: now.timestamp().max(0) as usize,
        exp: (now + Duration::hours(ACCESS_TOKEN_TTL_HOURS))
            .timestamp()
            .max(0) as usize,
    };

    encode(
        &Header::new(Algorithm::HS256),
        &claims,
        &EncodingKey::from_secret(jwt_secret()),
    )
    .expect("failed to encode JWT access token")
}

pub async fn get_user_id_by_access_token(token: &str) -> Option<i64> {
    let mut validation = Validation::new(Algorithm::HS256);
    validation.validate_exp = true;

    let token_data =
        decode::<AccessTokenClaims>(token, &DecodingKey::from_secret(jwt_secret()), &validation)
            .ok()?;

    token_data.claims.sub.parse::<i64>().ok()
}
