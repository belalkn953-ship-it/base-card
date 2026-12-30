import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const allowedOrigins = new Set([
  "https://belalkn953-ship-it.github.io",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]);
const corsFor = (req)=>{
  const origin = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": allowedOrigins.has(origin) ? origin : "https://belalkn953-ship-it.github.io",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret, x-basecard-admin-pin-session",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin"
  };
};
const json = (data, status = 200, req)=>new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsFor(req || new Request("https://localhost")),
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
const base = "https://api.km-card.com";
const providerStatus = (x)=>{
  const v = x?.status ?? x?.state ?? x?.data?.status ?? x?.data?.state ?? (Array.isArray(x?.data) ? x.data[0]?.status : null) ?? 'wait';
  return String(v).toLowerCase();
};
const providerBalanceError = (x)=>/(insufficient|not enough|no balance|رصيد|balance|funds|credit)/i.test(JSON.stringify(x || ''));
const baseStatus = (s)=>s === 'wait' ? 'pending' : s;
const providerId = (x)=>x?.order_id ?? x?.data?.order_id ?? (Array.isArray(x?.data) ? x.data[0]?.order_id : null) ?? null;
const SAFE_TARGET_KEYS=new Set(['userid','useridhere','playerid','playeridhere','uid','gameid','ايدياللاعب','أيدياللاعب','ايديالمستخدم','أيديالمستخدم','ايديالمسنخدم','ايديالمستحدم','معرفالمستخدم','معرّفالمستخدم','معرفاللاعب','معرّفاللاعب']);
function safeTargetId(params,productId,category){
  if([4,11].includes(Number(productId))||/syriatel|mtn|ام\s*تي\s*ان/i.test(String(category||'')))return '';
  if(!params||typeof params!=='object'||Array.isArray(params))return '';
  for(const [key,value] of Object.entries(params)){
    const normalized=String(key).toLowerCase().replace(/[\s_:-]+/g,'');
    if(!SAFE_TARGET_KEYS.has(normalized)||(typeof value!=='string'&&typeof value!=='number'))continue;
    const id=String(value).replace(/[\u0000-\u001f\u007f]/g,'').trim();
    if(id&&id.length<=80)return id;
  }
  return '';
}
const APPROVED_FREE_FIRE_IDS = new Set([276,277,14,20,23,27,31,426,431,436,437,1104]);
const APPROVED_PUBG_IDS = new Set([114,115,116,117,118,119,259,311,312,313,314,315,917,918,919,920,996,1018,1019,1020,1023,1024,1025,1027,1029,1030,1031]);
const APPROVED_GAME_CATEGORIES = new Set(['8بلياردو','AFK Journey','Blood Strike','Brawl Stars','Call of duty','Clash of Clans','Delta force','FIFA MOBILE FC','Genshin Impact','Hay day','Honkai Star Rail','Marvel Rivals','Mobile Legends','New state mobile','Roblox Global Gards','State of survival','Survival State: Zombie War','Valorant','WOS','YALLA LUDO','Zenless Zone Zero','honor of kings','jawaker tokens','كلاش اوف كلانس عرض','fortnite']);
const APPROVED_GAME_IDS = new Set([7,13,19,203,204,205,162,163,164,161,206,237,238,239,240,241,814,317,455,571,577,723,813,318,549,573,578,623,956,319,574,579,624,949,812,320,575,580,625,788,321,576,628,790,1078,3,459,1079,460,1080,18,572,10,606,16,782,783,25,29,472,474,475,476,600,601,602,603,604,605,607,608,609,610,611,612,613,614,615,617,618,619,620,621,622,629,630,631,632,633,634,635,637,643,644,645,646,647,648,649,654,655,667,668,669,670,671,672,673,674,675,676,681,682,683,684,685,686,688,689,690,691,692,693,694,695,696,697,698,699,700,720,721,722,725,726,727,728,729,730,731,732,733,734,735,736,737,738,740,741,742,743,744,745,746,747,748,749,815,816,1035,1036,1069,1070,1072,1073,1074,1075,1076,1077,1107,1108,1109,1110,1112,1114]);
const PUBLIC_PRODUCT_IDS = new Set([...APPROVED_FREE_FIRE_IDS,...APPROVED_PUBG_IDS,...APPROVED_GAME_IDS,4,11]);
const hasForbiddenCredentialParams=(p)=>Array.isArray(p?.params)&&p.params.some((k)=>/(password|passcode|secret|(?:access|refresh)\s*token|secondary\s*auth|(?:verification|authentication|auth|security|login|sms)\s*code|\botp\b|\b2fa\b|two[\s_-]*factor|كلمة\s*المرور|رمز\s*(?:الدخول|سري|التحقق|المصادقة)|التحقق\s*الثنائي)/i.test(String(k)));
const isChatCatalogProduct=(p)=>{const id=Number(p?.id);return Number(p?.parent_id)===6&&Number.isSafeInteger(id)&&id>0;};
const providerProductAllowed = (p)=>{
  if(hasForbiddenCredentialParams(p))return false;
  const id = Number(p?.id);
  const category = String(p?.category_name || '').trim();
  if (id === 4 || id === 11) return true;
  if (/^FREE FIRE GLOBAL$/i.test(category)) return APPROVED_FREE_FIRE_IDS.has(id);
  if (/^PUBG GLOBAL$/i.test(category)) return APPROVED_PUBG_IDS.has(id);
  if (APPROVED_GAME_CATEGORIES.has(category)) return APPROVED_GAME_IDS.has(id);
  return isChatCatalogProduct(p);
};
const normalizeDigits = (v)=>String(v??'').replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).trim();
const validQuantity = (p, raw)=>{
  let q;try{q=scaledBigInt(raw,6)}catch(_){return false}
  if(q<=0n)return false;
  const values=p?.qty_values;
  if(p?.product_type==='specificPackage'||Array.isArray(values))return Array.isArray(values)&&values.some((v)=>{try{return scaledBigInt(v,6)===q}catch(_){return false}});
  if((p?.product_type==='amount'||p?.product_type==='package')&&values&&typeof values==='object'){
    try{return q>=scaledBigInt(values.min,6)&&q<=scaledBigInt(values.max,6)}catch(_){return false}
  }
  return q===1000000n;
};
const safeOrderParams=(product,submitted)=>{
  if(!submitted||typeof submitted!=='object'||Array.isArray(submitted))return null;
  const required=Array.isArray(product?.params)?product.params.map((k)=>String(k)).filter((k)=>k.trim()):[];
  if(required.length>20||new Set(required).size!==required.length||required.some((k)=>k.length>120||['qty','order_uuid'].includes(k.trim().toLowerCase())))return null;
  const allowed=new Set(required);
  if(Object.keys(submitted).some((k)=>!allowed.has(k)))return null;
  const safe={};
  for(const key of required){
    const value=submitted[key];
    if((typeof value!=='string'&&typeof value!=='number')||String(value).trim()===''||String(value).length>512)return null;
    safe[key]=String(value).trim();
  }
  return safe;
};
const CHAT_MARGIN_NUM=114n, CHAT_MARGIN_DEN=100n, CHAT_COST_SCALE=1000000000000000000n, CHAT_QTY_SCALE=1000000n;
function scaledBigInt(value, scaleDigits){
  let text=normalizeDigits(value).toLowerCase();
  const match=text.match(/^([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/);
  if(!match) throw new Error('invalid decimal');
  const sign=match[1]==='-'?-1n:1n, whole=match[2]||'0', fraction=match[3]||'', exponent=Number(match[4]||0);
  let digits=(whole+fraction).replace(/^0+(?=\d)/,'');
  let places=fraction.length-exponent;
  if(places<0){digits+='0'.repeat(-places);places=0;}
  if(places>scaleDigits){const cut=places-scaleDigits;const keep=Math.max(0,digits.length-cut);const rem=digits.slice(keep);digits=keep?digits.slice(0,keep):'0';if(/[1-9]/.test(rem))digits=(BigInt(digits)+1n).toString();places=scaleDigits;}
  return sign*BigInt((digits||'0')+'0'.repeat(scaleDigits-places));
}
function calculateChatSale(unitCost, quantity){
  const cost=scaledBigInt(unitCost,18), qty=scaledBigInt(quantity,6);
  if(cost<=0n||qty<=0n) throw new Error('invalid price or quantity');
  const numerator=cost*qty*CHAT_MARGIN_NUM, denominator=CHAT_COST_SCALE*CHAT_QTY_SCALE*CHAT_MARGIN_DEN;
  return ((numerator+denominator-1n)/denominator).toString();
}
function formatChatUnitPrice(value){
  const whole=(value/CHAT_COST_SCALE).toString(),fraction=(value%CHAT_COST_SCALE).toString().padStart(18,'0').replace(/0+$/,'');
  return fraction?`${whole}.${fraction}`:whole;
}
function calculateChatUnitSale(baseUnit,baselineCost,currentCost){
  const sale=scaledBigInt(baseUnit,18)+scaledBigInt(currentCost,18)-scaledBigInt(baselineCost,18);
  if(sale<=0n)throw new Error('invalid chat unit price');
  return formatChatUnitPrice(sale);
}
const SECRET_PARAM_KEY='__basecard_encrypted_params_v1';
function isSensitiveParam(k){return /(password|passcode|e-?mail|ايميل|البريد|account|user\s*name|username|secondary\s*auth|verification\s*code|otp|الحساب|اسم\s*المستخدم|كلمة\s*المرور|رمز\s*(سري|التحقق|المصادقة))/i.test(String(k));}
function bytesToBase64(bytes){let binary='';for(const b of bytes)binary+=String.fromCharCode(b);return btoa(binary);}
function base64ToBytes(text){return Uint8Array.from(atob(text),c=>c.charCodeAt(0));}
let encryptionKeyPromise;
async function encryptionKey(){
  if(!encryptionKeyPromise){const hex=Deno.env.get('KM_ORDER_ENCRYPTION_KEY')||'';if(!/^[a-f0-9]{64}$/i.test(hex))throw new Error('secure parameter storage unavailable');const raw=Uint8Array.from(hex.match(/../g).map(x=>parseInt(x,16)));encryptionKeyPromise=crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);}
  return encryptionKeyPromise;
}
async function protectParams(params){
  const secret={},clear={};for(const [k,v] of Object.entries(params||{}))(isSensitiveParam(k)?secret:clear)[k]=v;
  if(!Object.keys(secret).length)return clear;
  const iv=crypto.getRandomValues(new Uint8Array(12)),key=await encryptionKey();
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(secret)));
  return {...clear,[SECRET_PARAM_KEY]:{iv:bytesToBase64(iv),data:bytesToBase64(new Uint8Array(encrypted))}};
}
async function revealParams(params){
  const saved={...(params||{})},blob=saved[SECRET_PARAM_KEY];delete saved[SECRET_PARAM_KEY];if(!blob)return saved;
  const key=await encryptionKey(),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:base64ToBytes(blob.iv)},key,base64ToBytes(blob.data));
  return {...saved,...JSON.parse(new TextDecoder().decode(plain))};
}
function redactProviderResponse(result,params){
  let text=JSON.stringify(result??{});for(const [k,v] of Object.entries(params||{}))if(isSensitiveParam(k)&&v!==undefined&&v!==null&&String(v))text=text.split(String(v)).join('[redacted]');
  try{return JSON.parse(text)}catch{return {status:'redacted'}}
}
let providerCatalogCache={at:0,rows:[]};
Deno.serve(async (req)=>{
  if (req.method === 'OPTIONS') return new Response('ok', {
    headers: corsFor(req)
  });
  const token = Deno.env.get('KM_CARD_API_TOKEN');
  const supaUrl = Deno.env.get('SUPABASE_URL');
  const anon = Deno.env.get('SUPABASE_ANON_KEY');
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!token) return json({
    error: 'KM Card API غير مضبوط'
  }, 500);
  let body = {};
  try {
    body = await req.json();
  } catch  {}
  const action = body.action || 'products';
  const auth = req.headers.get('Authorization') || '';
  const userClient = createClient(supaUrl, anon, {
    global: {
      headers: {
        Authorization: auth
      }
    }
  });
  const admin = createClient(supaUrl, service);
  const audit = async (entry)=>{
    try {
      const { error } = await admin.from('kmcard_order_audit').insert(entry);
      if (error) console.error('[kmcard-proxy] audit write failed');
    } catch {
      console.error('[kmcard-proxy] audit write failed');
    }
  };
  const provider = async (path, init = {})=>{
    const r = await fetch(base + path, {
      ...init,
      headers: {
        ...init.headers || {},
        'api-token': token
      }
    });
    const text = await r.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch  {
      data = {
        status: 'ERROR',
        message: text
      };
    }
    ;
    if (!r.ok || data?.status === 'ERROR') throw new Error(data?.msg || data?.message || 'KM Card API error');
    return data;
  };
  const getProducts = async (force=false)=>{
    if(!force&&providerCatalogCache.rows.length&&Date.now()-providerCatalogCache.at<15000)return providerCatalogCache.rows;
    const data=await provider('/client/api/products');
    providerCatalogCache={at:Date.now(),rows:Array.isArray(data)?data:(data.data||[])};
    return providerCatalogCache.rows;
  };
  const normalizePriceQty=(value)=>{const n=Number(value);return Number.isFinite(n)&&n>0?String(n):'';};
  const isGamePriceProduct=(p)=>{
    const id=Number(p?.id),cat=String(p?.category_name||'').trim();
    if([4,11].includes(id)||Number(p?.parent_id)===6)return false;
    if(/^FREE FIRE GLOBAL$/i.test(cat))return APPROVED_FREE_FIRE_IDS.has(id);
    if(/^PUBG GLOBAL$/i.test(cat))return APPROVED_PUBG_IDS.has(id);
    return APPROVED_GAME_CATEGORIES.has(cat)&&APPROVED_GAME_IDS.has(id);
  };
  const calculateAnchoredTotal=(baseUnit,baselineCost,currentCost,quantity)=>{
    const base=scaledBigInt(baseUnit,18),oldCost=scaledBigInt(baselineCost,18),newCost=scaledBigInt(currentCost,18),qty=scaledBigInt(quantity,6);
    const adjusted=base+newCost-oldCost;if(adjusted<=0n||qty<=0n)throw new Error('invalid anchored price');
    const numerator=adjusted*qty,denominator=CHAT_COST_SCALE*CHAT_QTY_SCALE;
    return ((numerator+denominator-1n)/denominator).toString();
  };
  const calculateGameSale=(baseSale,baselineCost,currentCost,quantity)=>{
    const base=scaledBigInt(baseSale,18),delta=scaledBigInt(currentCost,18)-scaledBigInt(baselineCost,18),qty=scaledBigInt(quantity,6);
    const total=base+(delta*qty)/CHAT_QTY_SCALE;if(total<=0n)throw new Error('invalid anchored price');
    const centScale=10000000000000000n,cents=(total+centScale/2n)/centScale,whole=cents/100n,fraction=cents%100n;
    return fraction===0n?whole.toString():`${whole}.${fraction.toString().padStart(2,'0')}`;
  };
  const readSaleMap=async()=>{
    const {data,error}=await admin.from('settings').select('value').eq('key','km_sale_prices').maybeSingle();
    if(error)throw error;try{return typeof data?.value==='string'?JSON.parse(data.value||'{}'):(data?.value||{})}catch(_){throw new Error('تعذر قراءة أسعار البيع')}
  };
  const fetchAnchors=async(kind,ids)=>{
    if(!ids.length)return[];
    const {data,error}=await admin.from('km_price_anchors').select('product_kind,product_id,sale_quantity,base_sale_price_syp,provider_cost_syp').eq('product_kind',kind).in('product_id',ids);
    if(error)throw error;return data||[];
  };
  const writeAnchorSeeds=async(rows)=>{
    if(!rows.length)return;
    const {error}=await admin.from('km_price_anchors').upsert(rows,{onConflict:'product_kind,product_id,sale_quantity',ignoreDuplicates:true});
    if(error)throw error;
  };
  const ensureChatAnchors=async(rows)=>{
    const products=rows.filter(p=>isChatCatalogProduct(p)&&providerProductAllowed(p)&&p.available!==false&&Number(p.price)>0);
    const ids=[...new Set(products.map(p=>Number(p.id)))];let anchors=await fetchAnchors('chat',ids);
    const have=new Set(anchors.map(a=>`${Number(a.product_id)}:1`));
    const seeds=products.filter(p=>!have.has(`${Number(p.id)}:1`)).map(p=>({product_kind:'chat',product_id:Number(p.id),sale_quantity:1,base_sale_price_syp:String(Number(p.price)*1.14),provider_cost_syp:String(p.price)}));
    await writeAnchorSeeds(seeds);if(seeds.length)anchors=await fetchAnchors('chat',ids);return anchors;
  };
  const gameSaleMaps=async(rows)=>{
    const priceMap=await readSaleMap(),products=rows.filter(p=>isGamePriceProduct(p)&&Number(p.price)>0),byId=new Map(products.map(p=>[Number(p.id),p])),ids=[...byId.keys()];
    let anchors=await fetchAnchors('game',ids);const anchorKey=a=>`${Number(a.product_id)}:${normalizePriceQty(a.sale_quantity)}`,have=new Set(anchors.map(anchorKey)),seeds=[];
    for(const [key,value] of Object.entries(priceMap||{})){
      const [idText,qtyText,...extra]=String(key).split(':');if(extra.length||!/^\d+$/.test(idText))continue;
      const id=Number(idText),p=byId.get(id),qty=normalizePriceQty(qtyText),base=Number(value);
      if(!p||!qty||!Number.isFinite(base)||base<=0||!validQuantity(p,qty)||have.has(`${id}:${qty}`))continue;
      seeds.push({product_kind:'game',product_id:id,sale_quantity:qty,base_sale_price_syp:String(value),provider_cost_syp:String(p.price)});have.add(`${id}:${qty}`);
    }
    await writeAnchorSeeds(seeds);if(seeds.length)anchors=await fetchAnchors('game',ids);
    const anchorMap=new Map(anchors.map(a=>[anchorKey(a),a])),out=new Map();
    for(const [key,value] of Object.entries(priceMap||{})){
      const [idText,qtyText,...extra]=String(key).split(':');if(extra.length||!/^\d+$/.test(idText))continue;
      const id=Number(idText),p=byId.get(id),qty=normalizePriceQty(qtyText),base=Number(value),anchor=anchorMap.get(`${id}:${qty}`);
      if(!p||!qty||!Number.isFinite(base)||base<=0||!validQuantity(p,qty)||!anchor)continue;
      try{const sale=calculateGameSale(base,anchor.provider_cost_syp,p.price,qty);const map=out.get(id)||{};map[qty]=Number(sale);out.set(id,map)}catch(_){}
    }
    return out;
  };
  const isFreeFirePriceProduct=p=>/^FREE FIRE GLOBAL$/i.test(String(p?.category_name||'').trim())&&APPROVED_FREE_FIRE_IDS.has(Number(p?.id));
  const readUsdSaleMap=async()=>{
    const {data,error}=await admin.from('settings').select('value').eq('key','km_sale_prices_usd').maybeSingle();
    if(error)throw error;try{return typeof data?.value==='string'?JSON.parse(data.value||'{}'):(data?.value||{})}catch(_){throw new Error('تعذر قراءة أسعار الدولار')}
  };
  const gameUsdSaleMaps=async(rows)=>{
    const saved=await readUsdSaleMap(),products=(rows||[]).filter(p=>isFreeFirePriceProduct(p)&&p.available!==false&&Number(p.price)>0),byId=new Map(products.map(p=>[Number(p.id),p])),items=[];
    for(const [key,value] of Object.entries(saved||{})){
      const [idText,qtyText,...extra]=String(key).split(':'),id=Number(idText),p=byId.get(id),quantity=normalizePriceQty(qtyText);
      if(extra.length||!/^[0-9]+$/.test(idText)||!p||quantity!=='1'||!Number.isFinite(Number(value))||Number(value)<=0)continue;
      items.push({product_id:id,quantity:1,provider_cost_usd:String(p.price)});
    }
    if(items.length){const {error}=await admin.rpc('service_sync_km_usd_game_prices',{p_items:items});if(error)throw new Error('تعذر تحديث أسعار الدولار؛ لم يتغير أي سعر')}
    const current=await readUsdSaleMap(),out=new Map();
    for(const [key,value] of Object.entries(current||{})){
      const [idText,qtyText,...extra]=String(key).split(':'),id=Number(idText),quantity=normalizePriceQty(qtyText);
      if(extra.length||!/^[0-9]+$/.test(idText)||!APPROVED_FREE_FIRE_IDS.has(id)||quantity!=='1'||!Number.isFinite(Number(value))||Number(value)<=0)continue;
      const prices=out.get(id)||{};prices['1']=Number(value);out.set(id,prices);
    }
    return out;
  };
  // Sync only denominations already configured in km_sale_prices; supplier costs
  // stay in the service-only anchor table and never enter the public response.
  const transferSaleMaps=async(rows)=>{
    const savedMap=await readSaleMap();
    const byId=new Map((rows||[]).filter(p=>[4,11].includes(Number(p.id))&&providerProductAllowed(p)&&p.available!==false&&Number(p.price)>0).map(p=>[Number(p.id),p]));
    const items=[];
    for(const [key,value] of Object.entries(savedMap||{})){
      const parts=String(key).split(':');if(parts.length!==2||!/^\d+$/.test(parts[0]))continue;
      const id=Number(parts[0]),product=byId.get(id),quantity=normalizePriceQty(parts[1]);
      if(!product||!quantity||!Number.isFinite(Number(value))||Number(value)<=0||!validQuantity(product,quantity))continue;
      items.push({product_id:id,quantity,provider_cost_syp:String(product.price)});
    }
    if(items.length){
      const {error}=await admin.rpc('service_sync_km_transfer_prices',{p_items:items});
      if(error)throw new Error('تعذر تحديث أسعار التحويل؛ لم يتم تغيير أي طلب');
    }
    const currentMap=await readSaleMap(),out=new Map();
    for(const [key,value] of Object.entries(currentMap||{})){
      const parts=String(key).split(':');if(parts.length!==2||!/^\d+$/.test(parts[0]))continue;
      const id=Number(parts[0]),quantity=normalizePriceQty(parts[1]);
      if(![4,11].includes(id)||!quantity||!Number.isFinite(Number(value))||Number(value)<=0)continue;
      const product=byId.get(id);if(!product||!validQuantity(product,quantity))continue;
      const prices=out.get(id)||{};prices[quantity]=Number(value);out.set(id,prices);
    }
    return out;
  };
  const quoteChatSale=async(product,quantity)=>{
    const anchors=await ensureChatAnchors([product]),anchor=anchors.find(a=>Number(a.product_id)===Number(product.id)&&Number(a.sale_quantity)===1);
    if(!anchor)throw new Error('تعذر تحديد سعر هذه الباقة');
    return calculateAnchoredTotal(anchor.base_sale_price_syp,anchor.provider_cost_syp,product.price,quantity);
  };
  const quoteGameSale=async(product,quantity)=>{
    if(!isGamePriceProduct(product))return null;
    const priceMap=await readSaleMap(),qty=normalizePriceQty(quantity),key=`${Number(product.id)}:${qty}`,base=Number(priceMap[key]??(qty==='1'?priceMap[String(Number(product.id))]:undefined));
    if(!Number.isFinite(base)||base<=0)return null;
    let anchors=await fetchAnchors('game',[Number(product.id)]),anchor=anchors.find(a=>normalizePriceQty(a.sale_quantity)===qty);
    if(!anchor){await writeAnchorSeeds([{product_kind:'game',product_id:Number(product.id),sale_quantity:qty,base_sale_price_syp:String(base),provider_cost_syp:String(product.price)}]);anchors=await fetchAnchors('game',[Number(product.id)]);anchor=anchors.find(a=>normalizePriceQty(a.sale_quantity)===qty)}
    if(!anchor)throw new Error('تعذر تحديد سعر هذه الباقة');
    return calculateGameSale(base,anchor.provider_cost_syp,product.price,qty);
  };
  const requireAdmin=async()=>{
    const {data:ud,error:ue}=await userClient.auth.getUser();if(ue||!ud.user)return{ok:false,status:401,error:'سجّل الدخول أولًا'};
    const sessionToken=req.headers.get('x-basecard-admin-pin-session')||'';
    if(!/^[0-9a-f-]{36}$/.test(sessionToken))return{ok:false,status:403,error:'يلزم التحقق من الرمز السري'};
    const {data:pinOk,error:pinError}=await userClient.rpc('admin_pin_session_valid',{p_session_token:sessionToken});
    if(pinError||pinOk!==true)return{ok:false,status:403,error:'انتهت صلاحية التحقق؛ أعد إدخال الرمز السري'};
    const {data:profile,error}=await admin.from('profiles').select('role').eq('id',ud.user.id).maybeSingle();
    if(error||profile?.role!=='admin')return{ok:false,status:403,error:'غير مصرح'};return{ok:true,user:ud.user};
  };
  const finalize = async (row, result, status, forceRefund = false)=>{
    const final = await admin.rpc('finalize_kmcard_order', {
      p_id: Number(row.id),
      p_status: status,
      p_provider_order_id: providerId(result),
      p_response: result,
      p_refund: forceRefund || status === 'reject'
    });
    if (final.error) throw final.error;
    return final.data;
  };
  try {
    if(action==='admin_transfer_price_list'){
      const gate=await requireAdmin();if(!gate.ok)return json({error:gate.error},gate.status,req);
      const rows=await getProducts(true),maps=await transferSaleMaps(rows);
      const products=[];
      for(const id of [4,11]){
        const product=rows.find(p=>Number(p.id)===id);
        for(const [quantity,value] of (maps.get(id)||new Map()).entries()){
          products.push({id,name:String(product?.name||product?.category_name||''),available:product?.available!==false,quantity,base_sale_price_syp:String(value)});
        }
      }
      return json({products:products.sort((a,b)=>a.id-b.id||Number(a.quantity)-Number(b.quantity))},200,req);
    }
    if(action==='admin_set_transfer_price'){
      const gate=await requireAdmin();if(!gate.ok)return json({error:gate.error},gate.status,req);
      const productId=Number(body.product_id),quantity=normalizeDigits(body.quantity),sale=Number(body.base_sale_price_syp);
      const rows=await getProducts(true),p=rows.find(x=>Number(x.id)===productId&&providerProductAllowed(x)&&x.available!==false);
      const existingMap=await readSaleMap(),saleKey=`${productId}:${normalizePriceQty(quantity)}`;
      if(![4,11].includes(productId)||!p||!Number(p.price)||!validQuantity(p,quantity)||!Object.prototype.hasOwnProperty.call(existingMap,saleKey)||!Number.isFinite(sale)||sale<=0||sale>1000000000000)
        return json({error:'أدخل سعرًا صحيحًا لكمية تحويل موجودة'},400,req);
      const saved=await admin.rpc('service_set_km_price_anchor',{p_product_kind:'transfer',p_product_id:productId,p_quantity:Number(quantity),p_base_sale_price_syp:sale,p_provider_cost_syp:Number(p.price)});
      if(saved.error)return json({error:'تعذر حفظ سعر التحويل الأساسي'},500,req);
      return json({ok:true,base_sale_price_syp:String(sale)},200,req);
    }
    if(action==='admin_chat_price_list'){
      const gate=await requireAdmin();if(!gate.ok)return json({error:gate.error},gate.status,req);
      const rows=await getProducts(true),apps=rows.filter(p=>isChatCatalogProduct(p)&&providerProductAllowed(p));
      const anchors=await ensureChatAnchors(apps),map=new Map(anchors.map(a=>[Number(a.product_id),a]));
      return json({products:apps.map(p=>({id:Number(p.id),name:String(p.name||''),available:p.available!==false,base_sale_price_syp:String(map.get(Number(p.id))?.base_sale_price_syp||'')})).sort((a,b)=>a.id-b.id)},200,req);
    }
    if(action==='admin_set_chat_price'){
      const gate=await requireAdmin();if(!gate.ok)return json({error:gate.error},gate.status,req);
      const productId=Number(body.product_id),sale=Number(body.base_sale_price_syp),rows=await getProducts(true),p=rows.find(x=>Number(x.id)===productId&&Number(x.parent_id)===6&&providerProductAllowed(x));
      if(!p||!Number(p.price)||!Number.isFinite(sale)||sale<=0||sale>1000000000000)return json({error:'أدخل سعرًا صحيحًا لهذا التطبيق'},400,req);
      const saved=await admin.rpc('service_set_km_price_anchor',{p_product_kind:'chat',p_product_id:productId,p_quantity:1,p_base_sale_price_syp:sale,p_provider_cost_syp:Number(p.price)});
      if(saved.error)return json({error:'تعذر حفظ السعر الأساسي'},500,req);
      return json({ok:true,base_sale_price_syp:String(sale)},200,req);
    }
    if(action==='admin_game_usd_price_list'){
      const gate=await requireAdmin();if(!gate.ok)return json({error:gate.error},gate.status,req);
      const rows=await getProducts(true),prices=await gameUsdSaleMaps(rows),saved=await readUsdSaleMap(),byId=new Map(rows.filter(isFreeFirePriceProduct).map(p=>[Number(p.id),p]));
      const products=[...APPROVED_FREE_FIRE_IDS].sort((a,b)=>a-b).map(id=>{const p=byId.get(id),value=prices.get(id)?.['1']??saved[`${id}:1`]??'';return{id,name:String(p?.name||`Free Fire ${id}`),available:p?.available!==false,base_sale_price_usd:value===undefined?'':String(value)}});
      return json({products},200,req);
    }
    if(action==='admin_set_game_price_usd'){
      const gate=await requireAdmin();if(!gate.ok)return json({error:gate.error},gate.status,req);
      const productId=Number(body.product_id),sale=Number(body.base_sale_price_usd),rows=await getProducts(true),p=rows.find(x=>Number(x.id)===productId&&isFreeFirePriceProduct(x)&&x.available!==false);
      if(!p||!Number(p.price)||!Number.isFinite(sale)||sale<=0||sale>1000000000000)return json({error:'أدخل سعرًا صحيحًا بالدولار لباقة فري فاير'},400,req);
      const saved=await admin.rpc('service_set_km_usd_price_anchor',{p_product_id:productId,p_base_sale_price_usd:sale,p_provider_cost_usd:Number(p.price)});
      if(saved.error)return json({error:'تعذر حفظ سعر الدولار الأساسي؛ لم يتغير أي سعر'},500,req);
      return json({ok:true,base_sale_price_usd:String(sale)},200,req);
    }
    if(action==='admin_set_game_price'){
      const gate=await requireAdmin();if(!gate.ok)return json({error:gate.error},gate.status,req);
      const productId=Number(body.product_id),quantity=normalizeDigits(body.quantity??1),sale=Number(body.base_sale_price_syp),rows=await getProducts(true),p=rows.find(x=>Number(x.id)===productId&&providerProductAllowed(x)&&isGamePriceProduct(x));
      if(!p||!Number(p.price)||!validQuantity(p,quantity)||!Number.isFinite(sale)||sale<=0||sale>1000000000000)return json({error:'أدخل سعرًا وكمية صحيحين لهذه الباقة'},400,req);
      const saved=await admin.rpc('service_set_km_price_anchor',{p_product_kind:'game',p_product_id:productId,p_quantity:Number(quantity),p_base_sale_price_syp:sale,p_provider_cost_syp:Number(p.price)});
      if(saved.error)return json({error:'تعذر حفظ السعر الأساسي'},500,req);
      return json({ok:true,base_sale_price_syp:String(sale)},200,req);
    }
    if (action === 'products') {
      const {data:customerData,error:customerError}=await userClient.auth.getUser();
      const customerAuthenticated=!customerError&&!!customerData?.user;
      const rows=await getProducts(true),chatAnchors=await ensureChatAnchors(rows);const dynamicGamePrices=await gameSaleMaps(rows),dynamicGamePricesUsd=await gameUsdSaleMaps(rows),dynamicTransferPrices=await transferSaleMaps(rows);
      const chatAnchorMap=new Map(chatAnchors.map(a=>[Number(a.product_id),a]));
      const safeFields=['id','name','available','category_name','parent_id','params','product_type','qty_values'];
      const products=rows.filter(p=>(customerAuthenticated||!isGamePriceProduct(p))&&(PUBLIC_PRODUCT_IDS.has(Number(p.id))||isChatCatalogProduct(p))).map((p)=>{
        const safe=Object.fromEntries(safeFields.filter((k)=>p[k]!==undefined).map((k)=>[k,p[k]]));
        const id=Number(p.id),prices=dynamicGamePrices.get(id),usdPrices=dynamicGamePricesUsd.get(id),transferPrices=dynamicTransferPrices.get(id);
        if(prices){safe.sale_prices_syp=prices;if(prices['1']!==undefined)safe.sale_price_syp=prices['1'];}
        if(usdPrices){safe.sale_prices_usd=usdPrices;if(usdPrices['1']!==undefined)safe.sale_price_usd=usdPrices['1'];}
        if(transferPrices){safe.sale_prices_syp=transferPrices;}
        if(isChatCatalogProduct(p)&&providerProductAllowed(p)&&p.available!==false&&Number(p.price)>0){
          const anchor=chatAnchorMap.get(id);
          if(anchor){try{safe.sale_unit_price_syp=calculateChatUnitSale(anchor.base_sale_price_syp,anchor.provider_cost_syp,p.price)}catch(_){}}
        }
        if(hasForbiddenCredentialParams(p)){safe.available=false;safe.params=[];delete safe.sale_unit_price_syp;}
        return safe;
      });
      return json({products});
    }
    if(action==='quote'){
      const productId=Number(body.product_id),rawQty=String(body.qty??'');
      const rows=await getProducts();const p=rows.find((x)=>Number(x.id)===productId&&x.available!==false);
      if(!p||Number(p.parent_id)!==6||!providerProductAllowed(p))return json({error:'المنتج غير متاح حاليًا'},400,req);
      if(!validQuantity(p,rawQty))return json({error:'الكمية غير صحيحة أو خارج حدود المنتج'},400,req);
      if(!Number(p.price)||Number(p.price)<=0)return json({error:'تعذر تحديد السعر حاليًا'},503,req);
      return json({sale_price_syp:await quoteChatSale(p,rawQty),currency:'SYP'},200,req);
    }
    // Called only by a trusted pg_cron/pg_net job. Never expose this to browser users.
    if (action === 'poll') {
      const cronSecret = Deno.env.get('KM_CRON_SECRET');
      const supplied = req.headers.get('x-cron-secret') || body.secret || '';
      if (!cronSecret || supplied !== cronSecret) return json({
        error: 'poll غير مصرح'
      }, 401);
      const { data: rows, error } = await admin.from('kmcard_orders').select('*').in('status', [
        'pending',
        'processing'
      ]).order('created_at').limit(50);
      if (error) throw error;
      const pendingRows=rows||[];
      const retryProducts=pendingRows.some((row)=>!row.provider_order_id)?await getProducts(true):[];
      const results = [];
      for (const row of pendingRows){
        let result;
        let retryParams={};
        try {
          if (row.provider_order_id) {
            result = await provider(`/client/api/check?orders=${encodeURIComponent(JSON.stringify([
              row.provider_order_id
            ]))}`);
          } else {
            const product=retryProducts.find((p)=>Number(p.id)===Number(row.product_id)&&p.available!==false);
            const rejectUnsafeRetry=async(reason)=>{
              const final=await finalize(row,{error:reason},'reject',true);
              await audit({user_id:row.user_id,request_id:crypto.randomUUID(),event_type:'validation_rejected',product_id:Number(row.product_id),quantity:Number(row.quantity),order_id:Number(row.id),provider_status:'reject',reason_code:reason});
              results.push({id:row.id,status:final?.status||'rejected'});
            };
            if(!product||!providerProductAllowed(product)||!validQuantity(product,String(row.quantity))){
              await rejectUnsafeRetry('retry_product_or_quantity_invalid');
              continue;
            }
            retryParams=safeOrderParams(product,await revealParams(row.params||{}));
            if(retryParams===null){
              await rejectUnsafeRetry('retry_params_invalid');
              continue;
            }
            const attempt=await admin.rpc('register_kmcard_order_attempt',{p_user_id:row.user_id,p_request_id:crypto.randomUUID(),p_product_id:Number(row.product_id),p_quantity:Number(row.quantity),p_limit:10});
            if(attempt.error)throw attempt.error;
            if(!attempt.data?.allowed){results.push({id:row.id,status:row.status,deferred:true});continue;}
            // Only catalog-declared parameters are forwarded; quantity and idempotency stay server-owned.
            const q = new URLSearchParams({qty:String(row.quantity),order_uuid:String(row.order_uuid)});
            for (const [k, v] of Object.entries(retryParams)) q.set(k, String(v));
            result = await provider(`/client/api/newOrder/${Number(product.id)}/params?${q.toString()}`);
          }
        } catch (providerError) {
          const message=providerError instanceof Error?providerError.message:'';
          if(providerBalanceError(message)){
            const final=await finalize(row,{error:'provider_insufficient_balance'},'reject',true);
            await audit({user_id:row.user_id,request_id:crypto.randomUUID(),event_type:'provider_error',product_id:Number(row.product_id),quantity:Number(row.quantity),order_id:Number(row.id),provider_status:'reject',reason_code:'provider_insufficient_balance'});
            results.push({id:row.id,status:final?.status||'refunded',refunded:true});
          }else{
            await audit({user_id:row.user_id,request_id:crypto.randomUUID(),event_type:'provider_retry_pending',product_id:Number(row.product_id),quantity:Number(row.quantity),order_id:Number(row.id),provider_status:'wait',reason_code:'ambiguous_provider_transport_failure'});
            results.push({id:row.id,status:row.status,retry_pending:true});
          }
          continue;
        }
        const rawStatus = providerStatus(row.provider_order_id ? (result?.data || [])[0] || result : result);
        const status = providerBalanceError(result) ? 'reject' : rawStatus;
        const safeResult=redactProviderResponse(result,retryParams);
        const final = await finalize(row, safeResult, baseStatus([
          'accept',
          'wait',
          'reject'
        ].includes(status) ? status : 'wait'));
        if (final?.status && final.status !== row.status) {
          await audit({
            user_id: row.user_id, request_id: crypto.randomUUID(), event_type: 'provider_status',
            product_id: Number(row.product_id), quantity: Number(row.quantity), order_id: Number(row.id),
            provider_status: String(final.provider_status || status), reason_code: 'polled_status_change'
          });
        }
        results.push({
          id: row.id,
          status: final?.status || status
        });
      }
      return json({
        ok: true,
        processed: results.length,
        results
      });
    }
    const { data: ud, error: ue } = await userClient.auth.getUser();
    if (ue || !ud.user) return json({
      error: 'سجّل الدخول أولًا'
    }, 401);
    if (action === 'my_orders') {
      // Rolling window: show only the user's orders from the last 24 hours.
      const end = new Date();
      const start = new Date(end.getTime() - 24 * 60 * 60 * 1000).toISOString();
      const [km, legacy] = await Promise.all([
        admin.from('kmcard_orders').select('order_number,status,provider_status,product_id,category_name,product_name,params,charged_syp,created_at,updated_at').eq('user_id', ud.user.id).gte('created_at', start).lt('created_at', end).order('created_at', {
          ascending: false
        }),
        admin.from('orders').select('order_number,status,game_id,package_id,player_id,created_at,updated_at').eq('user_id', ud.user.id).gte('created_at', start).lt('created_at', end).order('created_at', {
          ascending: false
        })
      ]);
      if (km.error && legacy.error) throw km.error;
      const packageIds=[...new Set((legacy.data||[]).map((x)=>Number(x.package_id)).filter(Number.isFinite))];
      const oldPackages=packageIds.length?await admin.from('packages').select('id,name,price,price_amount,currency').in('id',packageIds):{data:[]};
      const packageMap=new Map((oldPackages.data||[]).map((x)=>[Number(x.id),x]));
      return json({
        orders: [
          ...(km.data || []).map((x)=>{
              const {params,product_id,...safe}=x;
              return {...safe,source:'kmcard',title:x.category_name||'خدمة الشحن',package_name:x.product_name,amount:x.charged_syp,currency:'SYP',target_id:safeTargetId(params,product_id,x.category_name)||null};
            }),
          ...(legacy.data || []).map((x)=>{const pkg=packageMap.get(Number(x.package_id));const {player_id,...safe}=x;return {
              ...safe,
              source: 'legacy',
              title: 'طلب شحن',
              package_name: pkg?.name||'—',
              target_id: player_id||null,
              amount: Number(pkg?.price_amount??pkg?.price??0),
              currency: pkg?.currency||'SYP'
            }})
        ].sort((a, b)=>new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      }, 200, req);
    }
    if (action === 'order') {
      const requestId = crypto.randomUUID();
      const requested = body.product || {};
      const productId = Number(requested.id);
      const qtyRaw=String(body.qty??1);
      const qty = Number(qtyRaw);
      const params = body.params && typeof body.params === 'object' ? body.params : {};
      if (!Number.isFinite(productId) || productId <= 0 || qty <= 0 || !Number.isFinite(qty)) {
        await audit({
          user_id: ud.user.id, request_id: requestId, event_type: 'validation_rejected',
          product_id: Number.isFinite(productId) ? productId : null,
          quantity: Number.isFinite(qty) ? qty : null, reason_code: 'invalid_product_or_quantity'
        });
        return json({ error: 'بيانات المنتج غير صالحة' }, 400, req);
      }
      const { data: rateCheck, error: rateError } = await admin.rpc('register_kmcard_order_attempt', {
        p_user_id: ud.user.id,
        p_request_id: requestId,
        p_product_id: productId,
        p_quantity: qty,
        p_limit: 10
      });
      if (rateError) {
        console.error('[kmcard-proxy] rate limiter unavailable');
        return json({ error: 'تعذر التحقق من حماية الطلب حاليًا؛ حاول بعد قليل' }, 503, req);
      }
      if (!rateCheck?.allowed) {
        return json({ error: 'أرسلت طلبات كثيرة خلال دقيقة؛ انتظر قليلًا ثم حاول مجددًا' }, 429, req);
      }
      // Never trust catalogue data or price supplied by the browser: resolve the product again from KM Card.
      const products=await getProducts(true);
      const p = products.find((x)=>Number(x.id) === productId && x.available !== false);
      if (!p || !providerProductAllowed(p) || !Number(p.price) || Number(p.price) <= 0) {
        await audit({
          user_id: ud.user.id, request_id: requestId, event_type: 'validation_rejected',
          product_id: productId, quantity: qty, reason_code: 'product_unavailable_or_not_allowed'
        });
        return json({ error: 'الباقة غير مدعومة أو غير متاحة حاليًا' }, 400, req);
      }
      if (!validQuantity(p, qtyRaw)) {
        await audit({
          user_id: ud.user.id, request_id: requestId, event_type: 'validation_rejected',
          product_id: productId, quantity: qty, reason_code: 'unsupported_quantity'
        });
        return json({ error: 'الكمية غير مدعومة لهذا المنتج' }, 400, req);
      }
      const isChatProduct=Number(p.parent_id)===6;
      const isTransferProduct=[4,11].includes(Number(p.id));
      let gameSaleQuote=null,transferSaleQuote=null;
      if(isTransferProduct){
        const transferPrices=await transferSaleMaps(products);
        const current=transferPrices.get(Number(p.id))?.[normalizePriceQty(qtyRaw)];
        if(!Number.isFinite(Number(current))||Number(current)<=0)return json({error:'سعر هذه الباقة غير مضبوط حاليًا؛ تواصل مع الدعم'},400,req);
        transferSaleQuote=String(Number(current));
        if(String(body.quoted_sale_price_syp??'')!==transferSaleQuote)return json({error:'تغيّر السعر؛ حدّث السعر قبل الشراء'},409,req);
      }else if(isChatProduct){
        const serverQuote=await quoteChatSale(p,qtyRaw);
        if(String(body.quoted_sale_price_syp??'')!==serverQuote)return json({error:'تغيّر السعر؛ حدّث السعر قبل الشراء'},409,req);
      }else if(isGamePriceProduct(p)){
        gameSaleQuote=await quoteGameSale(p,qtyRaw);
        if(gameSaleQuote===null)return json({error:'سعر هذه الباقة غير مضبوط حاليًا؛ تواصل مع الدعم'},400,req);
        if(body.quoted_sale_price_syp!==undefined&&String(body.quoted_sale_price_syp)!==gameSaleQuote)return json({error:'تغيّر السعر؛ حدّث الصفحة قبل الشراء'},409,req);
      }
      const paramsWithPlayer=safeOrderParams(p,params);
      if(paramsWithPlayer===null){
        await audit({
          user_id: ud.user.id, request_id: requestId, event_type: 'validation_rejected',
          product_id: productId, quantity: qty, reason_code: 'invalid_or_unexpected_params'
        });
        return json({ error: 'المعلومات غير صحيحة أو ناقصة، حاول مرة أخرى' }, 400, req);
      }
      const storedParams=await protectParams(paramsWithPlayer);
      const created=isChatProduct
        ? await admin.rpc('create_kmcard_chat_order',{
            p_user_id:ud.user.id,p_product_id:Number(p.id),p_product_name:String(p.name||''),
            p_category_name:String(p.category_name||''),p_quantity:qtyRaw,
            p_provider_unit_cost_syp:String(p.price),p_params:storedParams,p_order_uuid:body.idempotency_key||null
          })
        : await admin.rpc('create_kmcard_order_internal',{
            p_user_id:ud.user.id,p_product_id:Number(p.id),p_product_name:String(p.name||''),p_category_name:String(p.category_name||''),
            p_quantity:qty,p_price_usd:Number(p.price),p_params:storedParams,p_order_uuid:body.idempotency_key||null,p_sale_price_syp:isTransferProduct?transferSaleQuote:gameSaleQuote
          });
      if (created.error) {
        await audit({
          user_id: ud.user.id, request_id: requestId, event_type: 'order_creation_rejected',
          product_id: productId, quantity: qty, reason_code: 'wallet_price_or_order_validation'
        });
        const rawError=String(created.error.message||'');
        const safeError=/insufficient|wallet|الرصيد غير كافٍ/i.test(rawError)?'الرصيد غير كافٍ، اشحن محفظتك أولًا':/سعر البيع غير مضبوط|price/i.test(rawError)?'سعر هذه الباقة غير مضبوط حاليًا؛ تواصل مع الدعم':'تعذر إنشاء الطلب حاليًا';
        return json({ok:false,error:safeError,charged_syp:0,refunded:false},400,req);
      }
      const row = created.data;
      const savedResult=await admin.from('kmcard_orders').select('id,user_id,product_id,quantity,params,order_uuid,provider_order_id,status,provider_status,order_number,charged_syp').eq('id',Number(row?.id)).eq('user_id',ud.user.id).maybeSingle();
      if(savedResult.error||!savedResult.data)throw new Error('تعذر التحقق من الطلب المحفوظ');
      const saved=savedResult.data;
      const savedParams=safeOrderParams(p,await revealParams(saved.params||{}));
      if(Number(saved.product_id)!==productId||Number(saved.quantity)!==qty||savedParams===null||JSON.stringify(savedParams)!==JSON.stringify(paramsWithPlayer)){
        await audit({user_id:ud.user.id,request_id:requestId,event_type:'validation_rejected',product_id:productId,quantity:qty,order_id:Number(saved.id),reason_code:'idempotency_payload_mismatch'});
        return json({error:'رقم الطلب مستخدم لبيانات مختلفة؛ أنشئ طلبًا جديدًا'},409,req);
      }
      // A repeated browser submission returns the persisted order and never submits a second provider request.
      if (row?.already_exists && (saved.provider_order_id || ['completed','rejected','refunded'].includes(String(saved.status||'').toLowerCase()))) {
        await audit({
          user_id: ud.user.id, request_id: requestId, event_type: 'idempotent_repeat',
          product_id: productId, quantity: qty, order_id: Number(row.id),
          provider_status: String(row.provider_status || row.status), reason_code: 'same_order_uuid'
        });
        return json({
          ok: true,
          order_id: saved.id,
          order_number: saved.order_number,
          status: saved.status,
          provider_status: saved.provider_status,
          charged_syp: saved.charged_syp,
          balance_after: row.balance_after ?? null,
          balance_currency: 'SYP'
        });
      }
      const q = new URLSearchParams({
        qty: String(qty),
        order_uuid: String(row.order_uuid)
      });
      for (const [k, v] of Object.entries(paramsWithPlayer)){
        if (v !== undefined && v !== null) q.set(k, String(v));
      }
      let result;
      try {
        result = await provider(`/client/api/newOrder/${Number(p.id)}/params?${q.toString()}`);
      } catch (providerError) {
        // A transport failure is ambiguous: KM Card may have accepted the order
        // even if the response never reached us. Keep the wallet charge and let
        // the scheduled poll retry with the same order_uuid (provider idempotency).
        const errorMessage = providerError instanceof Error ? providerError.message : '';
        const isProviderBalanceFailure = providerBalanceError(errorMessage);
        if (isProviderBalanceFailure) {
          const final = await finalize(
            {id:Number(row.id)},
            {error:'provider_insufficient_balance'},
            'reject',
            true
          );
          await audit({
            user_id: ud.user.id, request_id: requestId, event_type: 'provider_error',
            product_id: productId, quantity: qty, order_id: Number(row.id),
            provider_status: 'reject', reason_code: 'provider_insufficient_balance'
          });
          return json({
            ok: false,
            order_id: row.id,
            order_number: row.order_number,
            status: final?.status || 'refunded',
            provider_status: 'reject',
            refunded: true,
            error: 'لا يوجد رصيد كافٍ لدى مزود الشحن حاليًا، تمت إعادة المبلغ إلى محفظتك'
          }, 200, req);
        }
        await audit({
          user_id: ud.user.id, request_id: requestId, event_type: 'provider_retry_pending',
          product_id: productId, quantity: qty, order_id: Number(row.id),
          provider_status: 'wait', reason_code: 'ambiguous_provider_transport_failure'
        });
        return json({
          ok: true,
          order_id: row.id,
          order_number: row.order_number,
          status: 'processing',
          provider_status: 'wait',
          charged_syp: row.charged_syp,
          refunded: false,
          retrying: true,
          message: 'تم استلام طلبك، وجارٍ التحقق من نتيجة مزود الشحن'
        }, 200, req);
      }
      const rawStatus = providerStatus(result);
      const providerLowBalance=providerBalanceError(result);
      const status = providerLowBalance ? 'reject' : rawStatus;
      const final = await finalize({
        id: Number(row.id)
      }, redactProviderResponse(result,paramsWithPlayer), baseStatus([
        'accept',
        'reject',
        'wait'
      ].includes(status) ? status : 'wait'));
      await audit({
        user_id: ud.user.id, request_id: requestId, event_type: 'provider_status',
        product_id: productId, quantity: qty, order_id: Number(row.id),
        provider_status: String(final?.provider_status || status), reason_code: 'initial_provider_response'
      });
      const {data: walletAfter}=await admin.from('wallets').select('balance_syp,balance_usd').eq('user_id',ud.user.id).maybeSingle();
      return json({
        ok: true,
        order_id: row.id,
        order_number: row.order_number,
        status: final?.status || status,
        provider_status: status,
        charged_syp: row.charged_syp,
        balance_after: walletAfter?Number(walletAfter.balance_syp):null,
        balance_currency: 'SYP',
        ...(providerLowBalance?{error:'لا يوجد رصيد كافٍ لدى مزود الشحن حاليًا، تواصل مع الدعم'}:{})
      });
    }
    if (action === 'check' || action === 'check_number') {
      const rowId = Number(body.id);
      const orderNumber = String(body.order_number || '').trim();
      if (!rowId && !orderNumber) return json({
        error: 'رقم الطلب غير صالح'
      }, 400);
      let query = admin.from('kmcard_orders').select('*').eq('user_id', ud.user.id);
      query = rowId ? query.eq('id', rowId) : query.eq('order_number', orderNumber);
      const { data: row, error: re } = await query.single();
      if (re || !row) return json({
        ok: false,
        not_found: true,
        order_number: orderNumber,
        status: 'pending'
      });
      if (!row.provider_order_id) return json({
        ok: true,
        order_number: row.order_number,
        status: row.status
      });
      const result = await provider(`/client/api/check?orders=${encodeURIComponent(JSON.stringify([
        row.provider_order_id
      ]))}`);
      const d = (result.data || [])[0] || result;
      const rawStatus = providerStatus(d);
      const status = providerBalanceError(d) ? 'reject' : rawStatus;
      const final = await finalize(row, result, baseStatus([
        'accept',
        'reject',
        'wait'
      ].includes(status) ? status : row.status));
      if (final?.status && final.status !== row.status) {
        await audit({
          user_id: ud.user.id, request_id: crypto.randomUUID(), event_type: 'provider_status',
          product_id: Number(row.product_id), quantity: Number(row.quantity), order_id: Number(row.id),
          provider_status: String(final.provider_status || status), reason_code: 'user_check_status_change'
        });
      }
      return json({
        ok: true,
        order_number: row.order_number,
        status: final?.status || status
      });
    }
    return json({
      error: 'إجراء غير معروف'
    }, 400);
  } catch (_e) {
    console.error('[kmcard-proxy] internal request error',_e instanceof Error?_e.name:'UnknownError');
    return json({
      ok: false,
      error: 'تعذر تنفيذ العملية حاليًا'
    }, 500, req);
  }
});
