use serde::Serialize;
use utoipa::ToSchema;

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum AccountKind {
    Admin,
    Seller,
    Buyer,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AccountData {
    pub user_id: i64,
    pub kind: AccountKind,

    pub first_name: String,
    pub last_name: String,
}
