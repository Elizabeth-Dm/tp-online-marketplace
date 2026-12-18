use serde::Deserialize;
use utoipa::ToSchema;

use crate::schemas::product::ProductKind;

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AskQuestionRequest {
    pub question: String,
}

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AnswerQuestionRequest {
    pub answer: String,
}

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PlaceBidRequest {
    pub amount: u64,
    pub user_id: i64,
}

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateProductRequest {
    pub name: String,
    pub description: String,
    pub kind: ProductKind,

    pub seller_name: String,
    pub seller_avatar_url: String,

    pub photos: Vec<String>,
    pub price: u64,
    pub is_auction: bool,
}

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct EditProductRequest {
    pub name: Option<String>,
    pub description: Option<String>,
    pub price: Option<u64>,
}

#[derive(ToSchema, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SendReviewRequest {
    pub product_id: i64,
    pub rating: u8,

    pub comment: String,
}

#[derive(serde::Deserialize)]
pub struct EditProductQuery {
    pub id: i64,
}
