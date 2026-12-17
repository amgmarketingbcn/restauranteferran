CREATE TABLE public.reservation_requests(
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  visit_date date NOT NULL,
  visit_time text NOT NULL CHECK (visit_time ~ '^[0-2][0-9]:[0-5][0-9]$'),
  guests integer NOT NULL CHECK (guests BETWEEN 1 AND 10),
  allergies text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.reservation_requests TO anon;
GRANT INSERT ON public.reservation_requests TO authenticated;
GRANT ALL ON public.reservation_requests TO service_role;

ALTER TABLE public.reservation_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon can insert reservations" ON public.reservation_requests
  FOR INSERT TO anon
  WITH CHECK (true);

CREATE POLICY "authenticated can insert reservations" ON public.reservation_requests
  FOR INSERT TO authenticated
  WITH CHECK (true);