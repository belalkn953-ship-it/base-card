/* Presentation shell only: all routes lead to existing Base Card sections. */
(function(){
 'use strict';
 const q=s=>document.querySelector(s), body=document.body, overlay=q('#bcLoadingOverlay'), drawer=q('#bcMobileDrawer'), scrim=q('#bcDrawerScrim');
 let hideTimer=0, safetyTimer=0;
 function showLoading(){if(!overlay)return;clearTimeout(hideTimer);clearTimeout(safetyTimer);overlay.classList.add('is-visible');overlay.setAttribute('aria-hidden','false');safetyTimer=setTimeout(hideLoading,1600)}
 function hideLoading(){clearTimeout(safetyTimer);if(!overlay)return;hideTimer=setTimeout(()=>{overlay.classList.remove('is-visible');overlay.setAttribute('aria-hidden','true')},160)}
 function openDrawer(){body.classList.add('drawer-open');drawer?.setAttribute('aria-hidden','false');q('#bcDrawerButton')?.setAttribute('aria-expanded','true');q('#bcDrawerClose')?.focus()}
 function closeDrawer(){body.classList.remove('drawer-open');drawer?.setAttribute('aria-hidden','true');q('#bcDrawerButton')?.setAttribute('aria-expanded','false')}
 q('#bcDrawerButton')?.addEventListener('click',openDrawer);q('#bcDrawerClose')?.addEventListener('click',closeDrawer);scrim?.addEventListener('click',closeDrawer);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();hideLoading()}});
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(link&&link.getAttribute('href')!=='#login'&&link.getAttribute('href')!=='#'){showLoading();closeDrawer();hideLoading()}
  if(e.target.closest('#bcDrawerTheme'))q('#baseThemeToggle')?.click();
  if(e.target.closest('#bcDrawerLogin')){e.preventDefault();closeDrawer();q('#googleLogin')?.click();}
 },true);
 window.addEventListener('hashchange',()=>{closeDrawer();hideLoading();syncTabs()});window.addEventListener('popstate',()=>{closeDrawer();syncTabs()});window.addEventListener('pageshow',hideLoading);
 function syncTabs(){const h=(location.hash||'#home').slice(1),key=h==='order'?'shop':h==='topup'?'wallet':h;document.querySelectorAll('.mobile-bottom-nav [data-route]').forEach(x=>{if(x.dataset.route===key)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});document.querySelectorAll('.site-header .nav a[href^="#"]').forEach(x=>{if(x.getAttribute('href')==='#'+key)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})}
 function attachArtwork(){
  const gameGrid=q('#gamesGrid'), appGrid=q('#chatappsGrid');
  const gameImage=id=>window.KM_CARD_IMAGES?.games?.[String(id)];
  const games=[...(gameGrid?.querySelectorAll('[data-game]')||[])];
  const find=/فري\s*فاير|free\s*fire/i;
  for(const [sel,re] of [['.shop-card',find]]){
   const card=q(sel);if(!card||card.querySelector('.home-art'))continue;
   const tile=games.find(a=>re.test(a.textContent||''));const src=tile&&gameImage(tile.dataset.game);if(src){const img=document.createElement('img');img.className='home-art';img.src=src;img.alt='';img.setAttribute('aria-hidden','true');card.prepend(img);const hero=q('#bcHeroArt');if(hero&&!hero.getAttribute('src'))hero.src=src}
  }
  const appCard=q('.quick-section-card[href="#chatapps"]'),firstApp=appGrid?.querySelector('img');
  if(appCard&&firstApp&&!appCard.querySelector('.home-art')){const img=firstApp.cloneNode();img.className='home-art';img.alt='';img.setAttribute('aria-hidden','true');appCard.prepend(img)}
 }
 const root=q('#gamesGrid');if(root&&window.MutationObserver)new MutationObserver(attachArtwork).observe(root,{childList:true,subtree:true});const appRoot=q('#chatappsGrid');if(appRoot&&window.MutationObserver)new MutationObserver(attachArtwork).observe(appRoot,{childList:true,subtree:true});
 document.addEventListener('DOMContentLoaded',()=>{syncTabs();attachArtwork()});syncTabs();attachArtwork();
})();
