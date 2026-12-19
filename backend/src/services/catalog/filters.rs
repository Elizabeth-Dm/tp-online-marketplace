use sqlx::{Postgres, QueryBuilder};

use crate::schemas::product::{ListProductsCategory, ProductParams};

pub(super) const PRODUCT_SELECT: &str = r#"
    SELECT
        p.id, p.name, p.description, p.kind, p.status,
        p.seller_name, p.seller_avatar_url, p.photos,
        p.price, p.rating, p.reviews_count,
        p.last_bid_price, p.bids_count, p.auction_end_date,
        COALESCE(
            json_agg(
                json_build_object('question', q.question, 'answer', q.answer)
                ORDER BY q.id
            ) FILTER (WHERE q.id IS NOT NULL),
            '[]'::json
        ) AS questions_json
    FROM products p
    LEFT JOIN product_questions q ON q.product_id = p.id
"#;

fn escape_like(input: &str) -> String {
    let mut escaped = String::with_capacity(input.len());
    for ch in input.chars() {
        if matches!(ch, '\\' | '%' | '_') {
            escaped.push('\\');
        }
        escaped.push(ch);
    }
    escaped
}

pub struct CatalogFilter;

impl CatalogFilter {
    pub fn build_filtered_query(params: ProductParams) -> QueryBuilder<Postgres> {
        let mut qb: QueryBuilder<Postgres> = QueryBuilder::new(PRODUCT_SELECT);
        qb.push(" WHERE 1 = 1 ");

        if let Some(search) = params
            .search
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
        {
            let pattern = format!("%{}%", escape_like(search));
            qb.push(" AND (p.name ILIKE ")
                .push_bind(pattern.clone())
                .push(r" ESCAPE '\' OR p.description ILIKE ")
                .push_bind(pattern)
                .push(r" ESCAPE '\')");
        }

        if let Some(cat) = params.category.filter(|c| *c != ListProductsCategory::All) {
            qb.push(" AND p.kind = ").push_bind(cat.as_ref().to_owned());
        }

        if let Some(from) = params.price_from {
            qb.push(" AND COALESCE(p.last_bid_price, p.price) >= ")
                .push_bind(from);
        }

        if let Some(to) = params.price_to {
            qb.push(" AND COALESCE(p.last_bid_price, p.price) <= ")
                .push_bind(to);
        }

        if let Some(types) = params.sales_type.filter(|t| !t.is_empty()) {
            qb.push(" AND LOWER(p.status) IN (");
            let mut separated = qb.separated(", ");
            for t in types {
                separated.push_bind(t.as_ref().to_ascii_lowercase());
            }
            qb.push(")");
        }

        qb.push(" GROUP BY p.id ORDER BY p.id DESC");
        qb
    }
}
