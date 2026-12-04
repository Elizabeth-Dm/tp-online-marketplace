use std::str::FromStr;

use sqlx::PgPool;

use crate::{
    schemas::account::{AccountData, AccountKind},
    services::auth::{errors::AuthError, password::check_password_hash},
};

impl FromStr for AccountKind {
    type Err = ();

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        match s {
            "admin" => Ok(Self::Admin),
            "seller" => Ok(Self::Seller),
            "buyer" => Ok(Self::Buyer),
            _ => Err(()),
        }
    }
}

#[derive(sqlx::FromRow)]
struct AccountRow {
    id: i64,
    first_name: String,
    last_name: String,
    kind: String,
    password_hash: String,
}

pub async fn auth_user(
    login: &str,
    password: &str,
    pool: &PgPool,
) -> Result<AccountData, AuthError> {
    let row = sqlx::query_as::<_, AccountRow>(
        r#"SELECT id, first_name, last_name, kind, password_hash FROM accounts WHERE login = $1"#,
    )
    .bind(login)
    .fetch_optional(pool)
    .await
    .map_err(|_| AuthError::SomethingWentWrong)?
    .ok_or(AuthError::SomethingWentWrong)?;

    if !check_password_hash(password, &row.password_hash) {
        return Err(AuthError::InvalidCredentials);
    }

    let account_kind =
        AccountKind::from_str(&row.kind).map_err(|_| AuthError::SomethingWentWrong)?;

    Ok(AccountData {
        user_id: row.id,
        kind: account_kind,
        first_name: row.first_name,
        last_name: row.last_name,
    })
}
