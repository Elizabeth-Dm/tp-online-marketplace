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
pub struct ProfileData {
    pub user_id: i64,
    pub kind: AccountKind,

    pub first_name: String,
    pub last_name: String,
}

#[derive(ToSchema, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AccountData {
    #[serde(flatten)]
    pub profile: ProfileData,

    pub email: String,
    pub address: String,
    pub phone_number: String,
}
