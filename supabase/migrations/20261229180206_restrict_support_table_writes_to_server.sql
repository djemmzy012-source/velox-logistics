-- Support ticket writes are performed only by the customer-enquiry Edge Function
-- using the service role after validating the customer token or admin session.
-- The authenticated admin UI needs read-only access to render the inbox.
revoke all privileges on table public.support_tickets, public.support_messages
  from authenticated;
grant select on table public.support_tickets, public.support_messages
  to authenticated;
grant all privileges on table public.support_tickets, public.support_messages
  to service_role;
revoke all privileges on table public.support_tickets, public.support_messages
  from anon;