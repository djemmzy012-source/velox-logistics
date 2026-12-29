-- Align support-message storage with the deployed customer-enquiry workflow.
alter table public.support_messages
  add column if not exists sender_email text;

alter table public.support_messages
  add column if not exists is_internal boolean not null default false;