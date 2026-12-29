-- Customer tracking is public by design, but signed-in admin sessions
-- do not need to execute this SECURITY DEFINER RPC.
revoke execute on function public.track_shipment(text) from authenticated;
grant execute on function public.track_shipment(text) to anon, service_role;

comment on function public.track_shipment(text) is
  'Intentional public customer-tracking RPC. Returns only tracking number, origin/destination country, weight, service, status, and recorded location events; does not expose customer contact or account data.';