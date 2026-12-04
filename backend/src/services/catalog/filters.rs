use super::products::ProductRow;
use sqlx::{Postgres, QueryBuilder};

#[derive(serde::Deserialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct ProductParams {
    pub search: Option<String>,
    pub category: Option<String>,
    pub price_from: Option<i64>,
    pub price_to: Option<i64>,
    pub sales_type: Option<Vec<String>>,
}

pub struct CatalogFilter;

impl CatalogFilter {
    pub fn build_filtered_query(params: ProductParams) -> QueryBuilder<Postgres> {
        let mut query_builder: QueryBuilder<Postgres> = QueryBuilder::new(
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
            "#,
        );

        let mut has_where = false;

        if let Some(cat) = params.category {
            if cat != "Все товары" {
                query_builder.push(" WHERE p.kind = ");
                query_builder.push_bind(cat);
                has_where = true;
            }
        }

        if let Some(from) = params.price_from {
            if has_where {
                query_builder.push(" AND ");
            } else {
                query_builder.push(" WHERE ");
                has_where = true;
            }
            query_builder.push(" COALESCE(p.last_bid_price, p.price) >= ");
            query_builder.push_bind(from);
        }

        if let Some(to) = params.price_to {
            if has_where {
                query_builder.push(" AND ");
            } else {
                query_builder.push(" WHERE ");
                has_where = true;
            }
            query_builder.push(" COALESCE(p.last_bid_price, p.price) <= ");
            query_builder.push_bind(to);
        }

        if let Some(types) = params.sales_type {
            if !types.is_empty() {
                if has_where {
                    query_builder.push(" AND ");
                } else {
                    query_builder.push(" WHERE ");
                    has_where = true;
                }
                query_builder.push(" p.status IN (");
                let mut separated = query_builder.separated(", ");
                for t in types {
                    separated.push_bind(t);
                }
                query_builder.push(")");
            }
        }

        query_builder.push(" GROUP BY p.id ORDER BY p.id DESC ");
        query_builder
    }
}
