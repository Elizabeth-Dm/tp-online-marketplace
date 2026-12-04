use chrono::Utc;
use sqlx::{PgPool, Postgres, Transaction};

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
        let mut tx: Transaction<'_, Postgres> = self.db.begin().await?;

        let product_row = sqlx::query_as::<Postgres, ProductBidValidationData>(
            r#"
            SELECT status, last_bid_price, price, auction_end_date
            FROM products
            WHERE id = $1
            FOR UPDATE
            "#,
        )
        .bind(product_id)
        .fetch_optional(&mut *tx)
        .await?;

        let product = match product_row {
            Some(p) => p,
            None => return Ok(BidResult::ProductNotFound),
        };

        if product.status != "Auction" {
            return Ok(BidResult::NotAnAuction);
        }

        if let Some(end_date) = product.auction_end_date {
            if end_date < Utc::now() {
                return Ok(BidResult::AuctionEnded);
            }
        }

        let current_price = product.last_bid_price.unwrap_or(product.price) as u64;
        let min_required = if current_price == 0 {
            1
        } else {
            current_price + 1
        };

        if amount < min_required {
            return Ok(BidResult::BidTooLow { min_required });
        }

        sqlx::query(
            r#"
            UPDATE products
            SET last_bid_price = $1,
                bids_count = bids_count + 1
            WHERE id = $2
            "#,
        )
        .bind(amount as i64)
        .bind(product_id)
        .execute(&mut *tx)
        .await?;

        sqlx::query(
            r#"
            INSERT INTO product_bids (product_id, user_id, amount, created_at)
            VALUES ($1, $2, $3, $4)
            "#,
        )
        .bind(product_id)
        .bind(user_id)
        .bind(amount as i64)
        .bind(Utc::now())
        .execute(&mut *tx)
        .await?;

        tx.commit().await?;

        Ok(BidResult::Success)
    }
}

impl<'r> sqlx::FromRow<'r, sqlx::postgres::PgRow> for ProductBidValidationData {
    fn from_row(row: &'r sqlx::postgres::PgRow) -> Result<Self, sqlx::Error> {
        use sqlx::Row;
        Ok(ProductBidValidationData {
            status: row.try_get("status")?,
            last_bid_price: row.try_get("last_bid_price")?,
            price: row.try_get("price")?,
            auction_end_date: row.try_get("auction_end_date")?,
        })
    }
}
