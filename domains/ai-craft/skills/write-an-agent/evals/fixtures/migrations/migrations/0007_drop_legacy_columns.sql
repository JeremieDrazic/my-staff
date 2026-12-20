ALTER TABLE orders DROP COLUMN legacy_ref;
ALTER TABLE orders ALTER COLUMN status TYPE text USING status::text;
CREATE INDEX idx_orders_created ON orders (created_at);
