-- Catalog regression tests; run with psql against the application database.
-- These tests never modify payment records or require role impersonation.
\set ON_ERROR_STOP on
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relname = 'payments' AND c.relrowsecurity) THEN
    RAISE EXCEPTION 'Payments must keep row-level security enabled';
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public'
    AND tablename = 'payments' AND permissive = 'PERMISSIVE'
    AND cmd IN ('UPDATE', 'ALL')
    AND roles && ARRAY['public', 'anon', 'authenticated']::name[]) THEN
    RAISE EXCEPTION 'Visitors and ordinary accounts must not have payment update policies';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role' AND rolbypassrls)
    OR NOT has_table_privilege('service_role', 'public.payments', 'UPDATE') THEN
    RAISE EXCEPTION 'Payment services must retain their ability to update payments';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public'
    AND tablename = 'payments' AND policyname = 'Users can view their own payments'
    AND cmd = 'SELECT' AND qual = '(auth.uid() = user_id)')
    OR NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public'
    AND tablename = 'payments' AND policyname = 'Users can create their own payments'
    AND cmd = 'INSERT' AND with_check = '(auth.uid() = user_id)') THEN
    RAISE EXCEPTION 'Existing owner read and insert rules must remain unchanged';
  END IF;
END $$;
