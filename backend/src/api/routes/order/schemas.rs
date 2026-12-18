use serde::Deserialize;
use utoipa::ToSchema;

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateOrderRequest {
    pub product_id: i64,
    pub address: String,
    pub phone_number: String,
    pub comment: String,
}
