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

-- Keep the intentionally public tracking endpoint, but pin its search path
-- so catalog functions resolve from pg_catalog before the exposed schema.
create or replace function public.track_shipment(p_tracking_number text)
returns jsonb
language sql
stable
security definer
set search_path = pg_catalog, public, pg_temp
as $function$
  select case
    when s.tracking_number is null then null
    else jsonb_build_object(
      'trackingNumber', s.tracking_number,
      'fromCountry', coalesce(s.data->>'fromCountry', 'Unknown'),
      'toCountry', coalesce(s.data->>'toCountry', 'Unknown'),
      'weight', coalesce(s.data->>'weight', '0'),
      'service', coalesce(s.data->>'service', 'Standard'),
      'status', coalesce(s.data->>'status', 'pending'),
      'locationHistory',
      coalesce(
        (
          select jsonb_agg(
            jsonb_build_object(
              'city', h->>'city',
              'country', h->>'country',
              'timestamp', h->>'timestamp',
              'event', h->>'event'
            )
            order by n
          )
          from jsonb_array_elements(
            case
              when jsonb_typeof(s.data->'locationHistory') = 'array'
              then s.data->'locationHistory'
              else '[]'::jsonb
            end
          ) with ordinality as history(h, n)
        ),
        '[]'::jsonb
      )
    )
  end
  from public.shipments s
  where nullif(trim(p_tracking_number), '') is not null
    and length(trim(p_tracking_number)) <= 64
    and upper(s.tracking_number) = upper(trim(p_tracking_number))
  limit 1;
$function$;

-- Public tracking is intentional; preserve the narrow RPC grant explicitly.
revoke all on function public.track_shipment(text) from public;
grant execute on function public.track_shipment(text) to anon, authenticated, service_role;
