use chrono::Utc;
use sqlx::{PgPool, Postgres};

pub enum BidResult {
    Success,
    ProductNotFound,
    NotAnAuction,
    AuctionEnded,
    BidTooLow { min_required: u64 },
}

pub struct BidService {
    db: PgPool,
}

#[derive(sqlx::FromRow)]
struct ProductBidValidationData {
    status: String,
    last_bid_price: Option<i64>,
    price: i64,
    auction_end_date: Option<chrono::DateTime<chrono::Utc>>,
}

impl BidService {
    pub fn new(db: PgPool) -> Self {
        Self { db }
    }

    pub async fn place_bid(
        &self,
        product_id: i64,
        user_id: i64,
        amount: u64,
    ) -> Result<BidResult, sqlx::Error> {
        let mut tx = self.db.begin().await?;

        let Some(product) = sqlx::query_as::<Postgres, ProductBidValidationData>(
            r#"
            SELECT status, last_bid_price, price, auction_end_date
            FROM products
            WHERE id = $1
            FOR UPDATE
            "#,
        )
        .bind(product_id)
        .fetch_optional(&mut *tx)
        .await?
        else {
            return Ok(BidResult::ProductNotFound);
        };

        if product.status != "Auction" {
            return Ok(BidResult::NotAnAuction);
        }

        if product.auction_end_date.is_some_and(|end| end < Utc::now()) {
            return Ok(BidResult::AuctionEnded);
        }

        let current_price = product.last_bid_price.unwrap_or(product.price).max(0) as u64;
        let min_required = current_price.saturating_add(1);

        if amount < min_required {
            return Ok(BidResult::BidTooLow { min_required });
        }

        let amount_i64 = i64::try_from(amount).map_err(|e| sqlx::Error::Encode(Box::new(e)))?;

        sqlx::query(
            r#"
            UPDATE products
            SET last_bid_price = $1,
                bids_count = COALESCE(bids_count, 0) + 1
            WHERE id = $2
            "#,
        )
        .bind(amount_i64)
        .bind(product_id)
        .execute(&mut *tx)
        .await?;

        sqlx::query(
            r#"
            INSERT INTO product_bids (product_id, user_id, amount)
            VALUES ($1, $2, $3)
            "#,
        )
        .bind(product_id)
        .bind(user_id)
        .bind(amount_i64)
        .execute(&mut *tx)
        .await?;

        tx.commit().await?;
        Ok(BidResult::Success)
    }
}
