use super::errors::AuthError;
use super::password::{check_password_hash, hash_password};
use crate::schemas::account::{AccountKind, ProfileData};
use sqlx::{PgPool, Postgres};
use std::str::FromStr;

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
) -> Result<ProfileData, AuthError> {
    let row = sqlx::query_as::<Postgres, AccountRow>(
        r#"SELECT id, first_name, last_name, kind, password_hash FROM accounts WHERE login = $1"#,
    )
    .bind(login)
    .fetch_optional(pool)
    .await
    .map_err(|_| AuthError::SomethingWentWrong)?
    .ok_or(AuthError::InvalidCredentials)?;

    if !check_password_hash(password, &row.password_hash) {
        return Err(AuthError::InvalidCredentials);
    }

    let account_kind =
        AccountKind::from_str(&row.kind).map_err(|_| AuthError::SomethingWentWrong)?;

    Ok(ProfileData {
        user_id: row.id,
        kind: account_kind,
        first_name: row.first_name,
        last_name: row.last_name,
    })
}

pub async fn register_user(
    login: &str,
    password: &str,
    first_name: &str,
    last_name: &str,
    kind: AccountKind,
    pool: &PgPool,
) -> Result<ProfileData, AuthError> {
    let hashed = hash_password(password).map_err(|_| AuthError::SomethingWentWrong)?;
    let kind_str = match kind {
        AccountKind::Admin => "admin",
        AccountKind::Seller => "seller",
        AccountKind::Buyer => "buyer",
    };

    let row = sqlx::query_as::<Postgres, AccountRow>(
        r#"
        INSERT INTO accounts (login, password_hash, first_name, last_name, kind)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, first_name, last_name, kind, password_hash
        "#,
    )
    .bind(login)
    .bind(hashed)
    .bind(first_name)
    .bind(last_name)
    .bind(kind_str)
    .fetch_one(pool)
    .await
    .map_err(|err| {
        if let Some(db_err) = err.as_database_error() {
            if db_err.is_unique_violation() {
                return AuthError::UserAlreadyExists;
            }
        }
        AuthError::SomethingWentWrong
    })?;

    Ok(ProfileData {
        user_id: row.id,
        kind,
        first_name: row.first_name,
        last_name: row.last_name,
    })
}
