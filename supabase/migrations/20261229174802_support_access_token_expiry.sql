-- Enforce a finite lifetime for customer support access links.
alter table public.support_tickets
  add column if not exists access_token_expires_at timestamptz;

-- Give existing active links a 30-day grace period from migration time.
update public.support_tickets
set access_token_expires_at = now() + interval '30 days'
where access_token_hash is not null
  and access_token_expires_at is null;
