DROP POLICY IF EXISTS "anon can insert reservations" ON public.reservation_requests;
DROP POLICY IF EXISTS "authenticated can insert reservations" ON public.reservation_requests;

REVOKE ALL ON public.reservation_requests FROM anon, authenticated;
GRANT ALL ON public.reservation_requests TO service_role;