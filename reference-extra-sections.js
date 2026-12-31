/* Bind the dashboard category rows to only products returned by the existing catalog loader. */
(function(){
'use strict';
function setup(){
 const grid=document.querySelector('.quick-sections-grid');if(!grid)return;
 const names=window.sectionNames||{},targets=window.sectionTargets||{};
 names['digital-banks']='البنوك الرقمية';targets['digital-banks']='digital-banks';names.agents='وكلاؤنا';targets.agents='agents';
 const bank=Array.from(grid.querySelectorAll('a')).find(a=>a.textContent.includes('البنوك الرقمية'));
 if(bank){bank.href='#digital-banks';bank.dataset.mainSectionJump='digital-banks'}
 const placeholder=document.querySelector('[data-main-section="digital-banks"] .bc-empty-section');if(placeholder){const obs=new MutationObserver(()=>{const provider=window.__kmProducts||[];if(provider.some(p=>Number(p.parent_id)===10&&p.available!==false&&Number(p.sale_unit_price_syp||p.sale_price_syp||p.sale_prices_syp?.['1'])>0)){placeholder.textContent='تظهر المنتجات المتاحة بعد اكتمال تحميل أسعارها المعتمدة.'}});obs.observe(document.body,{childList:true,subtree:true})}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
