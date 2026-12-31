/* Additional KM Card categories, shown only when catalogue, active price and safe fields are present. */
(function(){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sensitive=/(password|passcode|secret|(?:access|refresh)\s*token|secondary\s*auth|verification|authentication|login|sms|\botp\b|\b2fa\b|كلمة\s*المرور|رمز\s*(?:الدخول|سري|التحقق|المصادقة))/i;
const categories=[
 {id:10,name:'البنوك الرقمية'},
 {id:17,name:'MeYo Live'},
 {id:109,name:'كلاش أوف كلانس'},
 {id:246,name:'خدمات صناع المشاهير'},
 {id:251,name:'خدمات سحب الأرباح'}
];
function safeRows(){return (window.__kmProducts||[]).filter(p=>p&&p.available!==false&&Number(p.id)>0&&!sensitive.test(JSON.stringify(p.params||[])))}
function render(){if(document.getElementById('bcKMCatalogExtra'))return;const all=safeRows();if(!all.length)return;const wrap=document.createElement('div');wrap.id='bcKMCatalogExtra';let any=false;
 for(const cat of categories){const products=all.filter(p=>Number(p.parent_id)===cat.id);if(!products.length)continue;any=true;const sec=document.createElement('section');sec.className='section bc-km-extra-section';sec.id='bc-km-category-'+cat.id;sec.dataset.mainSection=sec.id;sec.innerHTML='<div class="container"><div class="section-title"><div><label>خدمات مزوّد</label><h2></h2></div><p>المنتجات المتاحة التي لا تطلب كلمة مرور أو رمز تحقق.</p></div><div class="games-grid"></div></div>';sec.querySelector('h2').textContent=cat.name;const grid=sec.querySelector('.games-grid');
  for(const p of products){const card=document.createElement('article');card.className='game-card bc-extra-product';const id=Number(p.id),name=String(p.name||cat.name),price=Number(p.sale_price_syp||p.sale_unit_price_syp||p.sale_prices_syp?.['1']);const available=Number.isFinite(price)&&price>0;const param=(Array.isArray(p.params)?p.params:[]).filter(Boolean).join('، ');card.innerHTML='<span class="badge"></span><h3></h3><p class="bc-extra-param"></p><p class="bc-extra-price"></p>';card.querySelector('.badge').textContent=available?'متوفر بسعر معتمد':'السعر غير مضبوط';card.querySelector('h3').textContent=name;card.querySelector('.bc-extra-param').textContent=param||'معرّف المنتج مطلوب';card.querySelector('.bc-extra-price').textContent=available?price.toLocaleString('ar-SY',{maximumFractionDigits:2})+' ل.س':'تواصل مع الدعم لتسعيره';grid.append(card)}wrap.append(sec)}
 if(any)document.querySelector('main')?.append(wrap)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(render,1800),{once:true});else setTimeout(render,1800);
})();
