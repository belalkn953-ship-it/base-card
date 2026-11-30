/* Isolated preview behavior: responsive shell + manifest reachability notice only. */
(function(){
 'use strict';
 const q=s=>document.querySelector(s), body=document.body;
 const notice=q('#offlineNotice'), drawer=q('#bcMobileDrawer'), scrim=q('#bcDrawerScrim');
 let probing=false;
 async function verifyManifest(){
  if(!notice||probing)return;
  probing=true;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4000);
  try{
   const manifest=new URL('./manifest.webmanifest',location.href);
   if(manifest.origin!==location.origin)throw new Error('cross-origin manifest blocked');
   const response=await fetch(manifest.href+'?preview-check='+Date.now(),{method:'GET',mode:'same-origin',credentials:'same-origin',cache:'no-store',signal:controller.signal});
   if(!response.ok)throw new Error('manifest fetch failed');
   notice.hidden=true;
  }catch(_){notice.hidden=false}
  finally{clearTimeout(timer);probing=false}
 }
 function registerWorker(){if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(function(){})}
 window.addEventListener('offline',verifyManifest);
 window.addEventListener('online',()=>{verifyManifest();registerWorker()});
 window.addEventListener('load',registerWorker);
 if(navigator.onLine)registerWorker();
 verifyManifest();
 const originalLogin=q('#googleLogin'),topbar=q('.mobile-topbar'),menu=q('#bcDrawerButton');
 if(topbar&&menu){
  let controls=q('#bcHeaderActions');
  if(!controls){controls=document.createElement('div');controls.id='bcHeaderActions';controls.className='bc-header-actions';topbar.appendChild(controls)}
  if(originalLogin){originalLogin.classList.remove('btn','btn-sm','google-btn');originalLogin.setAttribute('aria-label','تسجيل الدخول بحساب Google');originalLogin.setAttribute('title','تسجيل الدخول');originalLogin.innerHTML='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.4" stroke="currentColor" stroke-width="1.8"/><path d="M5.7 19c.7-3.1 2.9-4.8 6.3-4.8s5.6 1.7 6.3 4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';controls.appendChild(originalLogin)}
  controls.appendChild(menu);
 }
 const userMenu=q('#userMenu'),drawerRoot=q('#bcMobileDrawer');
 if(userMenu&&drawerRoot){const auth=drawerRoot.querySelector('.drawer-auth');if(auth)auth.prepend(userMenu)}
 const duplicateLogin=q('#bcDrawerLogin');if(duplicateLogin)duplicateLogin.remove();
 const homeGrid=q('.quick-sections-grid');
 if(homeGrid){homeGrid.querySelectorAll('.quick-section-card[href="#wallet"],.quick-section-card[href="#support"]').forEach(card=>card.remove());
  const gameCard=homeGrid.querySelector('.shop-card .quick-icon');
  if(gameCard){gameCard.classList.add('bc-category-art');gameCard.replaceChildren();const img=document.createElement('img');img.src='./icon-192.png?v=2';img.alt='رمز Base Card';img.loading='eager';gameCard.appendChild(img)}
 }
 const routes=['shop','chatapps','transfer','wallet','topup','order','track','support'];
 function openDrawer(){body.classList.add('drawer-open');drawer?.setAttribute('aria-hidden','false');q('#bcDrawerButton')?.setAttribute('aria-expanded','true')}
 function closeDrawer(){body.classList.remove('drawer-open');drawer?.setAttribute('aria-hidden','true');q('#bcDrawerButton')?.setAttribute('aria-expanded','false')}
 q('#bcDrawerButton')?.addEventListener('click',openDrawer);q('#bcDrawerClose')?.addEventListener('click',closeDrawer);scrim?.addEventListener('click',closeDrawer);
 q('#bcDrawerTheme')?.addEventListener('click',()=>q('#baseThemeToggle')?.click());
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
 function syncSections(){
  const route=(location.hash||'#home').slice(1);
  if(route==='home'||!location.hash){body.classList.remove('inside-section');document.querySelectorAll('main>[data-main-section]').forEach(x=>{x.classList.add('section-hidden');x.style.setProperty('display','none','important')});const home=q('#sectionHome');if(home){home.classList.remove('section-hidden');home.style.setProperty('display','block','important')}const back=q('#sectionBack');if(back){back.classList.add('hidden');back.style.setProperty('display','none','important')}return}
  if(!routes.includes(route))return;
  body.classList.add('inside-section');document.querySelectorAll('main>[data-main-section]').forEach(x=>{const visible=x.id===route;x.classList.toggle('section-hidden',!visible);x.style.setProperty('display',visible?'block':'none','important')});const home=q('#sectionHome');if(home){home.classList.add('section-hidden');home.style.setProperty('display','none','important')}const back=q('#sectionBack');if(back){back.classList.remove('hidden');back.style.setProperty('display','flex','important')}
 }
 function syncTabs(){const h=(location.hash||'#home').slice(1),key=h==='order'?'shop':h==='topup'?'wallet':h;document.querySelectorAll('.mobile-bottom-nav [data-route]').forEach(x=>{if(x.dataset.route===key)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})}
 function syncRoute(){syncSections();syncTabs()}
 document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(link&&link.getAttribute('href')!=='#login'&&link.getAttribute('href')!=='#'){closeDrawer();requestAnimationFrame(syncRoute)}if(e.target.closest('#bcMoreTab'))q('#bcDrawerButton')?.click()},true);
 document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))requestAnimationFrame(syncRoute)},false);
 window.addEventListener('hashchange',()=>{closeDrawer();syncRoute()});window.addEventListener('popstate',()=>{closeDrawer();syncRoute()});window.addEventListener('pageshow',syncRoute);document.addEventListener('DOMContentLoaded',syncRoute);syncRoute();
})();
