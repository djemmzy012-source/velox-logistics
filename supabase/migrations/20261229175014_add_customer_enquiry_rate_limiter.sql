-- Store only hashed rate-limit buckets; no raw customer IP addresses are retained.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.customer_enquiry_rate_limits (
  bucket_key text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0),
  updated_at timestamptz not null default now()
);

alter table private.customer_enquiry_rate_limits enable row level security;
revoke all on table private.customer_enquiry_rate_limits from public, anon, authenticated, service_role;

create or replace function public.consume_customer_enquiry_rate_limit(
  p_bucket_key text,
  p_window_seconds integer,
  p_max_requests integer
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, private, public, pg_temp
as $function$
declare
  v_now timestamptz := clock_timestamp();
  v_window_started_at timestamptz;
  v_request_count integer;
begin
  if p_bucket_key is null
     or length(p_bucket_key) <> 64
     or p_window_seconds is null
     or p_window_seconds < 1
     or p_window_seconds > 86400
     or p_max_requests is null
     or p_max_requests < 1
     or p_max_requests > 1000 then
    return false;
  end if;

  insert into private.customer_enquiry_rate_limits as existing_row
    (bucket_key, window_started_at, request_count, updated_at)
  values
    (p_bucket_key, v_now, 1, v_now)
  on conflict (bucket_key) do update
    set window_started_at = case
          when existing_row.window_started_at + make_interval(secs => p_window_seconds) <= v_now
          then v_now
          else existing_row.window_started_at
        end,
        request_count = case
          when existing_row.window_started_at + make_interval(secs => p_window_seconds) <= v_now
          then 1
          else existing_row.request_count + 1
        end,
        updated_at = v_now
  returning window_started_at, request_count
    into v_window_started_at, v_request_count;

  return v_request_count <= p_max_requests;
end;
$function$;

revoke all on function public.consume_customer_enquiry_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_customer_enquiry_rate_limit(text, integer, integer) to service_role;