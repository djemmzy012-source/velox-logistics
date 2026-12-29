-- Durable, atomic rate limiting for public Velox customer enquiry endpoints.
-- This migration is committed to the launch-readiness branch and is NOT applied to production.

create schema if not exists private;

create table if not exists private.customer_enquiry_rate_limits (
  bucket_key text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0),
  updated_at timestamptz not null default now()
);

revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;
revoke all on table private.customer_enquiry_rate_limits from public, anon, authenticated;
grant select, insert, update, delete on table private.customer_enquiry_rate_limits to service_role;

create or replace function public.consume_customer_enquiry_rate_limit(
  p_bucket_key text,
  p_window_seconds integer,
  p_max_requests integer
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_allowed boolean;
begin
  if p_bucket_key is null or length(p_bucket_key) <> 64
     or p_window_seconds < 1 or p_window_seconds > 86400
     or p_max_requests < 1 or p_max_requests > 1000 then
    raise exception 'Invalid rate limit parameters';
  end if;

  insert into private.customer_enquiry_rate_limits as limits
    (bucket_key, window_started_at, request_count, updated_at)
  values
    (p_bucket_key, now(), 1, now())
  on conflict (bucket_key) do update
    set window_started_at = case
          when limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
            then now()
          else limits.window_started_at
        end,
        request_count = case
          when limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
            then 1
          else limits.request_count + 1
        end,
        updated_at = now()
  returning request_count <= p_max_requests into v_allowed;

  return v_allowed;
end;
$$;

revoke all on function public.consume_customer_enquiry_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_customer_enquiry_rate_limit(text, integer, integer) to service_role;

-- Periodically prune expired buckets; schedule this with the project's approved
-- scheduler after deployment, or run an equivalent maintenance job.

-- Keep the rate-limit table bounded. Invoke this maintenance RPC on a schedule
-- (for example, daily) after the migration is deployed.
create index if not exists customer_enquiry_rate_limits_updated_at_idx
  on private.customer_enquiry_rate_limits (updated_at);

create or replace function public.prune_customer_enquiry_rate_limits()
returns bigint
language plpgsql
security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_deleted bigint;
begin
  delete from private.customer_enquiry_rate_limits
  where updated_at < now() - interval '24 hours';
  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

revoke all on function public.prune_customer_enquiry_rate_limits() from public, anon, authenticated;
grant execute on function public.prune_customer_enquiry_rate_limits() to service_role;
