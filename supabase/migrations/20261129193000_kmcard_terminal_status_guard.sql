create or replace function public.finalize_kmcard_order(
  p_id bigint,
  p_status text,
  p_provider_order_id text default null,
  p_response jsonb default '{}'::jsonb,
  p_refund boolean default false
) returns jsonb
language plpgsql security definer set search_path=public
as $function$
declare
  o public.kmcard_orders;
  w public.wallets;
  b numeric;
  mapped text;
  provider_state text:=lower(coalesce(p_status,''));
  did_refund boolean:=false;
begin
  if coalesce(auth.jwt()->>'role','')<>'service_role' and not public.is_admin() then
    raise exception 'غير مصرح';
  end if;
  if provider_state not in ('pending','processing','completed','rejected','refunded','accept','wait','reject') then
    raise exception 'حالة المزود غير صالحة';
  end if;
  mapped:=case provider_state when 'accept' then 'completed' when 'wait' then 'processing' when 'reject' then 'rejected' else provider_state end;
  if p_refund then mapped:='refunded'; end if;

  select * into o from public.kmcard_orders where id=p_id for update;
  if not found then raise exception 'طلب الشحن غير موجود'; end if;

  -- First terminal provider result wins; stale concurrent polls must not undo a completion or rejection.
  if lower(coalesce(o.status,'')) in ('completed','accepted','accept') then
    return jsonb_build_object('id',o.id,'status',o.status,'provider_status',o.provider_status,'refunded',false,'already_final',true);
  end if;
  if lower(coalesce(o.status,'')) in ('rejected','reject','refunded') then
    -- Repair a missing refund on a rejected order, but never credit it twice.
    if not exists(select 1 from public.wallet_transactions where reference_type='kmcard_refund' and reference_id=o.id) then
      insert into public.wallets(user_id) values(o.user_id) on conflict do nothing;
      select * into w from public.wallets where user_id=o.user_id for update;
      b:=w.balance_syp+o.charged_syp;
      update public.wallets set balance_syp=b,updated_at=now() where user_id=o.user_id;
      insert into public.wallet_transactions(user_id,type,amount,currency,balance_after,reference_type,reference_id,description)
      values(o.user_id,'adjustment',o.charged_syp,'SYP',b,'kmcard_refund',o.id,'تم إرجاع مبلغ الطلب المرفوض إلى المحفظة');
      did_refund:=true;
    end if;
    return jsonb_build_object('id',o.id,'status',o.status,'provider_status',o.provider_status,'refunded',did_refund,'already_final',true);
  end if;

  if mapped in ('rejected','refunded') and not exists(select 1 from public.wallet_transactions where reference_type='kmcard_refund' and reference_id=o.id) then
    insert into public.wallets(user_id) values(o.user_id) on conflict do nothing;
    select * into w from public.wallets where user_id=o.user_id for update;
    b:=w.balance_syp+o.charged_syp;
    update public.wallets set balance_syp=b,updated_at=now() where user_id=o.user_id;
    insert into public.wallet_transactions(user_id,type,amount,currency,balance_after,reference_type,reference_id,description)
    values(o.user_id,'adjustment',o.charged_syp,'SYP',b,'kmcard_refund',o.id,'تم إرجاع مبلغ الطلب المرفوض إلى المحفظة');
    did_refund:=true;
  end if;

  update public.kmcard_orders set status=mapped,
    provider_status=provider_state,
    provider_order_id=coalesce(p_provider_order_id,provider_order_id),
    provider_response=coalesce(p_response,'{}'::jsonb),
    updated_at=now()
  where id=o.id returning * into o;
  return jsonb_build_object('id',o.id,'status',o.status,'provider_status',o.provider_status,'refunded',did_refund);
end; $function$;
