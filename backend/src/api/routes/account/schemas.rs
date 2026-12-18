use serde::{Deserialize, Serialize};
use utoipa::ToSchema;
use uuid::Uuid;

use crate::schemas::account::{AccountKind, ProfileData};

#[derive(ToSchema, Deserialize)]
#[serde(rename = "camelCase")]
pub struct CredentialsData {
    pub login: String,
    pub password: String,
}

#[derive(ToSchema, Serialize)]
#[serde(rename = "camelCase")]
pub struct SuccessAuthData {
    pub profile: ProfileData,
    pub access_token: String,
}

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RegisterData {
    pub login: String,
    pub password: String,
    pub first_name: String,
    pub last_name: String,
    pub kind: AccountKind,
}

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PasswordResetRequest {
    pub email: String,
}
