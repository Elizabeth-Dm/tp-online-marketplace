use crate::schemas::product::{
    AuctionProductData, BaseProductData, DefaultProductData, ProductData, ProductKind,
    ProductQuestion, ProductStatus,
};
use sqlx::{PgPool, Postgres};

#[derive(sqlx::FromRow)]
struct ProductRow {
    id: i64,
    name: String,
    description: String,
    kind: String,
    status: String,
    seller_name: String,
    seller_avatar_url: String,
    photos: Vec<String>,
    price: Option<i64>,
    rating: Option<i32>,
    reviews_count: Option<i32>,
    last_bid_price: Option<i64>,
    bids_count: Option<i64>,
    auction_end_date: Option<chrono::DateTime<chrono::Utc>>,
    questions_json: sqlx::types::Json<Vec<ProductQuestion>>,
}

pub struct CatalogService {
    db: PgPool,
}

impl CatalogService {
    pub fn new(db: PgPool) -> Self {
        Self { db }
    }

    fn map_row_to_product(row: ProductRow) -> ProductData {
        let questions = row.questions_json.0;

        let kind = match row.kind.as_str() {
            "Collectible" => ProductKind::Collectible,
            "Home" => ProductKind::Home,
            "Electronic" => ProductKind::Electronic,
            _ => ProductKind::Clothing,
        };

        let status = match row.status.as_str() {
            "Active" => ProductStatus::Active,
            "Auction" => ProductStatus::Auction,
            _ => ProductStatus::Sold,
        };

        let base = BaseProductData {
            name: row.name,
            description: row.description,
            kind,
            status,
            seller_name: row.seller_name,
            seller_avatar_url: row.seller_avatar_url,
            photos: row.photos,
            questions,
        };

        match base.status {
            ProductStatus::Auction => ProductData::Auction(AuctionProductData {
                base,
                last_bid_price: row.last_bid_price.unwrap_or(0) as u64,
                bids_count: row.bids_count.unwrap_or(0) as u64,
                auction_end_date: row.auction_end_date.unwrap_or_else(|| chrono::Utc::now()),
            }),
            _ => ProductData::Default(DefaultProductData {
                base,
                price: row.price.unwrap_or(0) as u64,
                rating: row.rating.unwrap_or(0) as u8,
                reviews_count: row.reviews_count.unwrap_or(0) as u8,
            }),
        }
    }

    pub async fn get_product_by_id(
        &self,
        product_id: i64,
    ) -> Result<Option<ProductData>, sqlx::Error> {
        // Указываем Postgres в качестве целевой БД для трейта FromRow
        let row = sqlx::query_as::<Postgres, ProductRow>(
            r#"
            SELECT
                p.id, p.name, p.description, p.kind, p.status,
                p.seller_name, p.seller_avatar_url, p.photos,
                p.price, p.rating, p.reviews_count,
                p.last_bid_price, p.bids_count, p.auction_end_date,
                COALESCE(
                    json_agg(
                        json_build_object('question', q.question, 'answer', q.answer)
                    ) FILTER (WHERE q.id IS NOT NULL), '[]'
                ) as questions_json
            FROM products p
            LEFT JOIN product_questions q ON q.product_id = p.id
            WHERE p.id = $1
            GROUP BY p.id
            "#,
        )
        .bind(product_id)
        .fetch_optional(&self.db)
        .await?;

        Ok(row.map(Self::map_row_to_product))
    }

    pub async fn list_products(&self) -> Result<Vec<ProductData>, sqlx::Error> {
        // Указываем Postgres в качестве целевой БД для трейта FromRow
        let rows = sqlx::query_as::<Postgres, ProductRow>(
            r#"
            SELECT
                p.id, p.name, p.description, p.kind, p.status,
                p.seller_name, p.seller_avatar_url, p.photos,
                p.price, p.rating, p.reviews_count,
                p.last_bid_price, p.bids_count, p.auction_end_date,
                COALESCE(
                    json_agg(
                        json_build_object('question', q.question, 'answer', q.answer)
                    ) FILTER (WHERE q.id IS NOT NULL), '[]'
                ) as questions_json
            FROM products p
            LEFT JOIN product_questions q ON q.product_id = p.id
            GROUP BY p.id
            ORDER BY p.id DESC
            "#,
        )
        .fetch_all(&self.db)
        .await?;

        let products = rows.into_iter().map(Self::map_row_to_product).collect();
        Ok(products)
    }
}
