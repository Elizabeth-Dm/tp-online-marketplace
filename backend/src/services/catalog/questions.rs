use crate::schemas::product::ProductQuestion;
use sqlx::{PgPool, Postgres};

pub enum QuestionResult {
    Success,
    ProductNotFound,
}

pub enum AnswerResult {
    Success,
    ProductNotFound,
    QuestionNotFound,
}

pub struct CatalogInteractionService {
    db: PgPool,
}

impl CatalogInteractionService {
    pub fn new(db: PgPool) -> Self {
        Self { db }
    }

    pub async fn request_password_reset(&self, email: &str) -> Result<(), sqlx::Error> {
        println!("PASSWORD RESET REQUEST: Send recovery email to {}", email);
        Ok(())
    }

    pub async fn add_question(
        &self,
        product_id: i64,
        question_text: String,
    ) -> Result<QuestionResult, sqlx::Error> {
        let product_exists = sqlx::query_scalar::<Postgres, bool>(
            "SELECT EXISTS(SELECT 1 FROM products WHERE id = $1)",
        )
        .bind(product_id)
        .fetch_one(&self.db)
        .await?;

        if !product_exists {
            return Ok(QuestionResult::ProductNotFound);
        }

        sqlx::query(
            r#"
            INSERT INTO product_questions (product_id, question, answer)
            VALUES ($1, $2, NULL)
            "#,
        )
        .bind(product_id)
        .bind(question_text)
        .execute(&self.db)
        .await?;

        Ok(QuestionResult::Success)
    }

    pub async fn answer_question(
        &self,
        product_id: i64,
        question_id: i64,
        answer_text: String,
    ) -> Result<AnswerResult, sqlx::Error> {
        let product_exists = sqlx::query_scalar::<Postgres, bool>(
            "SELECT EXISTS(SELECT 1 FROM products WHERE id = $1)",
        )
        .bind(product_id)
        .fetch_one(&self.db)
        .await?;

        if !product_exists {
            return Ok(AnswerResult::ProductNotFound);
        }

        let rows_affected = sqlx::query(
            r#"
            UPDATE product_questions
            SET answer = $1
            WHERE id = $2 AND product_id = $3
            "#,
        )
        .bind(answer_text)
        .bind(question_id)
        .bind(product_id)
        .execute(&self.db)
        .await?
        .rows_affected();

        if rows_affected == 0 {
            return Ok(AnswerResult::QuestionNotFound);
        }

        Ok(AnswerResult::Success)
    }
}
