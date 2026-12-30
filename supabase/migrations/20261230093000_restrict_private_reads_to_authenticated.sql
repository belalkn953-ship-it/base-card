-- Restrict customer-private table reads to authenticated sessions only.
-- RLS already limits rows to the owner or a PIN-verified administrator.
-- This migration removes unnecessary anon SELECT grants and narrows policies
-- from PUBLIC to authenticated without changing customer-visible data.

begin;

revoke select on table public.profiles,
  public.wallets,
  public.wallet_transactions,
  public.orders,
  public.topup_requests,
  public.kmcard_orders
from anon;

grant select on table public.profiles,
  public.wallets,
  public.wallet_transactions,
  public.orders,
  public.topup_requests,
  public.kmcard_orders
to authenticated;

drop policy if exists profiles_self_or_admin on public.profiles;
create policy profiles_self_or_admin
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.is_admin());

drop policy if exists wallets_self_read on public.wallets;
create policy wallets_self_read
  on public.wallets for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

drop policy if exists wallet_tx_self_read on public.wallet_transactions;
create policy wallet_tx_self_read
  on public.wallet_transactions for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

drop policy if exists orders_read_own_or_admin on public.orders;
create policy orders_read_own_or_admin
  on public.orders for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

drop policy if exists topup_self_read on public.topup_requests;
create policy topup_self_read
  on public.topup_requests for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

drop policy if exists kmcard_orders_self_read on public.kmcard_orders;
create policy kmcard_orders_self_read
  on public.kmcard_orders for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

-- Future public RPCs must be explicitly granted to the roles that need them.
-- This prevents a newly-created SECURITY DEFINER function from inheriting
-- broad Data API execution access by default.
alter default privileges for role postgres in schema public
  revoke execute on functions from anon, authenticated, service_role;
alter default privileges for role postgres in schema public
  revoke execute on functions from public;

commit;
