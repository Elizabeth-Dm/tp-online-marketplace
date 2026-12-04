use chrono::{DateTime, Utc};
use serde::Serialize;
use utoipa::ToSchema;

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum OrderStatus {
    AwaitPayment,
    AwaitShipment,
    Delivering,
    Complete,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OrderData {
    pub id: u64,
    pub status: OrderStatus,

    pub address: String,
    pub phone_number: String,
    pub comment: String,

    pub creation_date: DateTime<Utc>,
    pub delivery_date: DateTime<Utc>,
    pub delivered_date: Option<DateTime<Utc>>,

    pub product_name: String,
    pub seller_name: String,

    pub product_id: u64,
    pub product_price: u64,
    pub delivery_price: u64,
}
