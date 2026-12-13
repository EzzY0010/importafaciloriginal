-- Payment providers use service_role, which bypasses RLS. Browser clients
-- must never be allowed to change payment status, amount or ownership.
DROP POLICY IF EXISTS "Service role can update payments" ON public.payments;
GRANT UPDATE ON TABLE public.payments TO service_role;