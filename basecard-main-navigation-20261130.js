/* Responsive navigation layer for the ORIGINAL Base Card page. No checkout or catalog logic is changed. */
(function(){
 'use strict';
 var d=document,b=d.body,q=function(s,r){return(r||d).querySelector(s)},qa=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
 var css=d.createElement('style');css.id='bcOriginalNavCss';css.textContent=`
 .bc-mobile-topbar,.bc-mobile-drawer,.bc-mobile-scrim,.bc-mobile-bottom{display:none}
 .bc-mobile-topbar{direction:ltr;align-items:center;justify-content:space-between;gap:12px;min-height:62px;padding:8px 15px;background:rgba(8,16,28,.97);border-bottom:1px solid #ffffff18;color:#f3f7fc;z-index:1200}
 .bc-mobile-brand{display:flex;align-items:center;gap:9px;color:inherit;text-decoration:none;font:800 15px Tahoma,Arial,sans-serif}
 .bc-mobile-brand img{width:35px;height:35px;object-fit:cover;border-radius:10px}
 .bc-mobile-actions{display:flex;align-items:center;gap:9px;margin-left:auto;direction:ltr}
 .bc-mobile-account,.bc-mobile-menu{width:40px;height:40px;display:grid;place-items:center;border:1px solid #ffffff27;border-radius:50%;background:#ffffff0c;color:inherit;cursor:pointer}
 .bc-mobile-account svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 .bc-mobile-account.is-signed{background:#326b9e;color:white}
 .bc-mobile-menu{border-radius:12px;font-size:21px;line-height:1}
 .bc-mobile-drawer{position:fixed;z-index:1211;top:0;right:0;bottom:0;width:min(340px,88vw);padding:17px 15px calc(18px + env(safe-area-inset-bottom));overflow:auto;flex-direction:column;background:#101827;color:#f2f6fb;border-left:1px solid #ffffff20;box-shadow:-18px 0 50px #0005;transform:translateX(105%);visibility:hidden;transition:transform .22s ease,visibility .22s ease}
 .bc-mobile-drawer-head{display:flex;align-items:center;justify-content:space-between;padding:2px 0 14px;border-bottom:1px solid #ffffff1b;font-weight:800}
 .bc-mobile-drawer-close{width:37px;height:37px;border:1px solid #ffffff24;border-radius:11px;background:#ffffff0b;color:inherit;font-size:22px;cursor:pointer}
 .bc-mobile-drawer-links{display:grid;gap:5px;margin:13px 0}
 .bc-mobile-drawer-links a,.bc-mobile-theme{display:flex;align-items:center;min-height:45px;padding:10px 11px;border:1px solid transparent;border-radius:12px;background:transparent;color:inherit;font:700 13px Tahoma,Arial,sans-serif;text-align:right;text-decoration:none;cursor:pointer}
 .bc-mobile-drawer-links a:hover,.bc-mobile-theme:hover{background:#ffffff0b;border-color:#ffffff18}
 .bc-mobile-drawer-rule{height:1px;margin:5px 0 10px;background:#ffffff1b}
 .bc-mobile-scrim{position:fixed;z-index:1210;inset:0;background:#020812ad;opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s}
 body.bc-mobile-open .bc-mobile-drawer{display:flex;transform:translateX(0);visibility:visible}
 body.bc-mobile-open .bc-mobile-scrim{display:block;opacity:1;visibility:visible}
 body.bc-mobile-open{overflow:hidden}
 .bc-mobile-bottom{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:7px 12px calc(7px + env(safe-area-inset-bottom));min-height:calc(62px + env(safe-area-inset-bottom));border-top:1px solid #ffffff19;background:rgba(8,12,22,.97);backdrop-filter:blur(15px);box-shadow:0 -9px 28px #0003;z-index:1200}
 .bc-mobile-bottom a{display:flex;align-items:center;justify-content:center;gap:8px;padding:7px 10px;border-radius:12px;color:#c7d2e1;text-decoration:none;font:700 12px Tahoma,Arial,sans-serif}
 .bc-mobile-bottom a[aria-current=page]{background:#4381b22b;color:#fff}
 .bc-mobile-bottom svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 .bc-home-compact{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px!important;max-width:920px;margin-inline:auto}
 .bc-home-compact .quick-section-card{display:grid!important;grid-template-columns:40px minmax(0,1fr);grid-template-rows:auto auto;align-items:center;gap:2px 10px!important;min-height:82px!important;height:auto!important;padding:12px 14px!important;border-radius:14px!important;text-align:right;overflow:hidden}
 .bc-home-compact .quick-section-card .quick-icon{grid-row:1/3;width:38px!important;height:38px!important;min-height:38px!important;border-radius:11px!important;font-size:20px!important}
 .bc-home-compact .quick-section-card strong{font-size:13px!important;line-height:1.4}
 .bc-home-compact .quick-section-card small{display:none!important}
 .bc-home-compact .quick-section-card>b{grid-column:2;grid-row:2;margin:0!important;font-size:10px!important}
 .bc-home-compact .quick-section-card.bc-home-hidden{display:none!important}
 .bc-home-compact .quick-section-card .bc-game-icons{display:flex;align-items:center;justify-content:center;gap:2px;overflow:hidden}
 .bc-home-compact .quick-section-card .bc-game-icons img{width:48%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:50%}
 body[data-theme=light] .bc-mobile-topbar,body[data-theme=light] .bc-mobile-bottom{background:rgba(248,251,255,.97);color:#26374b;border-color:#29445f20}
 body[data-theme=light] .bc-mobile-drawer{background:#fff;color:#26374b;border-color:#29445f20}
 body[data-theme=light] .bc-mobile-menu,body[data-theme=light] .bc-mobile-drawer-close{background:#f1f5f9;color:#26374b}
 body[data-theme=light] .bc-mobile-bottom a{color:#52677d}body[data-theme=light] .bc-mobile-bottom a[aria-current=page]{background:#326b9e20;color:#214a6e}
 @media(max-width:900px){
  .site-header{display:none!important}
  .bc-mobile-topbar{position:sticky;top:0;display:flex}
  .bc-mobile-bottom{position:fixed;inset:auto 0 0;display:grid}
  main{padding-bottom:calc(75px + env(safe-area-inset-bottom))!important}
  main>#sectionHome{padding-top:14px!important}
  .bc-home-compact{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px!important}
  .bc-home-compact .quick-section-card{min-height:72px!important;padding:9px 10px!important;grid-template-columns:34px minmax(0,1fr);gap:2px 8px!important}
  .bc-home-compact .quick-section-card .quick-icon{width:32px!important;height:32px!important;min-height:32px!important;font-size:17px!important}
  .bc-home-compact .quick-section-card strong{font-size:11px!important}
  .bc-home-compact .quick-section-card>b{font-size:9px!important}
 }
 @media(max-width:380px){.bc-home-compact{gap:7px!important}.bc-home-compact .quick-section-card{min-height:68px!important;padding:8px!important;grid-template-columns:29px minmax(0,1fr)}.bc-home-compact .quick-section-card .quick-icon{width:28px!important;height:28px!important;min-height:28px!important;font-size:15px!important}.bc-home-compact .quick-section-card strong{font-size:10px!important}}
 @media(min-width:901px){.bc-mobile-topbar,.bc-mobile-drawer,.bc-mobile-scrim,.bc-mobile-bottom{display:none!important}}
 `;d.head.appendChild(css);
 function el(tag,cls,text){var n=d.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
 var header=q('.site-header'),top=el('div','bc-mobile-topbar');top.id='bcMobileTopbar';var brand=el('a','bc-mobile-brand');brand.href='#home';var logo=el('img');logo.src='./icon-192.png?v=2';logo.alt='';var label=el('span');label.textContent='Base Card';brand.append(logo,label);top.appendChild(brand);
 var actions=el('div','bc-mobile-actions'),account=el('button','bc-mobile-account');account.id='bcMobileAccount';account.type='button';account.title='تسجيل الدخول بحساب Google';account.setAttribute('aria-label','الحساب أو تسجيل الدخول عبر Google');account.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"></circle><path d="M5.7 19c.7-3.1 2.9-4.8 6.3-4.8s5.6 1.7 6.3 4.8"></path></svg>';
 var menu=el('button','bc-mobile-menu','☰');menu.id='bcDrawerButton';menu.type='button';menu.setAttribute('aria-label','فتح قائمة الأقسام');menu.setAttribute('aria-controls','bcMobileDrawer');menu.setAttribute('aria-expanded','false');actions.append(account,menu);top.appendChild(actions);if(header&&header.parentNode)header.parentNode.insertBefore(top,header);else b.insertBefore(top,b.firstChild);
 var drawer=el('aside','bc-mobile-drawer');drawer.id='bcMobileDrawer';drawer.setAttribute('aria-label','الأقسام والخدمات');drawer.setAttribute('aria-hidden','true');var dh=el('div','bc-mobile-drawer-head','الأقسام والخدمات'),close=el('button','bc-mobile-drawer-close','×');close.id='bcDrawerClose';close.type='button';close.setAttribute('aria-label','إغلاق القائمة');dh.appendChild(close);drawer.appendChild(dh);var nav=el('nav','bc-mobile-drawer-links');nav.setAttribute('aria-label','روابط الأقسام');[['#shop','🎮　قسم الألعاب'],['#chatapps','💬　قسم التطبيقات'],['#transfer','📱　تحويل الرصيد'],['#track','📦　حالة الطلب'],['#wallet','🪙　المحفظة والنقاط'],['#topup','＋　شراء النقاط'],['#support','◉　التواصل مع الدعم']].forEach(function(x){var a=el('a',null,x[1]);a.href=x[0];nav.appendChild(a)});drawer.appendChild(nav);drawer.appendChild(el('div','bc-mobile-drawer-rule'));var theme=el('button','bc-mobile-theme','☼　تبديل الوضع الفاتح / الداكن');theme.id='bcMobileTheme';theme.type='button';drawer.appendChild(theme);b.appendChild(drawer);var scrim=el('div','bc-mobile-scrim');scrim.id='bcDrawerScrim';scrim.setAttribute('aria-hidden','true');b.appendChild(scrim);
 var bottom=el('nav','bc-mobile-bottom');bottom.id='bcMobileBottom';bottom.setAttribute('aria-label','المحفظة والدعم');bottom.innerHTML='<a href="#wallet" data-route="wallet" aria-label="المحفظة"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="15" rx="3"></rect><path d="M3 9h18M16 14h2M6 5V3h12v2"></path></svg><span>المحفظة</span></a><a href="#support" data-route="support" aria-label="الدعم"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.8 8.8 0 0 1-4-.95L3 21l1.95-5.5A8.8 8.8 0 0 1 4 11.5 8.5 8.5 0 1 1 21 11.5Z"></path><path d="M8 11h8M8 14h5"></path></svg><span>الدعم</span></a>';b.appendChild(bottom);
 var grid=q('.quick-sections-grid');if(grid){grid.classList.add('bc-home-compact');qa('.quick-section-card.wallet-card-link,.quick-section-card.support-card,.quick-section-card.track-card',grid).forEach(function(n){n.classList.add('bc-home-hidden')});var icon=q('.shop-card .quick-icon',grid);if(icon){icon.classList.add('bc-game-icons');icon.replaceChildren();[['./assets/km-game/7faa82c20d21fef1.svg','Free Fire'],['./assets/km-game/3fe35d742b12ef4c.svg','PUBG Mobile']].forEach(function(x){var img=el('img');img.src=x[0];img.alt=x[1];img.loading='eager';icon.appendChild(img)})}}
 function signed(){var u=q('#userMenu');return !!(u&&!u.classList.contains('hidden'))}function updateAccount(){account.classList.toggle('is-signed',signed());account.title=signed()?'فتح المحفظة':'تسجيل الدخول بحساب Google'}account.addEventListener('click',function(){if(signed())location.hash='#wallet';else{var login=q('#googleLogin');if(login)login.click();else location.hash='#login'}});if(window.MutationObserver){var observer=new MutationObserver(updateAccount);[q('#userMenu'),q('#googleLogin')].forEach(function(n){if(n)observer.observe(n,{attributes:true,attributeFilter:['class','style']})})}updateAccount();
 function open(){b.classList.add('bc-mobile-open');drawer.setAttribute('aria-hidden','false');menu.setAttribute('aria-expanded','true')}function shut(){b.classList.remove('bc-mobile-open');drawer.setAttribute('aria-hidden','true');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',open);close.addEventListener('click',shut);scrim.addEventListener('click',shut);drawer.addEventListener('click',function(e){if(e.target.closest('a[href^="#"]'))shut();if(e.target.closest('#bcMobileTheme')){var t=q('#baseThemeToggle');if(t)t.click()}});d.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
 function active(){var h=(location.hash||'#home').slice(1);qa('.bc-mobile-bottom [data-route]').forEach(function(a){if(a.dataset.route===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}addEventListener('hashchange',function(){shut();active()});addEventListener('pageshow',active);active();
})();
