use serde::{Deserialize, Serialize};
use uuid::Uuid;

use crate::schemas::account::ProfileData;

#[derive(Deserialize)]
#[serde(rename = "camelCase")]
pub struct AuthData {
    pub login: String,
    pub password: String,
}

#[derive(Serialize)]
#[serde(rename = "camelCase")]
pub struct SuccessAuthData {
    pub profile: ProfileData,
    pub access_token: Uuid,
}
