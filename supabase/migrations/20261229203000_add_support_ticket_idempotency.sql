-- Prevent duplicate support tickets when a browser retries a submission.
-- The 64-character key is also the customer's random access token; only its hash
-- is stored in access_token_hash, and the unique key enables safe retry recovery.
alter table public.support_tickets
  add column if not exists idempotency_key text;

create unique index if not exists support_tickets_idempotency_key_key
  on public.support_tickets (idempotency_key)
  where idempotency_key is not null;

comment on column public.support_tickets.idempotency_key is
  'Random client-generated submission key used to make support ticket creation idempotent.';
