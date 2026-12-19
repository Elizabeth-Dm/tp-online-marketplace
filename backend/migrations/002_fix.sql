ALTER TABLE products
    ADD COLUMN IF NOT EXISTS seller_id BIGINT;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'fk_product_seller'
          AND conrelid = 'products'::regclass
    ) THEN
        ALTER TABLE products
            ADD CONSTRAINT fk_product_seller
            FOREIGN KEY (seller_id) REFERENCES accounts(id) ON DELETE CASCADE;
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_products_seller_id
    ON products(seller_id);


UPDATE products SET bids_count = 0 WHERE bids_count IS NULL;

ALTER TABLE products
    ALTER COLUMN bids_count SET DEFAULT 0,
    ALTER COLUMN bids_count SET NOT NULL;

CREATE INDEX IF NOT EXISTS idx_product_questions_product_id
    ON product_questions(product_id);

CREATE INDEX IF NOT EXISTS idx_products_kind_status
    ON products(kind, status);


CREATE INDEX IF NOT EXISTS idx_reviews_product_id
    ON reviews(product_id);
