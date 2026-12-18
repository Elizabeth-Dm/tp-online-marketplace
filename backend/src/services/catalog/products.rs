use super::filters::{CatalogFilter, PRODUCT_SELECT};
use crate::schemas::product::{
    AuctionProductData, BaseProductData, DefaultProductData, ProductData, ProductKind,
    ProductParams, ProductQuestion, ProductStatus,
};
use chrono::{DateTime, Utc};
use sqlx::{AssertSqlSafe, PgPool, Postgres};

#[derive(sqlx::FromRow)]
pub struct ProductRow {
    pub id: i64,
    pub name: String,
    pub description: String,
    pub kind: String,
    pub status: String,
    pub seller_name: String,
    pub seller_avatar_url: String,
    pub photos: Vec<String>,
    pub price: Option<i64>,
    pub rating: Option<i32>,
    pub reviews_count: Option<i32>,
    pub last_bid_price: Option<i64>,
    pub bids_count: Option<i64>,
    pub auction_end_date: Option<DateTime<Utc>>,
    pub questions_json: sqlx::types::Json<Vec<ProductQuestion>>,
}

pub enum EditProductResult {
    Success,
    NotFound,
    Forbidden,
}

pub struct CatalogService {
    db: PgPool,
}

impl CatalogService {
    pub fn new(db: PgPool) -> Self {
        Self { db }
    }

    fn map_row_to_product(row: ProductRow) -> ProductData {
        let kind = match row.kind.to_ascii_lowercase().as_str() {
            "collectible" => ProductKind::Collectible,
            "home" => ProductKind::Home,
            "electronic" => ProductKind::Electronic,
            _ => ProductKind::Clothing,
        };

        let status = match row.status.to_ascii_lowercase().as_str() {
            "active" => ProductStatus::Active,
            "auction" => ProductStatus::Auction,
            _ => ProductStatus::Sold,
        };

        let base = BaseProductData {
            id: row.id,
            name: row.name,
            description: row.description,
            kind,
            status,
            seller_name: row.seller_name,
            seller_avatar_url: row.seller_avatar_url,
            photos: row.photos,
            questions: row.questions_json.0,
        };

        match base.status {
            ProductStatus::Auction => ProductData::Auction(AuctionProductData {
                base,
                last_bid_price: row
                    .last_bid_price
                    .and_then(|v| u64::try_from(v).ok())
                    .unwrap_or(0),
                bids_count: row
                    .bids_count
                    .and_then(|v| u64::try_from(v).ok())
                    .unwrap_or(0),
                auction_end_date: row.auction_end_date.unwrap_or_else(Utc::now),
            }),
            ProductStatus::Active | ProductStatus::Sold => {
                ProductData::Default(DefaultProductData {
                    base,
                    price: row.price.and_then(|v| u64::try_from(v).ok()).unwrap_or(0),
                    rating: row.rating.and_then(|v| u8::try_from(v).ok()).unwrap_or(0),
                    reviews_count: row
                        .reviews_count
                        .and_then(|v| u8::try_from(v).ok())
                        .unwrap_or(0),
                })
            }
        }
    }

    #[allow(clippy::too_many_arguments)]
    pub async fn create_product(
        &self,
        seller_id: i64,
        name: String,
        description: String,
        kind: ProductKind,
        seller_name: String,
        seller_avatar_url: String,
        photos: Vec<String>,
        price: u64,
        is_auction: bool,
    ) -> Result<ProductData, sqlx::Error> {
        let price_i64 = i64::try_from(price).map_err(|e| sqlx::Error::Encode(Box::new(e)))?;

        let (status, last_bid_price, auction_end_date) = if is_auction {
            (
                ProductStatus::Auction,
                Some(price_i64),
                Some(Utc::now() + chrono::Duration::days(7)),
            )
        } else {
            (ProductStatus::Active, None, None)
        };

        let row = sqlx::query_as::<Postgres, ProductRow>(
            r#"
            INSERT INTO products (
                seller_id, name, description, kind, status,
                seller_name, seller_avatar_url, photos,
                price, rating, reviews_count,
                last_bid_price, bids_count, auction_end_date
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 0, 0, $10, 0, $11)
            RETURNING
                id, name, description, kind, status,
                seller_name, seller_avatar_url, photos,
                price, rating, reviews_count,
                last_bid_price, bids_count, auction_end_date,
                '[]'::json AS questions_json
            "#,
        )
        .bind(seller_id)
        .bind(name)
        .bind(description)
        .bind(kind.as_ref().to_ascii_lowercase())
        .bind(status.as_ref())
        .bind(seller_name)
        .bind(seller_avatar_url)
        .bind(photos)
        .bind(price_i64)
        .bind(last_bid_price)
        .bind(auction_end_date)
        .fetch_one(&self.db)
        .await?;

        Ok(Self::map_row_to_product(row))
    }

    pub async fn edit_product(
        &self,
        product_id: i64,
        seller_id: i64,
        name: Option<String>,
        description: Option<String>,
        price: Option<u64>,
    ) -> Result<EditProductResult, sqlx::Error> {
        let price_i64 = price
            .map(i64::try_from)
            .transpose()
            .map_err(|e| sqlx::Error::Encode(Box::new(e)))?;

        let affected = sqlx::query(
            r#"
            UPDATE products
            SET name = COALESCE($3, name),
                description = COALESCE($4, description),
                price = COALESCE($5, price)
            WHERE id = $1 AND seller_id = $2
            "#,
        )
        .bind(product_id)
        .bind(seller_id)
        .bind(name)
        .bind(description)
        .bind(price_i64)
        .execute(&self.db)
        .await?
        .rows_affected();

        if affected > 0 {
            return Ok(EditProductResult::Success);
        }

        let exists = sqlx::query_scalar::<Postgres, bool>(
            "SELECT EXISTS(SELECT 1 FROM products WHERE id = $1)",
        )
        .bind(product_id)
        .fetch_one(&self.db)
        .await?;

        if exists {
            Ok(EditProductResult::Forbidden)
        } else {
            Ok(EditProductResult::NotFound)
        }
    }

    pub async fn get_product_by_id(
        &self,
        product_id: i64,
    ) -> Result<Option<ProductData>, sqlx::Error> {
        let sql = format!("{PRODUCT_SELECT} WHERE p.id = $1 GROUP BY p.id");
        let row = sqlx::query_as::<Postgres, ProductRow>(AssertSqlSafe(sql))
            .bind(product_id)
            .fetch_optional(&self.db)
            .await?;

        Ok(row.map(Self::map_row_to_product))
    }

    pub async fn list_products(
        &self,
        params: ProductParams,
    ) -> Result<Vec<ProductData>, sqlx::Error> {
        let mut qb = CatalogFilter::build_filtered_query(params);
        let rows = qb
            .build_query_as::<ProductRow>()
            .fetch_all(&self.db)
            .await?;

        Ok(rows.into_iter().map(Self::map_row_to_product).collect())
    }

    pub async fn list_my_products(&self, user_id: i64) -> Result<Vec<ProductData>, sqlx::Error> {
        let sql =
            format!("{PRODUCT_SELECT} WHERE p.seller_id = $1 GROUP BY p.id ORDER BY p.id DESC");
        let rows = sqlx::query_as::<Postgres, ProductRow>(AssertSqlSafe(sql))
            .bind(user_id)
            .fetch_all(&self.db)
            .await?;

        Ok(rows.into_iter().map(Self::map_row_to_product).collect())
    }
}
