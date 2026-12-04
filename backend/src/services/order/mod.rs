use crate::schemas::order::{OrderData, OrderStatus};
use chrono::Utc;
use sqlx::{PgPool, Postgres, Transaction};

pub enum OrderResult {
    Success(OrderData),
    ProductNotFound,
    ProductAlreadySold,
}

pub struct OrderService {
    db: PgPool,
}

struct OrderRow {
    id: i64,
    status: String,
    address: String,
    phone_number: String,
    comment: String,
    creation_date: chrono::DateTime<chrono::Utc>,
    delivery_date: chrono::DateTime<chrono::Utc>,
    delivered_date: Option<chrono::DateTime<chrono::Utc>>,
    product_id: i64,
    product_price: i64,
    delivery_price: i64,
    product_name: String,
    seller_name: String,
}

struct ProductPriceRow {
    status: String,
    price: Option<i64>,
    name: String,
    seller_name: String,
}

struct IdRow {
    id: i64,
}

impl OrderService {
    pub fn new(db: PgPool) -> Self {
        Self { db }
    }

    pub async fn create_order(
        &self,
        product_id: i64,
        address: String,
        phone_number: String,
        comment: String,
    ) -> Result<OrderResult, sqlx::Error> {
        let mut tx: Transaction<'_, Postgres> = self.db.begin().await?;

        let product_opt = sqlx::query_as::<Postgres, ProductPriceRow>(
            "SELECT status, price, name, seller_name FROM products WHERE id = $1 FOR UPDATE",
        )
        .bind(product_id)
        .fetch_optional(&mut *tx)
        .await?;

        let product = match product_opt {
            Some(p) => p,
            None => return Ok(OrderResult::ProductNotFound),
        };

        if product.status == "Sold" {
            return Ok(OrderResult::ProductAlreadySold);
        }

        sqlx::query("UPDATE products SET status = 'Sold' WHERE id = $1")
            .bind(product_id)
            .execute(&mut *tx)
            .await?;

        let product_price = product.price.unwrap_or(0);
        let delivery_price = 500;
        let creation_date = Utc::now();
        let delivery_date = creation_date + chrono::Duration::days(3);
        let status_str = "AwaitPayment";

        let order_id_row = sqlx::query_as::<Postgres, IdRow>(
            r#"
            INSERT INTO orders (status, address, phone_number, comment, creation_date, delivery_date, product_id, product_price, delivery_price)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
            RETURNING id
            "#
        )
        .bind(status_str)
        .bind(address)
        .bind(phone_number)
        .bind(comment)
        .bind(creation_date)
        .bind(delivery_date)
        .bind(product_id)
        .bind(product_price)
        .bind(delivery_price)
        .fetch_one(&mut *tx)
        .await?;

        tx.commit().await?;

        let full_order = sqlx::query_as::<Postgres, OrderRow>(
            r#"
            SELECT
                o.id, o.status, o.address, o.phone_number, o.comment,
                o.creation_date, o.delivery_date, o.delivered_date,
                o.product_id, o.product_price, o.delivery_price,
                p.name as product_name, p.seller_name
            FROM orders o
            LEFT JOIN products p ON p.id = o.product_id
            WHERE o.id = $1
            "#,
        )
        .bind(order_id_row.id)
        .fetch_one(&self.db)
        .await?;

        Ok(OrderResult::Success(Self::map_row_to_order(full_order)))
    }

    pub async fn list_orders(&self) -> Result<Vec<OrderData>, sqlx::Error> {
        let rows = sqlx::query_as::<Postgres, OrderRow>(
            r#"
            SELECT
                o.id, o.status, o.address, o.phone_number, o.comment,
                o.creation_date, o.delivery_date, o.delivered_date,
                o.product_id, o.product_price, o.delivery_price,
                p.name as product_name, p.seller_name
            FROM orders o
            LEFT JOIN products p ON p.id = o.product_id
            ORDER BY o.id DESC
            "#,
        )
        .fetch_all(&self.db)
        .await?;

        Ok(rows.into_iter().map(Self::map_row_to_order).collect())
    }

    fn map_row_to_order(row: OrderRow) -> OrderData {
        let status = match row.status.as_str() {
            "AwaitPayment" => OrderStatus::AwaitPayment,
            "AwaitShipment" => OrderStatus::AwaitShipment,
            "Delivering" => OrderStatus::Delivering,
            _ => OrderStatus::Complete,
        };

        OrderData {
            id: row.id as u64,
            status,
            address: row.address,
            phone_number: row.phone_number,
            comment: row.comment,
            creation_date: row.creation_date,
            delivery_date: row.delivery_date,
            delivered_date: row.delivered_date,
            product_id: row.product_id as u64,
            product_price: row.product_price as u64,
            delivery_price: row.delivery_price as u64,
            product_name: row.product_name,
            seller_name: row.seller_name,
        }
    }
}

impl<'r> sqlx::FromRow<'r, sqlx::postgres::PgRow> for OrderRow {
    fn from_row(row: &'r sqlx::postgres::PgRow) -> Result<Self, sqlx::Error> {
        use sqlx::Row;
        Ok(OrderRow {
            id: row.try_get("id")?,
            status: row.try_get("status")?,
            address: row.try_get("address")?,
            phone_number: row.try_get("phone_number")?,
            comment: row.try_get("comment")?,
            creation_date: row.try_get("creation_date")?,
            delivery_date: row.try_get("delivery_date")?,
            delivered_date: row.try_get("delivered_date")?,
            product_id: row.try_get("product_id")?,
            product_price: row.try_get("product_price")?,
            delivery_price: row.try_get("delivery_price")?,
            product_name: row.try_get("product_name")?,
            seller_name: row.try_get("seller_name")?,
        })
    }
}

impl<'r> sqlx::FromRow<'r, sqlx::postgres::PgRow> for ProductPriceRow {
    fn from_row(row: &'r sqlx::postgres::PgRow) -> Result<Self, sqlx::Error> {
        use sqlx::Row;
        Ok(ProductPriceRow {
            status: row.try_get("status")?,
            price: row.try_get("price")?,
            name: row.try_get("name")?,
            seller_name: row.try_get("seller_name")?,
        })
    }
}

impl<'r> sqlx::FromRow<'r, sqlx::postgres::PgRow> for IdRow {
    fn from_row(row: &'r sqlx::postgres::PgRow) -> Result<Self, sqlx::Error> {
        use sqlx::Row;
        Ok(IdRow {
            id: row.try_get("id")?,
        })
    }
}
