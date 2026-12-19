use serde::{Deserialize, Serialize};
use utoipa::ToSchema;

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SendReviewRequest {
    pub product_id: i64,
    pub rating: u8,

    pub comment: String,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ReviewData {
    pub first_name: String,
    pub last_name: String,

    pub rating: u8,
    pub comment: String,
}
