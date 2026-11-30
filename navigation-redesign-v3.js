/* Base Card visual shell: preserves the existing commerce/auth logic. */
(function(){
 'use strict';
 const q=s=>document.querySelector(s), body=document.body;
 const overlay=q('#bcLoadingOverlay'), drawer=q('#bcMobileDrawer'), scrim=q('#bcDrawerScrim');
 let hideTimer=0, safetyTimer=0;
 function showLoading(){if(!overlay)return;clearTimeout(hideTimer);clearTimeout(safetyTimer);overlay.classList.add('is-visible');overlay.setAttribute('aria-hidden','false');safetyTimer=setTimeout(hideLoading,1600)}
 function hideLoading(){clearTimeout(safetyTimer);if(!overlay)return;hideTimer=setTimeout(()=>{overlay.classList.remove('is-visible');overlay.setAttribute('aria-hidden','true')},220)}
 function openDrawer(){body.classList.add('drawer-open');drawer?.setAttribute('aria-hidden','false');q('#bcDrawerButton')?.setAttribute('aria-expanded','true');q('#bcDrawerClose')?.focus()}
 function closeDrawer(){body.classList.remove('drawer-open');drawer?.setAttribute('aria-hidden','true');q('#bcDrawerButton')?.setAttribute('aria-expanded','false')}
 q('#bcDrawerButton')?.addEventListener('click',openDrawer);q('#bcDrawerClose')?.addEventListener('click',closeDrawer);scrim?.addEventListener('click',closeDrawer);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();hideLoading()}});
 const routes=['shop','chatapps','transfer','wallet','topup','order','track','support'];
 function syncSections(){
  const route=(location.hash||'#home').slice(1);
  if(route==='home'||!location.hash){
   body.classList.remove('inside-section');
   document.querySelectorAll('main>[data-main-section]').forEach(x=>{x.classList.add('section-hidden');x.style.setProperty('display','none','important')});
   const home=q('#sectionHome');if(home){home.classList.remove('section-hidden');home.style.setProperty('display','block','important')}
   const back=q('#sectionBack');if(back){back.classList.add('hidden');back.style.setProperty('display','none','important')}
   return;
  }
  if(!routes.includes(route))return;
  body.classList.add('inside-section');
  document.querySelectorAll('main>[data-main-section]').forEach(x=>{const visible=x.id===route;x.classList.toggle('section-hidden',!visible);x.style.setProperty('display',visible?'block':'none','important')});
  const home=q('#sectionHome');if(home){home.classList.add('section-hidden');home.style.setProperty('display','none','important')}
  const back=q('#sectionBack');if(back){back.classList.remove('hidden');back.style.setProperty('display','flex','important')}
 }
 function syncTabs(){
  const h=(location.hash||'#home').slice(1),key=h==='order'?'shop':h==='topup'?'wallet':h;
  document.querySelectorAll('.mobile-bottom-nav [data-route]').forEach(x=>{if(x.dataset.route===key)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
  document.querySelectorAll('.site-header .nav a[href^="#"]').forEach(x=>{if(x.getAttribute('href')==='#'+key)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
 }
 function syncRoute(){syncSections();syncTabs()}
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(link&&link.getAttribute('href')!=='#login'&&link.getAttribute('href')!=='#'){showLoading();closeDrawer();hideLoading();requestAnimationFrame(syncRoute)}
  if(e.target.closest('#bcDrawerTheme'))q('#baseThemeToggle')?.click();
  if(e.target.closest('#bcDrawerLogin')){e.preventDefault();closeDrawer();q('#googleLogin')?.click()}
 },true);
 // The app uses pushState for game selection (which does not emit hashchange), so sync after its click handler.
 document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))requestAnimationFrame(syncRoute)},false);
 window.addEventListener('hashchange',()=>{closeDrawer();hideLoading();syncRoute()});
 window.addEventListener('popstate',()=>{closeDrawer();syncRoute()});
 window.addEventListener('pageshow',()=>{hideLoading();syncRoute()});
 document.addEventListener('DOMContentLoaded',syncRoute);syncRoute();
 function attachArtwork(){
  const gameGrid=q('#gamesGrid'),appGrid=q('#chatappsGrid'),gameImage=id=>window.KM_CARD_IMAGES?.games?.[String(id)];
  const games=[...(gameGrid?.querySelectorAll('[data-game]')||[])],find=/فري\s*فاير|free\s*fire/i;
  const card=q('.shop-card');
  if(card&&!card.querySelector('.home-art')){const tile=games.find(a=>find.test(a.textContent||'')),src=tile&&gameImage(tile.dataset.game);if(src){const img=document.createElement('img');img.className='home-art';img.src=src;img.alt='';img.setAttribute('aria-hidden','true');card.prepend(img);const hero=q('#bcHeroArt');if(hero&&!hero.getAttribute('src'))hero.src=src}}
  const appCard=q('.quick-section-card[href="#chatapps"]'),firstApp=appGrid?.querySelector('img');
  if(appCard&&firstApp&&!appCard.querySelector('.home-art')){const img=firstApp.cloneNode();img.className='home-art';img.alt='';img.setAttribute('aria-hidden','true');appCard.prepend(img)}
 }
 const gameRoot=q('#gamesGrid'),appRoot=q('#chatappsGrid');
 if(gameRoot&&window.MutationObserver)new MutationObserver(attachArtwork).observe(gameRoot,{childList:true,subtree:true});
 if(appRoot&&window.MutationObserver)new MutationObserver(attachArtwork).observe(appRoot,{childList:true,subtree:true});
 document.addEventListener('DOMContentLoaded',()=>{syncRoute();attachArtwork()});attachArtwork();
})();
