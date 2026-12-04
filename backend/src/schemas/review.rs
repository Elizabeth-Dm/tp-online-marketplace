use serde::Serialize;
use utoipa::ToSchema;

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ReviewData {
    pub first_name: String,
    pub last_name: String,

    pub rating: u8,
    pub comment: String,
}
