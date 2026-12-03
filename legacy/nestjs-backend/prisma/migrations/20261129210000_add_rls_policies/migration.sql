-- Enable Row-Level Security on all tenant-scoped tables

-- Create function to get current business_id from session variable
CREATE OR REPLACE FUNCTION current_business_id() RETURNS uuid AS $$
  SELECT NULLIF(current_setting('app.current_business_id', true), '')::uuid;
$$ LANGUAGE sql STABLE;

-- Enable RLS on tenant tables
ALTER TABLE items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE settlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE broadcast_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE reputation_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_landings ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_promoted_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for tenant isolation
CREATE POLICY tenant_isolation_items ON items USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_orders ON orders USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_order_items ON order_items USING (order_id IN (SELECT id FROM orders WHERE business_id = current_business_id()));
CREATE POLICY tenant_isolation_order_events ON order_events USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_wallets ON wallets USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_wallet_transactions ON wallet_transactions USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_settlements ON settlements USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_stock_events ON stock_events USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_chat_threads ON chat_threads USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_chat_messages ON chat_messages USING (thread_id IN (SELECT id FROM chat_threads WHERE business_id = current_business_id()));
CREATE POLICY tenant_isolation_chat_participants ON chat_participants USING (thread_id IN (SELECT id FROM chat_threads WHERE business_id = current_business_id()));
CREATE POLICY tenant_isolation_broadcast_messages ON broadcast_messages USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_reputation_scores ON reputation_scores USING (business_id = current_business_id());
CREATE POLICY tenant_isolation_agent_landings ON agent_landings USING (user_id IN (SELECT user_id FROM business_members WHERE business_id = current_business_id()));
CREATE POLICY tenant_isolation_agent_promoted_items ON agent_promoted_items USING (business_id = current_business_id());
