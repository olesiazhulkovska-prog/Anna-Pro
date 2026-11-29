CREATE TABLE public.booster_session_requests (
 id uuid PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 contact text NOT NULL CHECK (char_length(contact) BETWEEN 3 AND 255),
 task text NOT NULL CHECK (char_length(task) BETWEEN 10 AND 2000),
 program text NOT NULL CHECK (program IN ('create', 'ceiling')),
 consent boolean NOT NULL CHECK (consent = true)
);
GRANT ALL ON public.booster_session_requests TO service_role;
ALTER TABLE public.booster_session_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX booster_session_requests_contact_created_idx ON public.booster_session_requests (contact, created_at DESC);