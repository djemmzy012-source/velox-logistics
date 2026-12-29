-- Support tickets and customer/admin conversation messages.
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  subject text not null,
  category text not null default 'general',
  status text not null default 'open'
    check (status in ('open', 'pending', 'resolved', 'closed')),
  access_token_hash text not null,
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null
    references public.support_tickets(id) on delete cascade,
  sender_type text not null
    check (sender_type in ('customer', 'admin')),
  sender_name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists support_tickets_last_message_idx
  on public.support_tickets (last_message_at desc);

create index if not exists support_messages_ticket_created_idx
  on public.support_messages (ticket_id, created_at);

alter table public.support_tickets enable row level security;
alter table public.support_messages enable row level security;

create policy "Admins manage support tickets"
  on public.support_tickets
  for all
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

create policy "Admins manage support messages"
  on public.support_messages
  for all
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

revoke all on table public.support_tickets, public.support_messages
  from public, anon, authenticated;
grant select on table public.support_tickets, public.support_messages
  to authenticated;
grant all on table public.support_tickets, public.support_messages
  to service_role;