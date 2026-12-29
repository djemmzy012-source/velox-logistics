-- Harden the exposed application tables without breaking the intended
-- authenticated admin workflow or the public track_shipment RPC.
--
-- RLS does not apply to TRUNCATE. Remove broad anonymous grants and
-- explicitly prevent TRUNCATE by authenticated API roles.
revoke all privileges on table
  public.shipments,
  public.claims,
  public.complaints,
  public.audit_logs,
  public.admin_users,
  public.support_tickets,
  public.support_messages
from anon;

revoke truncate on table
  public.shipments,
  public.claims,
  public.complaints,
  public.audit_logs,
  public.admin_users,
  public.support_tickets,
  public.support_messages
from authenticated;

-- Secure-by-default for future application objects created by the
-- postgres migration owner. Existing intentional public APIs must receive
-- explicit grants in their own migrations.
alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated;

alter default privileges for role postgres in schema public
  revoke all on sequences from anon, authenticated;

-- PostgreSQL grants EXECUTE on newly-created functions to PUBLIC by default.
-- Remove that implicit grant for future functions; explicitly grant access
-- only to functions that are intentionally exposed.
alter default privileges for role postgres
  revoke execute on functions from public;

alter default privileges for role postgres in schema public
  revoke execute on functions from anon, authenticated;
