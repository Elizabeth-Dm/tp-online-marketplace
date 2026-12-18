use serde::Serialize;
use utoipa::ToSchema;

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ProductBid {
    pub amount: u64,
    pub user_id: i64,
    pub user_first_name: String,
    pub user_last_name: String,
}
