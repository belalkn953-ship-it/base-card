-- Prevent duplicate wallet deductions when the client retries after a timeout.
-- The client must persist and reuse one request UUID until the outcome is known.

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS request_id uuid;

CREATE UNIQUE INDEX IF NOT EXISTS orders_request_id_unique
  ON public.orders (request_id)
  WHERE request_id IS NOT NULL;

-- Replace the legacy four-argument RPC with a backward-shaped RPC that accepts
-- an idempotency key. The default keeps PostgREST schema compatibility, while
-- the function rejects calls that do not provide the key.
DROP FUNCTION IF EXISTS public.purchase_with_wallet(bigint, bigint, text, text);

CREATE FUNCTION public.purchase_with_wallet(
  p_game_id bigint,
  p_package_id bigint,
  p_player_id text,
  p_customer_name text,
  p_request_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  uid uuid := auth.uid();
  pkg public.packages;
  w public.wallets;
  new_balance numeric;
  oid bigint;
  order_no text;
  txid bigint;
  existing record;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'سجّل الدخول أولًا';
  END IF;

  IF p_request_id IS NULL THEN
    RAISE EXCEPTION 'معرّف الطلب غير موجود؛ حدّث الصفحة وحاول مجددًا';
  END IF;

  IF length(trim(coalesce(p_player_id, ''))) = 0 OR length(p_player_id) > 100
     OR length(trim(coalesce(p_customer_name, ''))) = 0 OR length(p_customer_name) > 120 THEN
    RAISE EXCEPTION 'أكمل بيانات الطلب';
  END IF;

  -- Fast path: return the original result for a completed request.
  SELECT o.id, o.order_number, o.user_id, o.game_id, o.package_id,
         o.player_id, o.customer_name, wt.balance_after, wt.currency
    INTO existing
    FROM public.orders o
    LEFT JOIN public.wallet_transactions wt ON wt.id = o.wallet_transaction_id
   WHERE o.request_id = p_request_id;

  IF FOUND THEN
    IF existing.user_id IS DISTINCT FROM uid
       OR existing.game_id IS DISTINCT FROM p_game_id
       OR existing.package_id IS DISTINCT FROM p_package_id
       OR existing.player_id IS DISTINCT FROM trim(p_player_id)
       OR existing.customer_name IS DISTINCT FROM trim(p_customer_name) THEN
      RAISE EXCEPTION 'معرّف الطلب مستخدم لبيانات مختلفة';
    END IF;

    RETURN jsonb_build_object(
      'order_id', existing.id,
      'order_number', existing.order_number,
      'balance_after', existing.balance_after,
      'currency', coalesce(existing.currency, 'SYP'),
      'idempotent_repeat', true
    );
  END IF;

  SELECT p.* INTO pkg
    FROM public.packages p
    JOIN public.games g ON g.id = p.game_id
   WHERE p.id = p_package_id
     AND p.game_id = p_game_id
     AND p.visible = true
     AND g.visible = true;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'الباقة غير متاحة';
  END IF;

  IF pkg.price_amount IS NULL OR pkg.price_amount <= 0
     OR pkg.price_amount > 1000000000 OR pkg.currency <> 'SYP' THEN
    RAISE EXCEPTION 'سعر الباقة غير صالح';
  END IF;

  INSERT INTO public.wallets(user_id)
  VALUES (uid)
  ON CONFLICT DO NOTHING;

  -- Serialize purchases for this wallet, then check the key again. A concurrent
  -- retry for the same user will see the first transaction after acquiring lock.
  SELECT * INTO w
    FROM public.wallets
   WHERE user_id = uid
   FOR UPDATE;

  SELECT o.id, o.order_number, o.user_id, o.game_id, o.package_id,
         o.player_id, o.customer_name, wt.balance_after, wt.currency
    INTO existing
    FROM public.orders o
    LEFT JOIN public.wallet_transactions wt ON wt.id = o.wallet_transaction_id
   WHERE o.request_id = p_request_id;

  IF FOUND THEN
    IF existing.user_id IS DISTINCT FROM uid
       OR existing.game_id IS DISTINCT FROM p_game_id
       OR existing.package_id IS DISTINCT FROM p_package_id
       OR existing.player_id IS DISTINCT FROM trim(p_player_id)
       OR existing.customer_name IS DISTINCT FROM trim(p_customer_name) THEN
      RAISE EXCEPTION 'معرّف الطلب مستخدم لبيانات مختلفة';
    END IF;

    RETURN jsonb_build_object(
      'order_id', existing.id,
      'order_number', existing.order_number,
      'balance_after', existing.balance_after,
      'currency', coalesce(existing.currency, 'SYP'),
      'idempotent_repeat', true
    );
  END IF;

  IF w.balance_syp < pkg.price_amount THEN
    RAISE EXCEPTION 'الرصيد غير كافٍ، اشحن المحفظة أولًا';
  END IF;

  new_balance := w.balance_syp - pkg.price_amount;

  UPDATE public.wallets
     SET balance_syp = new_balance, updated_at = now()
   WHERE user_id = uid;

  order_no := 'BC-' || to_char(now(), 'YYYYMMDD') || '-' ||
              lpad((floor(random() * 900000) + 100000)::text, 6, '0');

  INSERT INTO public.orders(
    order_number, user_id, game_id, package_id, player_id,
    customer_name, payment_number, status, request_id
  )
  VALUES (
    order_no, uid, p_game_id, p_package_id, trim(p_player_id),
    trim(p_customer_name), 'wallet', 'pending', p_request_id
  )
  RETURNING id INTO oid;

  INSERT INTO public.wallet_transactions(
    user_id, type, amount, currency, balance_after,
    reference_type, reference_id, description
  )
  VALUES (
    uid, 'purchase', -pkg.price_amount, 'SYP', new_balance,
    'order', oid, 'شراء من المحفظة'
  )
  RETURNING id INTO txid;

  UPDATE public.orders
     SET wallet_transaction_id = txid
   WHERE id = oid;

  RETURN jsonb_build_object(
    'order_id', oid,
    'order_number', order_no,
    'balance_after', new_balance,
    'currency', pkg.currency,
    'idempotent_repeat', false
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.purchase_with_wallet(bigint, bigint, text, text, uuid)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.purchase_with_wallet(bigint, bigint, text, text, uuid)
  TO authenticated;
