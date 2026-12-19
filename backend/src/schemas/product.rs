use chrono::{DateTime, Utc};
use serde::{Deserialize, Deserializer, Serialize};
use strum::AsRefStr;
use utoipa::ToSchema;

#[derive(ToSchema, Serialize, Deserialize, AsRefStr)]
#[serde(rename_all = "camelCase")]
pub enum ProductKind {
    Collectible,
    Home,
    Electronic,
    Clothing,
}

#[derive(ToSchema, Serialize, Deserialize, Clone, AsRefStr, PartialEq)]
#[serde(rename_all = "camelCase")]
#[strum(serialize_all = "camelCase")]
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
    pub id: i64,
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

#[derive(ToSchema, Deserialize, Clone, AsRefStr, PartialEq)]
#[serde(rename_all = "camelCase")]
#[strum(serialize_all = "camelCase")]
pub enum ListProductsCategory {
    All,
    Collectible,
    Home,
    Electronic,
    Clothing,
}

fn deserialize_sales_type<'de, D>(deserializer: D) -> Result<Option<Vec<ProductStatus>>, D::Error>
where
    D: Deserializer<'de>,
{
    let raw = Option::<String>::deserialize(deserializer)?;
    let Some(raw) = raw else {
        return Ok(None);
    };

    let mut items = Vec::new();
    for part in raw.split(',').map(str::trim).filter(|s| !s.is_empty()) {
        let status = match part.to_ascii_lowercase().as_str() {
            "active" => ProductStatus::Active,
            "auction" => ProductStatus::Auction,
            "sold" => ProductStatus::Sold,
            other => {
                return Err(serde::de::Error::custom(format!(
                    "unknown salesType: {other}"
                )));
            }
        };
        items.push(status);
    }

    if items.is_empty() {
        Ok(None)
    } else {
        Ok(Some(items))
    }
}

#[derive(ToSchema, Deserialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct ProductParams {
    pub search: Option<String>,
    pub category: Option<ListProductsCategory>,
    pub price_from: Option<i64>,
    pub price_to: Option<i64>,
    #[serde(default, deserialize_with = "deserialize_sales_type")]
    pub sales_type: Option<Vec<ProductStatus>>,
}
