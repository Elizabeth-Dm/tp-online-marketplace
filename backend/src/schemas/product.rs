use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use utoipa::ToSchema;

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum ProductKind {
    Collectible,
    Home,
    Electronic,
    Clothing,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum ProductStatus {
    Active,
    Auction,
    Sold,
}

#[derive(ToSchema, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProductQuestion {
    pub question: String,
    pub answer: Option<String>,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct BaseProductData {
    pub name: String,
    pub description: String,
    pub kind: ProductKind,
    pub status: ProductStatus,

    pub seller_name: String,
    pub seller_avatar_url: String,

    pub photos: Vec<String>,
    pub questions: Vec<ProductQuestion>,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DefaultProductData {
    #[serde(flatten)]
    pub base: BaseProductData,

    pub price: u64,
    pub rating: u8,
    pub reviews_count: u8,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AuctionProductData {
    #[serde(flatten)]
    pub base: BaseProductData,

    pub last_bid_price: u64,
    pub bids_count: u64,
    pub auction_end_date: DateTime<Utc>,
}

#[derive(ToSchema, Serialize)]
#[serde(tag = "type", rename_all = "kebab-case")]
pub enum ProductData {
    Default(DefaultProductData),
    Auction(AuctionProductData),
}
