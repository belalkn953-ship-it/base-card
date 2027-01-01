/* KM Card live catalogue and order UI. All fulfillment goes through the authenticated Edge Function. */
(function(){'use strict';
const PROXY='kmcard-proxy';
const kmEsc=v=>String(v??'').replace(/KM\s*Card|كيم\s*كارد/ig,'خدمة الشحن').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const km$=s=>document.querySelector(s);
const text=p=>[p?.name,p?.category_name,p?.parent_name,p?.category?.name,p?.parent?.name].filter(Boolean).join(' ');
const isServer2Product=p=>/(?:server\s*[_-]?\s*2|سيرفر\s*2)/i.test(text(p));
const PROVIDER={4:'Syriatel',11:'MTN'};
// Fixed denominations supplied by KM Card for product 11 (MTN) and 4 (Syriatel).
// Keep these fixed: do not derive denominations or prices from USD conversion.
const TRANSFER_QTY={11:['10','12','15','20','25','30','35','40','50','60','70','85','90','100','110','150','170','190','200','230','260','280','300','320','340','360','400','420','440','460','480','500','550','600','650','700','750','1000','1500','2000','2500','3000','3500','3600','4500','4800','5000','5500','6000','7200'],4:['1.92','2.88','3.84','4.8','5.76','9.61','20.19','23.07','24.03','25.96','30.76','40.38','45.19','48.07','52.88','62.5','68.26','72.11','77.88','81.73','86.53','96.15','100.96','105.76','115.38','130.76','144.23','160.57','163.46','173.07','183.65','192.3','211.53','240.38','288.46','317.3','370.19','432.69','480.76','576.92','721.15','769.23','951.92']};
const TRANSFER_MARGIN_SYP=10;
const isTransfer=p=>Object.prototype.hasOwnProperty.call(PROVIDER,Number(p?.id));
const isChat=p=>!isTransfer(p)&&([6,17,109,246,251].includes(Number(p?.parent_id))||/(chat|whatsapp|telegram|messenger|live|hiyoo|migo|fancy|tango|yalla|party|discord|imo|viber|دردشة|شات|تطبيقات الدردشة)/i.test(text(p)));
const state={products:[],groups:{chat:[]},selectedProvider:null};
function ensureSections(){
 const back=km$('#sectionBack'); if(!back)return;
 if(!km$('#chatapps'))back.insertAdjacentHTML('afterend','<section id="chatapps" class="section" data-main-section="chatapps"><div class="container"><div class="section-title"><div><label>خدمات الألعاب والتطبيقات</label><h2>تطبيقات الدردشة</h2></div><p>اختر التطبيق لعرض الباقات.</p></div><div id="chatappsGrid" class="games-grid"><div class="panel km-status">جارٍ تحميل تطبيقات الدردشة...</div></div></div></section>');
 if(!km$('#transfer'))back.insertAdjacentHTML('afterend','<section id="transfer" class="section" data-main-section="transfer"><div class="container"><div class="section-title"><div><label>خدمات الألعاب والتطبيقات</label><h2>تحويل الرصيد</h2></div><p>اختر سيريتل أو MTN لعرض باقاتهما المباشرة.</p></div><div id="transferGrid" class="games-grid"></div><div id="transferFormPanel" class="panel hidden" style="margin-top:16px"></div></div></section>');
 if(typeof sectionNames!=='undefined'){sectionNames.chatapps='تطبيقات الدردشة';sectionNames.transfer='تحويل الرصيد';sectionTargets.chatapps='chatapps';sectionTargets.transfer='transfer';}
}
function group(list){const m=new Map();list.forEach(p=>{const n=String(p.category_name||p.parent_name||p.category?.name||p.parent?.name||p.name||'خدمات الشحن').trim();if(!m.has(n))m.set(n,[]);m.get(n).push(p)});return [...m].map(([name,products])=>({name,products}));}
function overrides(){let raw=window.__baseSettings?.km_sale_prices,map={};try{map=typeof raw==='string'?JSON.parse(raw||'{}'):(raw||{})}catch(_){}return map}
function comparablePrice(p,q){if(Number(p?.parent_id)===6&&Number(p?.sale_unit_price_syp)>0&&q!=null)return Math.ceil(Number(p.sale_unit_price_syp)*Number(q));const qty=q==null?'1':String(Number(q)),dynamic=p?.sale_prices_syp?.[qty];const d=Number(dynamic);if(Number.isFinite(d)&&d>0)return d;const map=overrides();for(const k of [`${p.id}:${qty}`,`${p.id}_${qty}`,`${p.id}-${qty}`,...(qty==='1'?[String(p.id)]:[])]){const n=Number(map[k]);if(Number.isFinite(n)&&n>0)return n}const n=Number(p?.sale_price_syp);return Number.isFinite(n)&&n>0?n:null}
function qtyValues(p){return TRANSFER_QTY[Number(p?.id)]||[];}
function priceText(p,q){const n=comparablePrice(p,q);return n==null?'السعر يحدده المشرف من لوحة الإدارة':`${n.toLocaleString('ar-SY')} ل.س جديدة`}
function packageCard(p,q){const sale=comparablePrice(p,q),usd=Number.isFinite(sale)?window.baseCardUsdEquivalentFromSyp?.(sale):null,usdLine=Number.isFinite(sale)?`<span class="package-usd" data-syp-price="${sale}">${usd?`≈ ${kmEsc(usd)}`:'جارٍ تحميل سعر الصرف…'}</span>`:'';return `<button type="button" class="package-card km-package" ${sale==null?'disabled aria-disabled="true"':''} data-km-id="${Number(p.id)}" data-qty="${kmEsc(q??'')}" data-provider="${kmEsc(PROVIDER[Number(p.id)]||'')}" data-sale-price="${Number.isFinite(sale)?sale:''}"><span class="package-icon">📱</span><span class="package-name">${kmEsc(q??(p.name||'باقة'))}</span><span class="package-price">${priceText(p,q)}</span>${usdLine}<span class="package-check">✓</span></button>`}
function providerCard(provider){return `<button type="button" class="game-card km-provider" data-provider="${provider}" aria-label="عرض باقات ${provider}"><span class="badge">متوفر الآن</span><h3>📱 ${provider==='MTN'?'MTN':'سيريتل'}</h3><p>باقات التحويل المباشر لـ ${provider==='MTN'?'MTN':'سيريتل'} فقط</p><span class="btn">عرض الباقات ←</span></button>`}
function draw(){const tg=km$('#transferGrid');if(tg){const ok4=state.products.some(x=>Number(x.id)===4),ok11=state.products.some(x=>Number(x.id)===11),catalogMissing=state.products.length===0;tg.innerHTML=(ok4||catalogMissing?providerCard('Syriatel'):'')+(ok11||catalogMissing?providerCard('MTN'):'')||'<div class="panel km-status error">لا توجد منتجات تحويل مدعومة حاليًا.</div>'}}
function kmResultState(value){const states=[value?.provider_status,value?.status].map(x=>String(x||'').toLowerCase()),mapped=states.map(x=>['reject','rejected','refunded'].includes(x)?'rejected':['accept','accepted','completed'].includes(x)?'completed':['wait','pending'].includes(x)?'pending':x==='processing'?'processing':'').filter(Boolean),terminal=[...new Set(mapped.filter(x=>x==='rejected'||x==='completed'))];if(terminal.length>1||terminal.length&&mapped.some(x=>x==='pending'||x==='processing'))return'processing';if(terminal.length)return terminal[0];if(mapped.includes('pending'))return'pending';return'processing'}
function kmStateText(state){return state==='completed'?'مكتمل':state==='rejected'?'مرفوض وتم إرجاع الرصيد':state==='pending'?'قيد الانتظار':'قيد المعالجة'}
function kmStateTone(state){return state==='completed'?'success':state==='rejected'?'error':'pending'}
async function submitKmOrder(p,qty,params,note,button,toastDuration=5000){
 if(button?.dataset.bcPurchaseBusy==='1')return;
 if(button){button.dataset.bcPurchaseBusy='1';button.disabled=true}
 try{
  if(!p||!p.id)throw Error('الباقة غير متاحة حاليًا.');
  note.textContent='';
  const auth=await sb.auth.getUser(); if(auth.error||!auth.data?.user)throw Error('سجّل الدخول عبر Google أولًا قبل الشراء');
  const idempotency_key=button.dataset.orderUuid||(button.dataset.orderUuid=(globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`));
  const transferQuote=isTransfer(p)?comparablePrice(p,qty):null;const chatQuote=Number(p?.parent_id)===6?Math.ceil(Number(p.sale_unit_price_syp)*Number(qty)):null;if(Number(p?.parent_id)===6&&(!Number.isFinite(chatQuote)||chatQuote<=0))throw Error('سعر هذا المنتج غير مضبوط؛ تواصل مع الدعم');
  if(isTransfer(p)&&(!Number.isFinite(transferQuote)||transferQuote<=0))throw Error('سعر هذه الباقة غير مضبوط حاليًا؛ تواصل مع الدعم');
  const r=await sb.functions.invoke(PROXY,{body:{action:'order',product:{id:Number(p.id),name:p.name,category_name:p.category_name,params:p.params||[]},qty:Number(qty),params,idempotency_key,...((isTransfer(p)||Number(p?.parent_id)===6)?{quoted_sale_price_syp:String(isTransfer(p)?transferQuote:chatQuote)}:{})}});
  if(r.data)window.applyWalletSnapshot?.(r.data);if(r.error){window.refreshBaseCardWallet?.(true);throw Error(r.error.message||'تعذر إنشاء الطلب')}if(r.data?.error){window.refreshBaseCardWallet?.(true);throw Error(r.data.error);}
  let state=kmResultState(r.data);const id=r.data?.order_id,orderRef=r.data?.order_number||(toastDuration>2000?(r.data?.order_id||id||'—'):'—');
  const recent=JSON.parse(localStorage.getItem('basecard_recent_km_orders')||'[]');recent.unshift({order_number:r.data?.order_number||'',source:'kmcard',status:state,provider_status:r.data?.provider_status||r.data?.status||state,title:kmEsc(p.category_name||'شحن الألعاب'),package_name:p.name,amount:Number(r.data?.charged_syp||0),currency:'SYP',created_at:new Date().toISOString()});localStorage.setItem('basecard_recent_km_orders',JSON.stringify(recent.filter(x=>x.order_number).slice(0,20)));window.applyWalletSnapshot?.(r.data);
  window.baseCardOrderNotice?.(state,toastDuration);note.textContent='';
  if(state==='completed'||state==='rejected')delete button.dataset.orderUuid;
  void Promise.allSettled([window.refreshBaseCardWallet?.(),window.refreshBaseCardTrack?.()]);
  // Poll only this user's order; check is authenticated and refund is server-side/idempotent.
  if(id&&state!=='completed'&&state!=='rejected') for(let i=0;i<8;i++){
    await new Promise(res=>setTimeout(res,3000));
    let c;try{c=await sb.functions.invoke(PROXY,{body:{action:'check',id}})}catch(_){break}if(c.error||c.data?.error)break;
    try{const previousState=state;state=kmResultState(c.data);if(state!==previousState&&(state==='completed'||state==='rejected'))window.baseCardOrderNotice?.(state,toastDuration);
    if(state==='rejected'){delete button.dataset.orderUuid;void window.refreshBaseCardWallet?.(true)}if(state==='completed'||state==='rejected')break}catch(_){break}
  }
 }catch(e){window.refreshBaseCardWallet?.(true);const msg=typeof friendlyOrderError==='function'?friendlyOrderError(e):(e.message||'تعذر تنفيذ الطلب.');note.textContent='';if(typeof flashMessage==='function')flashMessage(msg,'error',toastDuration)} finally{await window.waitForBaseCardMessagePaint?.();if(button){delete button.dataset.bcPurchaseBusy;button.disabled=false}}
}
let transferCatalogRefresh=null;
async function refreshTransferCatalog(){
 if(transferCatalogRefresh)return transferCatalogRefresh;
 const task=(async()=>{
  const r=await sb.functions.invoke(PROXY,{body:{action:'products'}});
  if(r.error||r.data?.error)throw new Error('تعذر تحديث أسعار التحويل الآن');
  const fresh=parse(r.data),byId=new Map(fresh.filter(p=>isTransfer(p)).map(p=>[Number(p.id),p]));
  state.products=state.products.map(p=>byId.get(Number(p.id))||p);
  for(const [id,p] of byId)if(!state.products.some(x=>Number(x.id)===id))state.products.push(p);
  window.__kmProducts=state.products;draw();
  const grid=km$('#transferPackages');
  if(grid&&state.selectedProvider){
   const id=state.selectedProvider==='MTN'?11:4,p=state.products.find(x=>Number(x.id)===id);
   if(p){const selected=grid.querySelector('.km-package.selected')?.dataset.qty;grid.innerHTML=qtyValues(p).map(q=>packageCard(p,q)).join('');if(selected){const match=[...grid.querySelectorAll('.km-package')].find(x=>x.dataset.qty===selected);match?.classList.add('selected')}}
  }
 })();
 transferCatalogRefresh=task;
 try{return await task}finally{if(transferCatalogRefresh===task)transferCatalogRefresh=null}
}
function showTransfer(provider){
 provider=provider==='MTN'?'MTN':'Syriatel'; state.selectedProvider=provider;
 const id=provider==='MTN'?11:4;
 const panel=km$('#transferFormPanel'); if(!panel)return;
 const p=state.products.find(x=>Number(x.id)===id)||{id,name:provider,category_name:provider,params:['رقم الهاتف']};
 panel.classList.remove('hidden','section-hidden');panel.style.display='block';
 const cards=qtyValues(p).map(q=>packageCard(p,q)).join('');
 panel.innerHTML=`<h3>شراء رصيد ${kmEsc(provider)}</h3><form id="transferPurchaseForm" novalidate><label class="full">رقم الهاتف السوري *<input id="transferTarget" name="phone" inputmode="tel" required placeholder="09xxxxxxxx أو +9639xxxxxxxx"><small class="muted">مطلوب لإتمام الشراء.</small></label><p class="muted">اختر الكمية التي تريد شراءها من القائمة التالية.</p><div id="transferPackages" class="packages-grid">${cards}</div><button class="btn" type="submit">شراء وشحن الآن</button><p class="muted duplicate-order-warning" style="margin-top:12px;text-align:center;color:#f59e0b;font-weight:700">لا تضغط على زر الشراء مرتين حتى لا يتم خصم رصيد إضافي من محفظتك.</p><p id="transferFormNote" class="muted" role="status"></p></form>`;
 const form=km$('#transferPurchaseForm');form.addEventListener('input',()=>delete form.querySelector('button[type=submit]')?.dataset.orderUuid);form.addEventListener('change',()=>delete form.querySelector('button[type=submit]')?.dataset.orderUuid);form.addEventListener('submit',async e=>{e.preventDefault();if(form.dataset.submitting==='1')return;form.dataset.submitting='1';const button=e.target.querySelector('button[type=submit]');button.disabled=true;const phone=km$('#transferTarget').value.trim(),note=km$('#transferFormNote'),sel=form.querySelector('.km-package.selected');try{if(!/^(?:0?9|\+?963|00963)9?\d{8}$/.test(phone.replace(/[\s-]/g,''))){note.textContent='أدخل رقمًا سوريًا صحيحًا مثل 09xxxxxxxx.';window.flashMessage?.(note.textContent,'error',5000);return}if(!sel){note.textContent='اختر كمية أولًا.';window.flashMessage?.(note.textContent,'error',5000);return}const current=state.products.find(x=>Number(x.id)===id)||p,key=String(current.params?.[0]||'رقم الهاتف');await submitKmOrder(current,sel.dataset.qty,{[key]:phone},note,button)}finally{await window.waitForBaseCardMessagePaint?.();delete form.dataset.submitting;button.disabled=false}});
 panel.scrollIntoView({behavior:'smooth',block:'start'});
 // Render the cached packages immediately, then refresh supplier prices without blocking the customer.
 refreshTransferCatalog().catch(()=>{});
}
window.__openBaseCardTransfer=showTransfer;
function showChat(g){
 const section=km$('#chatapps'),panel=km$('#kmProviderPanel')||(()=>{const x=document.createElement('div');x.id='kmProviderPanel';x.className='panel';section?.querySelector('.container')?.appendChild(x);return x})(); if(!panel)return;
 panel.innerHTML=`<h3>🛍️ ${kmEsc(g.name)}</h3><p class="muted">اختر المنتج وأدخل المعلومات المطلوبة.</p><div id="chatPackages" class="packages-grid">${g.products.map(p=>packageCard(p)).join('')}</div><form id="chatPurchaseForm"><label class="full">معرّف المستخدم المطلوب من الخدمة *<input id="chatTarget" required maxlength="160"></label><label class="full">الكمية *<input id="chatQty" type="number" min="1" step="any" required></label><button class="btn" type="submit">شراء وشحن الآن</button><p class="muted duplicate-order-warning">لا تضغط على زر الشراء مرتين حتى لا يتم خصم رصيد إضافي من محفظتك.</p><p id="chatFormNote" class="muted" role="status"></p></form>`;
 const form=km$('#chatPurchaseForm');form.addEventListener('submit',async e=>{e.preventDefault();if(form.dataset.submitting==='1')return;form.dataset.submitting='1';const button=e.target.querySelector('button[type=submit]');button.disabled=true;const sel=form.querySelector('.km-package.selected'),note=km$('#chatFormNote');try{if(!sel){note.textContent='اختر الباقة أولًا.';window.flashMessage?.(note.textContent,'error',5000);return}const p=g.products.find(x=>Number(x.id)===Number(sel.dataset.kmId));if(Number(p?.parent_id)!==6){note.textContent='هذا المنتج يحتاج إعداد سعر وطريقة طلب خاصة قبل البيع.';window.flashMessage?.(note.textContent,'error',5000);return}const key=String(p?.params?.[0]||'User ID');await submitKmOrder(p,Number(km$('#chatQty').value),{[key]:km$('#chatTarget').value.trim()},note,button,5000)}finally{await window.waitForBaseCardMessagePaint?.();delete form.dataset.submitting;button.disabled=false}});
 if(typeof openMainSection==='function')openMainSection('chatapps',true);panel.scrollIntoView({behavior:'smooth',block:'start'});
}
function parse(raw){const seen=new Set();function walk(v,d=0){if(d>8||v==null)return[];if(Array.isArray(v))return v.filter(x=>x&&typeof x==='object');if(typeof v!=='object'||seen.has(v))return[];seen.add(v);for(const k of ['products','items','results','data','result','payload'])if(v[k]!=null){const a=walk(v[k],d+1);if(a.length)return a}return[]}return walk(raw)}
async function load(){try{if(typeof sb==='undefined'||!sb.functions?.invoke)throw Error('تعذر تهيئة خدمة المزود');let list;if(window.getBaseCardProducts)list=await window.getBaseCardProducts();else{const r=await sb.functions.invoke(PROXY,{body:{action:'products'}});if(r.error)throw Error(r.error.message||'تعذر الاتصال بمزود الخدمة');list=parse(r.data)}list=list.filter(p=>p&&p.available!==false&&p.id!=null&&!isServer2Product(p));if(!list.length)throw Error('لم تصل المنتجات المتاحة حاليًا');state.products=list;state.groups.chat=group(list.filter(p=>Number(p?.parent_id)===6&&isChat(p)));draw();window.__kmProducts=list}catch(e){draw();const msg=kmEsc(e.message||'حدث خطأ من مزود الخدمة.');const tg=km$('#transferGrid');if(tg){draw();const status=document.createElement('div');status.className='panel km-status error';status.setAttribute('role','status');status.textContent='تعذر تحديث كتالوج المزود الآن؛ باقات التحويل المعتمدة متاحة أدناه.';tg.prepend(status)};}}
ensureSections();
// Wait for the live catalogue before rendering provider cards.
draw();
document.addEventListener('click',e=>{const pr=e.target.closest?.('.km-provider');if(pr){e.preventDefault();e.stopImmediatePropagation();showTransfer(pr.dataset.provider);return}const g=e.target.closest?.('.km-group');if(g){e.preventDefault();const x=state.groups.chat.find(v=>v.name===g.dataset.kmGroup);if(x)showChat(x);return}const p=e.target.closest?.('.km-package');if(p){const f=p.closest('#transferPurchaseForm');if(f)delete f.querySelector('button[type=submit]')?.dataset.orderUuid;document.querySelectorAll('.km-package').forEach(x=>x.classList.toggle('selected',x===p))}},true);
load();
})();