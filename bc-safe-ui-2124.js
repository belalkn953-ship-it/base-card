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
 .bc-home-compact{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px!important;max-width:660px;margin-inline:auto}
 .bc-home-compact .quick-section-card{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:10px!important;min-width:0;min-height:210px!important;height:auto!important;aspect-ratio:0.86;padding:14px 8px!important;border-radius:18px!important;text-align:center;overflow:hidden}
 .bc-home-compact .quick-section-card .quick-icon{width:68px!important;height:68px!important;min-height:68px!important;border-radius:14px!important;font-size:35px!important}
 .bc-home-compact .quick-section-card strong{font-size:13px!important;line-height:1.4}
 .bc-home-compact .quick-section-card small{display:none!important}
 .bc-home-compact .quick-section-card>b{margin:0!important;font-size:10px!important}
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
  .bc-home-compact{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px!important;max-width:430px}
  .bc-home-compact .quick-section-card{min-height:180px!important;padding:12px 7px!important;gap:8px!important}
  .bc-home-compact .quick-section-card .quick-icon{width:60px!important;height:60px!important;min-height:60px!important;font-size:30px!important}
  .bc-home-compact .quick-section-card strong{font-size:12px!important}
  .bc-home-compact .quick-section-card>b{font-size:10px!important}
 }
 @media(max-width:380px){.bc-home-compact{gap:8px!important}.bc-home-compact .quick-section-card{min-height:170px!important;padding:10px 6px!important}.bc-home-compact .quick-section-card .quick-icon{width:55px!important;height:55px!important;min-height:55px!important;font-size:28px!important}.bc-home-compact .quick-section-card strong{font-size:11px!important}}
 @media(min-width:901px){.bc-mobile-topbar,.bc-mobile-drawer,.bc-mobile-scrim,.bc-mobile-bottom{display:none!important}}
 `;
 css.textContent+=`
 .bc-mobile-account{width:auto;min-width:42px;height:42px;padding:4px 11px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:24px}
 .bc-mobile-account svg{flex:none}
 .bc-mobile-account.is-signed{width:auto;max-width:180px;background:linear-gradient(135deg,#263b59,#17273a);border-color:#8fcaff55}
 .bc-balance-avatar{width:28px;height:28px;display:grid;place-items:center;flex:none;border-radius:50%;background:linear-gradient(135deg,#40d9e8,#6484ff 65%,#bd63ff);color:#fff;font-size:15px}
 .bc-balance-text{max-width:115px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff;font:800 11px Tahoma,Arial,sans-serif;direction:rtl}
 .bc-menu-auth{width:100%;display:flex;align-items:center;justify-content:flex-start;min-height:45px;padding:10px 11px;border:1px solid #ffffff16;border-radius:12px;background:#ffffff08;color:inherit;font:800 13px Tahoma,Arial,sans-serif;text-align:right;cursor:pointer}
 .bc-currency-box{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:9px;margin:12px 0;padding:12px;border:1px solid #ffffff18;border-radius:14px;background:#ffffff07}
 .bc-currency-box label{font:800 12px Tahoma,Arial,sans-serif}
 .bc-currency-box select{width:100%;padding:9px 10px;border:1px solid #ffffff25;border-radius:10px;background:#101827;color:inherit;font:700 12px Tahoma,Arial,sans-serif}
 .bc-currency-note{grid-column:1/-1;color:#9ca9bf;font:10px/1.6 Tahoma,Arial,sans-serif}
 .bc-home-compact{max-width:700px}
 .bc-home-compact .quick-section-card{min-height:230px!important;aspect-ratio:.82;justify-content:flex-start;padding:13px 10px!important;gap:11px!important}
 .bc-home-compact .quick-section-card .quick-icon{width:100%!important;height:126px!important;min-height:126px!important;display:grid!important;place-items:center!important;overflow:hidden;border-radius:16px!important;background:linear-gradient(145deg,#1a2a49,#101728)!important;border:1px solid #ffffff18;box-shadow:inset 0 1px 0 #ffffff10,0 10px 26px #0003}
 .bc-home-compact .quick-section-card strong{margin-top:auto}
 .bc-home-compact .quick-section-card>b{margin-top:0!important;opacity:.82}
 .bc-card-art{width:100%;height:100%;display:flex;align-items:center;justify-content:center;position:relative;isolation:isolate}
 .bc-card-art:before{content:"";position:absolute;inset:8% 15%;z-index:-1;border-radius:50%;background:radial-gradient(circle,#8c7cff66,transparent 68%);filter:blur(7px)}
 .bc-games-art{gap:5px;padding:10px;background:radial-gradient(ellipse at 50% 100%,#28689f55,transparent 66%)}
 .bc-games-art img{width:46%;height:auto;max-height:86px;aspect-ratio:1;object-fit:contain;filter:drop-shadow(0 7px 12px #0008)}
 .bc-app-art svg{width:min(93%,132px);height:auto;filter:drop-shadow(0 12px 18px #0007)}
 .bc-app-art:before{background:radial-gradient(circle,#29d6c766,#577cff44 46%,transparent 72%)}
 .bc-transfer-art{display:grid;grid-template-columns:1fr 1fr;gap:0;width:94%;height:80%;max-height:105px;overflow:hidden;border:1px solid #ffffff26;border-radius:17px;background:#0b1424;box-shadow:0 10px 22px #0005}
 .bc-transfer-half{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font:900 11px Tahoma,Arial,sans-serif;color:white}
 .bc-transfer-half:first-child{background:linear-gradient(145deg,#ed3439,#79182b)}
 .bc-transfer-half:last-child{background:linear-gradient(145deg,#ffcf20,#df8b09);color:#1c1b13;border-right:1px solid #ffffff38}
 .bc-transfer-half b{font-size:22px;line-height:1}
 .bc-transfer-half span{font-size:9px;letter-spacing:.5px}
 .bc-mobile-bottom{grid-template-columns:repeat(3,minmax(0,1fr))}
 .bc-mobile-bottom a{flex-direction:column;gap:3px;font-size:10px}
 body[data-theme=light] .bc-menu-auth{background:#f5f8fc;color:#26374b;border-color:#29445f20}
 body[data-theme=light] .bc-currency-box{background:#f7f9fc;border-color:#29445f20}
 body[data-theme=light] .bc-currency-box select{background:#fff;color:#26374b;border-color:#29445f30}
 @media(max-width:900px){.bc-home-compact{max-width:480px}.bc-home-compact .quick-section-card{min-height:205px!important;padding:11px 8px!important}.bc-home-compact .quick-section-card .quick-icon{height:116px!important;min-height:116px!important}.bc-mobile-account.is-signed{max-width:150px}.bc-balance-text{max-width:82px}}
 @media(max-width:380px){.bc-home-compact .quick-section-card{min-height:188px!important}.bc-home-compact .quick-section-card .quick-icon{height:104px!important;min-height:104px!important}}

 .package-card .package-name{color:#68bef5!important;font-weight:800}
 .package-card .package-price{color:#67e1a4!important;font-weight:900}
 body[data-theme=light] .package-card .package-name{color:#075a91!important}
 body[data-theme=light] .package-card .package-price{color:#087343!important}
 .package-card.package-unavailable .package-price{color:#ff7188!important}
 body[data-theme=light] .package-card.package-unavailable .package-price{color:#a3263d!important}
 #chatFixForm label:has(#chatFixQty){color:#68bef5!important}
 #chatFixTotal b{color:#67e1a4!important}
 body[data-theme=light] #chatFixForm label:has(#chatFixQty){color:#075a91!important}
 body[data-theme=light] #chatFixTotal b{color:#087343!important}
 #backToSections{display:none!important}
 .bc-mobile-bottom a[hidden]{display:none!important}
 @media(max-width:900px){.bc-mobile-bottom{grid-template-columns:repeat(3,minmax(0,1fr));direction:rtl}.bc-mobile-bottom:has([data-route="home"]:not([hidden])){grid-template-columns:repeat(4,minmax(0,1fr))}}
 @media(min-width:901px){.bc-mobile-bottom:has([data-route="home"]:not([hidden])){position:fixed;right:20px;bottom:20px;left:auto;display:block!important;width:max-content;padding:6px;border:1px solid #ffffff22;border-radius:14px;background:rgba(8,12,22,.97);z-index:1200}.bc-mobile-bottom a:not([data-route="home"]){display:none!important}.bc-mobile-bottom a[data-route="home"]{display:flex;min-width:130px;flex-direction:row}}
 .bc-mobile-drawer-links .bc-admin-menu-link{border:1px solid #4e95cc66;background:#234f76;color:#f5fbff;font-weight:900}
 body[data-theme=light] .bc-mobile-drawer-links .bc-admin-menu-link{background:#e5f2fc;color:#173d5e}
 .bc-menu-auth[data-action=logout],body[data-theme=light] .bc-menu-auth[data-action=logout]{display:flex;justify-content:center;width:100%;min-height:58px;margin:10px 0;padding:15px;border:1px solid #c3263b;border-radius:13px;background:#be253c;color:#fff;font-size:15px;font-weight:900}
 .bc-menu-auth[data-action=logout]:hover{background:#9e1d30}
 .bc-desktop-balance[hidden]{display:none!important}
 body[data-theme=light] .wallet-card #balanceSyp{color:#20354d!important}
 body.layout-refresh-v1 .site-header .nav nav a.bc-desktop-balance:not([hidden]):hover,body.layout-refresh-v1 .site-header .nav nav a.bc-desktop-balance:not([hidden]):focus-visible{color:#fff!important;background:#0b5032!important}
 body.layout-refresh-v1 .site-header .nav nav a.bc-desktop-balance:not([hidden]){display:flex;justify-content:center;min-height:48px;color:#e9fff3;background:#12613e;border:1px solid #38ba79;font-size:13px;font-weight:900}
 .bc-mobile-account.is-signed{max-width:min(58vw,230px);padding:4px 10px;min-height:42px}
 .bc-balance-text{max-width:none;overflow:visible;text-overflow:clip;font-size:11px}
 @media(max-width:900px){.bc-desktop-balance{display:none!important}.bc-mobile-account.is-signed{max-width:min(58vw,230px)}.bc-balance-text{max-width:none}}
 @media(max-width:380px){.bc-mobile-topbar{gap:5px;padding-inline:8px}.bc-mobile-actions{gap:5px}.bc-mobile-brand{font-size:13px}.bc-mobile-brand img{width:29px;height:29px}.bc-mobile-account.is-signed{padding:3px 6px}.bc-balance-avatar{width:23px;height:23px}.bc-balance-text{font-size:10px}}
 `;d.head.appendChild(css);
 function el(tag,cls,text){var n=d.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
 var header=q('.site-header'),top=el('div','bc-mobile-topbar');top.id='bcMobileTopbar';var brand=el('a','bc-mobile-brand');brand.href='#home';var logo=el('img');logo.src='./icon-192.png?v=2';logo.alt='';var label=el('span');label.textContent='Base Card';brand.append(logo,label);top.appendChild(brand);
 var actions=el('div','bc-mobile-actions'),account=el('button','bc-mobile-account');account.id='bcMobileAccount';account.type='button';account.title='تسجيل الدخول بحساب Google';account.setAttribute('aria-label','الحساب أو تسجيل الدخول عبر Google');account.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"></circle><path d="M5.7 19c.7-3.1 2.9-4.8 6.3-4.8s5.6 1.7 6.3 4.8"></path></svg>';
 var menu=el('button','bc-mobile-menu','☰');menu.id='bcDrawerButton';menu.type='button';menu.setAttribute('aria-label','فتح قائمة الأقسام');menu.setAttribute('aria-controls','bcMobileDrawer');menu.setAttribute('aria-expanded','false');actions.append(account,menu);top.appendChild(actions);if(header&&header.parentNode)header.parentNode.insertBefore(top,header);else b.insertBefore(top,b.firstChild);
 var drawer=el('aside','bc-mobile-drawer');drawer.id='bcMobileDrawer';drawer.setAttribute('aria-label','الأقسام والخدمات');drawer.setAttribute('aria-hidden','true');var dh=el('div','bc-mobile-drawer-head','الأقسام والخدمات'),close=el('button','bc-mobile-drawer-close','×');close.id='bcDrawerClose';close.type='button';close.setAttribute('aria-label','إغلاق القائمة');dh.appendChild(close);drawer.appendChild(dh);var nav=el('nav','bc-mobile-drawer-links');nav.setAttribute('aria-label','روابط الأقسام');[['#shop','🎮　قسم الألعاب'],['#chatapps','💬　قسم التطبيقات'],['#transfer','📱　تحويل الرصيد'],['#track','📦　حالة الطلب'],['#wallet','🪙　المحفظة والنقاط'],['#topup','＋　إضافة رصيد'],['#support','◉　التواصل مع الدعم']].forEach(function(x){var a=el('a',null,x[1]);a.href=x[0];nav.appendChild(a)});drawer.appendChild(nav);function syncAdminMenu(){var authorized=!!q('header nav #adminLink'),existing=q('#bcMobileAdminLink');if(authorized&&!existing){var a=el('a','bc-admin-menu-link','⚙　لوحة الإدارة');a.id='bcMobileAdminLink';a.href='./admin.html';nav.appendChild(a)}else if(!authorized&&existing)existing.remove()}var roleNav=q('header nav');if(window.MutationObserver&&roleNav){new MutationObserver(syncAdminMenu).observe(roleNav,{childList:true,subtree:true})}syncAdminMenu();var auth=el('button','bc-menu-auth','');auth.id='bcMenuAuth';auth.type='button';drawer.appendChild(auth);drawer.appendChild(el('div','bc-mobile-drawer-rule'));var theme=el('button','bc-mobile-theme','☼　تبديل الوضع الفاتح / الداكن');theme.id='bcMobileTheme';theme.type='button';drawer.appendChild(theme);b.appendChild(drawer);var scrim=el('div','bc-mobile-scrim');scrim.id='bcDrawerScrim';scrim.setAttribute('aria-hidden','true');b.appendChild(scrim);
 var oldBack=q('#backToSections');if(oldBack){oldBack.setAttribute('aria-hidden','true');oldBack.tabIndex=-1}var bottom=el('nav','bc-mobile-bottom');bottom.id='bcMobileBottom';bottom.setAttribute('aria-label','المحفظة والدعم وتتبع الطلب');bottom.innerHTML='<a href="#home" data-route="home" aria-label="الرئيسية" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10 12 3l9 7v10h-6v-7H9v7H3z"></path></svg><span>الرئيسية</span></a><a href="#wallet" data-route="wallet" aria-label="المحفظة"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="15" rx="3"></rect><path d="M3 9h18M16 14h2M6 5V3h12v2"></path></svg><span>المحفظة</span></a><a href="#topup" data-route="topup" aria-label="إضافة رصيد"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 6v12M16 9.2c-.8-1-2-1.4-3.8-1.4-1.7 0-3 .8-3 2.1 0 3.2 6.6 1.3 6.6 4.5 0 1.4-1.3 2.3-3.4 2.3-1.7 0-3.1-.6-4-1.7"></path></svg><span>إضافة رصيد</span></a><a href="#track" data-route="track" aria-label="تتبع الطلب"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"></path><circle cx="10" cy="20" r="1.2"></circle><circle cx="18" cy="20" r="1.2"></circle></svg><span>الطلبات</span></a><a href="#support" data-route="support" aria-label="الدعم"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.8 8.8 0 0 1-4-.95L3 21l1.95-5.5A8.8 8.8 0 0 1 4 11.5 8.5 8.5 0 1 1 21 11.5Z"></path><path d="M8 11h8M8 14h5"></path></svg><span>الدعم</span></a>';b.appendChild(bottom);
 var grid=q('.quick-sections-grid');if(grid){grid.classList.add('bc-home-compact');qa('.quick-section-card.wallet-card-link,.quick-section-card.support-card,.quick-section-card.track-card',grid).forEach(function(n){n.classList.add('bc-home-hidden')});var gameIcon=q('.shop-card .quick-icon',grid);if(gameIcon){gameIcon.classList.add('bc-game-icons');gameIcon.innerHTML='<div class="bc-card-art bc-games-art"><img src="./assets/km-game/7faa82c20d21fef1.svg" alt="" loading="eager"><img src="./assets/km-game/3fe35d742b12ef4c.svg" alt="" loading="eager"></div>'}var appCard=q('.quick-section-card[href="#chatapps"]',grid),appIcon=q('.quick-icon',appCard);if(appIcon){appIcon.innerHTML='<div class="bc-social-app-art"><svg viewBox="0 0 220 270" role="img" aria-label="تطبيقات الدردشة الصوتية والهدايا والعملات"><defs><linearGradient id="bcRoom" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#49d8ff"/><stop offset="1" stop-color="#315cff"/></linearGradient><linearGradient id="bcGift" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d78cff"/><stop offset="1" stop-color="#684cff"/></linearGradient><linearGradient id="bcGold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0a1"/><stop offset="1" stop-color="#f0a91c"/></linearGradient></defs><circle cx="110" cy="128" r="96" fill="#287fe8" opacity=".13"/><circle cx="110" cy="128" r="78" fill="none" stroke="#39cfff" stroke-opacity=".35" stroke-width="2"/><rect x="25" y="39" width="170" height="145" rx="28" fill="#102c4d" stroke="#4abfff" stroke-width="3"/><rect x="38" y="52" width="144" height="119" rx="20" fill="#173c67"/><circle cx="77" cy="95" r="22" fill="url(#bcRoom)"/><circle cx="143" cy="95" r="22" fill="url(#bcGift)"/><path d="M52 144c4-22 45-22 50 0M118 144c4-22 45-22 50 0" fill="#2f91e8"/><path d="M105 115v30m-10-10 10 10 10-10" stroke="#a9eaff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="63" y="194" width="94" height="35" rx="17" fill="url(#bcGold)" stroke="#fff1b8" stroke-width="2"/><circle cx="84" cy="211" r="10" fill="#fff4be"/><path d="M84 204v14m-5-10h10m-10 5h10" stroke="#b87912" stroke-width="2"/><path d="M168 38l7 16 17 7-17 7-7 16-7-16-16-7 16-7z" fill="#ffe58c"/><circle cx="31" cy="207" r="9" fill="#46d9ff"/><circle cx="191" cy="153" r="8" fill="#b58aff"/><path d="M22 25l4 9 10 4-10 4-4 9-4-9-9-4 9-4z" fill="#73dcff"/></svg><span>غرف صوتية • هدايا • عملات</span></div>'} var transferCard=q('.quick-section-card[href="#transfer"]',grid),transferIcon=q('.quick-icon',transferCard);if(transferIcon){transferIcon.innerHTML='<div class="bc-card-art"><div class="bc-transfer-art"><div class="bc-transfer-half"><b>S</b><span>SYRIATEL</span></div><div class="bc-transfer-half"><b>M</b><span>MTN</span></div></div></div>'}}
 function signed(){var u=q('#userMenu');return !!(u&&!u.classList.contains('hidden'))}
 var desktopBalance=el('a','bc-desktop-balance');desktopBalance.href='#wallet';desktopBalance.setAttribute('aria-label','رصيد المحفظة، اضغط لفتحها');desktopBalance.hidden=true;var mainNav=q('.site-header .nav nav');if(mainNav)mainNav.insertBefore(desktopBalance,mainNav.firstChild);
 function syncBalance(){var src=q('#balanceSyp'),text=src&&src.textContent.trim()||'جارٍ تحميل الرصيد…';var value=q('.bc-balance-text',account);if(value&&value.textContent!==text)value.textContent=text;if(desktopBalance.textContent!=='رصيدي: '+text)desktopBalance.textContent='رصيدي: '+text;}
 function updateAccount(){var isSigned=signed();desktopBalance.hidden=!isSigned;if(isSigned){account.classList.add('is-signed');if(!q('.bc-balance-text',account))account.innerHTML='<span class="bc-balance-avatar" aria-hidden="true">👤</span><span class="bc-balance-text">جارٍ تحميل الرصيد…</span>';account.title='رصيد المحفظة — اضغط لفتحها';account.setAttribute('aria-label','رصيد المحفظة، اضغط لفتح المحفظة');syncBalance();auth.textContent='↪　تسجيل الخروج';auth.dataset.action='logout';try{if(sessionStorage.getItem('bc_go_wallet_after_login')==='1'){sessionStorage.removeItem('bc_go_wallet_after_login');if(location.hash!=='#wallet')location.hash='#wallet'}}catch(_){}}else{account.classList.remove('is-signed');if(q('.bc-balance-text',account)||!q('svg',account))account.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"></circle><path d="M5.7 19c.7-3.1 2.9-4.8 6.3-4.8s5.6 1.7 6.3 4.8"></path></svg>';account.title='تسجيل الدخول بحساب Google';account.setAttribute('aria-label','تسجيل الدخول بحساب Google');auth.textContent='G　تسجيل الدخول بحساب Google';auth.dataset.action='login'}}
 account.addEventListener('click',function(){if(signed())location.hash='#wallet';else{try{sessionStorage.setItem('bc_go_wallet_after_login','1')}catch(_){}var login=q('#googleLogin');if(login)login.click();else location.hash='#login'}});
 auth.addEventListener('click',function(){if(auth.dataset.action==='logout'){var out=q('#logoutUser');if(out)out.click()}else{try{sessionStorage.setItem('bc_go_wallet_after_login','1')}catch(_){}var login=q('#googleLogin');if(login)login.click()}});
 if(window.MutationObserver){var observer=new MutationObserver(function(){updateAccount();syncBalance()});[q('#userMenu'),q('#googleLogin'),q('#balanceSyp')].forEach(function(n){if(n)observer.observe(n,{attributes:true,childList:true,characterData:true,subtree:true})})}
 updateAccount();
 function open(){b.classList.add('bc-mobile-open');drawer.setAttribute('aria-hidden','false');menu.setAttribute('aria-expanded','true')}function shut(){b.classList.remove('bc-mobile-open');drawer.setAttribute('aria-hidden','true');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',open);close.addEventListener('click',shut);scrim.addEventListener('click',shut);drawer.addEventListener('click',function(e){if(e.target.closest('a[href^="#"]'))shut();if(e.target.closest('#bcMobileTheme')){var t=q('#baseThemeToggle');if(t)t.click()}});d.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
 function active(){var h=(location.hash||'#home').slice(1),home=q('.bc-mobile-bottom [data-route=home]');if(home){home.hidden=(h==='home'||h==='');home.tabIndex=home.hidden?-1:0;home.setAttribute('aria-hidden',home.hidden?'true':'false')}qa('.bc-mobile-bottom [data-route]').forEach(function(a){if(a.dataset.route===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}addEventListener('hashchange',function(){shut();active()});addEventListener('pageshow',active);active();
})();
