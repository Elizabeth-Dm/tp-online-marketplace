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
        println!("PASSWORD RESET REQUEST: Send recovery email to {email}");
        Ok(())
    }

    pub async fn add_question(
        &self,
        product_id: i64,
        question_text: String,
    ) -> Result<QuestionResult, sqlx::Error> {
        let affected = sqlx::query(
            r#"
            INSERT INTO product_questions (product_id, question, answer)
            SELECT p.id, $2, NULL
            FROM products p
            WHERE p.id = $1
            "#,
        )
        .bind(product_id)
        .bind(question_text)
        .execute(&self.db)
        .await?
        .rows_affected();

        if affected == 0 {
            Ok(QuestionResult::ProductNotFound)
        } else {
            Ok(QuestionResult::Success)
        }
    }

    pub async fn answer_question(
        &self,
        product_id: i64,
        question_id: i64,
        answer_text: String,
    ) -> Result<AnswerResult, sqlx::Error> {
        let affected = sqlx::query(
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

        if affected > 0 {
            return Ok(AnswerResult::Success);
        }

        let product_exists = sqlx::query_scalar::<Postgres, bool>(
            "SELECT EXISTS(SELECT 1 FROM products WHERE id = $1)",
        )
        .bind(product_id)
        .fetch_one(&self.db)
        .await?;

        if product_exists {
            Ok(AnswerResult::QuestionNotFound)
        } else {
            Ok(AnswerResult::ProductNotFound)
        }
    }
}
