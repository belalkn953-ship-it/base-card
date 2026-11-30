/* Temporary visual-only Base Card review. Existing order form and submit handler remain authoritative. */
(function(){
 'use strict';
 const q=s=>document.querySelector(s), body=document.body;
 const packages=q('#packagesGrid'), form=q('#orderForm'), game=q('#gameId');
 if(!packages||!form||!game)return;
 let back=q('#bcPackageBack');
 if(!back){back=document.createElement('button');back.id='bcPackageBack';back.type='button';back.textContent='← العودة إلى باقات فري فاير';packages.insertAdjacentElement('afterend',back)}
 const picker=packages.closest('.package-picker'), fields=form.querySelector('.field-grid');
 if(fields){[...fields.children].filter(x=>!x.classList.contains('package-picker')).forEach(x=>x.classList.add('bc-order-field'))}
 const isFreeFire=()=>{const o=game.options[game.selectedIndex];return /free\s*fire|فري\s*فاير/i.test(String(o?.textContent||''))};
 function localGameArt(){
  const id=String(game.value||''), assets=window.KM_CARD_IMAGES?.games||{};
  const image=assets[id];
  if(image&&/^(\.\/)?assets\//.test(image))return image;
  const card=[...document.querySelectorAll('#gamesGrid [data-game]')].find(x=>String(x.dataset.game)===id);
  const src=card?.querySelector('img')?.getAttribute('src')||'';
  if(src&&/^(\.\/)?assets\//.test(src))return src;
  return './icon-192.png';
 }
 function decorate(){
  packages.querySelectorAll('.package-card').forEach(card=>{
   if(!card.querySelector('.bc-product-image')){
    const image=document.createElement('img');image.className='bc-product-image';image.alt='';image.setAttribute('aria-hidden','true');image.loading='lazy';image.src=localGameArt();
    if(image.src.endsWith('/icon-192.png'))image.classList.add('brand-art');
    const icon=card.querySelector('.package-icon');
    if(icon)icon.insertAdjacentElement('afterend',image);else card.prepend(image);
   }
  });
 }
 function sync(){
  const active=isFreeFire()&&(location.hash==='#order'||location.hash==='#shop'||location.hash==='#');
  body.classList.toggle('bc-freefire-gallery',active);
  const freeFire=isFreeFire(),customerName=q('#customerNameField'),customerInput=customerName?.querySelector('input');
  if(customerName){customerName.hidden=freeFire;customerName.style.display=freeFire?'none':'';customerName.setAttribute('aria-hidden',freeFire?'true':'false')}
  if(customerInput)customerInput.required=!freeFire;
  const selected=active&&!!packages.querySelector('.package-card.selected');
  body.classList.toggle('bc-package-selected',selected);
  if(picker)picker.setAttribute('aria-label',selected?'الباقة المحددة':'اختر باقة فري فاير');
  decorate();
 }
 back.addEventListener('click',()=>{
  const hidden=q('#packageId');if(hidden)hidden.value='';
  packages.querySelectorAll('.package-card').forEach(x=>x.classList.remove('selected'));
  sync();
 });
 document.addEventListener('click',e=>{if(e.target.closest('#packagesGrid .package-card'))setTimeout(sync,0)},true);
 game.addEventListener('change',()=>setTimeout(sync,0));
 window.addEventListener('hashchange',sync);
 if(window.MutationObserver)new MutationObserver(()=>{decorate();sync()}).observe(packages,{childList:true,subtree:true});
 sync();
})();
