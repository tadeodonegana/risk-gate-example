-- The orders list sorts by date. This index keeps it fast.
CREATE INDEX CONCURRENTLY orders_user_created_at_idx ON orders (user_id, created_at DESC);
