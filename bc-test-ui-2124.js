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
 .bc-transfer-half small{font-size:9px;letter-spacing:.5px}
 .bc-mobile-bottom{grid-template-columns:repeat(3,minmax(0,1fr))}
 .bc-mobile-bottom a{flex-direction:column;gap:3px;font-size:10px}
 .bc-desktop-currency{display:flex;gap:6px;align-items:center;margin:8px 0;padding:8px;border:1px solid #8296ad55;border-radius:10px;font:700 12px Tahoma,Arial,sans-serif}.bc-desktop-currency select{padding:6px;border-radius:8px;max-width:140px}
 @media(max-width:900px){.bc-desktop-currency{display:none!important}}
 body[data-theme=light] .bc-menu-auth{background:#f5f8fc;color:#26374b;border-color:#29445f20}
 body[data-theme=light] .bc-currency-box{background:#f7f9fc;border-color:#29445f20}
 body[data-theme=light] .bc-currency-box select{background:#fff;color:#26374b;border-color:#29445f30}
 body[data-price-currency="USD"] .package-card .package-price[data-native-currency="SYP"]{display:none!important}
 body[data-price-currency="USD"] .package-card .package-usd{display:block!important}
 body[data-price-currency="SYP"] .package-card .package-usd{display:none!important}
 body[data-price-currency="USD"] #chatFixPanel .package-usd{display:block!important}
 body[data-price-currency="USD"] #chatFixPanel .bc-chat-price-syp{display:none!important}
 body[data-price-currency="SYP"] #chatFixPanel .package-usd{display:none!important}
 body[data-price-currency="USD"] #orderPrice{display:none!important}
 body[data-price-currency="USD"] #orderPriceUsd{display:block!important}
 body[data-price-currency="SYP"] #orderPriceUsd{display:none!important}
 body[data-price-currency="SYP"] #orderPrice{display:block!important}
 body[data-price-currency="USD"] .package-card .package-price[data-native-currency="USD"]{display:block!important}
 body[data-price-currency="SYP"] .package-card .package-price[data-native-currency="USD"]{display:none!important}
 body[data-price-currency="SYP"] .package-card .bc-rate-display[data-currency="SYP"]{display:block!important}
 body[data-price-currency="USD"] .package-card .bc-rate-display[data-currency="USD"]{display:block!important}
 @media(max-width:900px){.bc-home-compact{max-width:480px}.bc-home-compact .quick-section-card{min-height:205px!important;padding:11px 8px!important}.bc-home-compact .quick-section-card .quick-icon{height:116px!important;min-height:116px!important}.bc-mobile-account.is-signed{max-width:150px}.bc-balance-text{max-width:82px}}
 @media(max-width:380px){.bc-home-compact .quick-section-card{min-height:188px!important}.bc-home-compact .quick-section-card .quick-icon{height:104px!important;min-height:104px!important}}
 `;d.head.appendChild(css);
 function el(tag,cls,text){var n=d.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
 var header=q('.site-header'),top=el('div','bc-mobile-topbar');top.id='bcMobileTopbar';var brand=el('a','bc-mobile-brand');brand.href='#home';var logo=el('img');logo.src='./icon-192.png?v=2';logo.alt='';var label=el('span');label.textContent='Base Card';brand.append(logo,label);top.appendChild(brand);
 var actions=el('div','bc-mobile-actions'),account=el('button','bc-mobile-account');account.id='bcMobileAccount';account.type='button';account.title='تسجيل الدخول بحساب Google';account.setAttribute('aria-label','الحساب أو تسجيل الدخول عبر Google');account.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"></circle><path d="M5.7 19c.7-3.1 2.9-4.8 6.3-4.8s5.6 1.7 6.3 4.8"></path></svg>';
 var menu=el('button','bc-mobile-menu','☰');menu.id='bcDrawerButton';menu.type='button';menu.setAttribute('aria-label','فتح قائمة الأقسام');menu.setAttribute('aria-controls','bcMobileDrawer');menu.setAttribute('aria-expanded','false');actions.append(account,menu);top.appendChild(actions);if(header&&header.parentNode)header.parentNode.insertBefore(top,header);else b.insertBefore(top,b.firstChild);
 var drawer=el('aside','bc-mobile-drawer');drawer.id='bcMobileDrawer';drawer.setAttribute('aria-label','الأقسام والخدمات');drawer.setAttribute('aria-hidden','true');var dh=el('div','bc-mobile-drawer-head','الأقسام والخدمات'),close=el('button','bc-mobile-drawer-close','×');close.id='bcDrawerClose';close.type='button';close.setAttribute('aria-label','إغلاق القائمة');dh.appendChild(close);drawer.appendChild(dh);var nav=el('nav','bc-mobile-drawer-links');nav.setAttribute('aria-label','روابط الأقسام');[['#shop','🎮　قسم الألعاب'],['#chatapps','💬　قسم التطبيقات'],['#transfer','📱　تحويل الرصيد'],['#track','📦　حالة الطلب'],['#wallet','🪙　المحفظة والنقاط'],['#topup','＋　شراء النقاط'],['#support','◉　التواصل مع الدعم']].forEach(function(x){var a=el('a',null,x[1]);a.href=x[0];nav.appendChild(a)});drawer.appendChild(nav);var auth=el('button','bc-menu-auth','');auth.id='bcMenuAuth';auth.type='button';drawer.appendChild(auth);var currencyBox=el('div','bc-currency-box'),currencyLabel=el('label',null,'العملة المعروضة');currencyLabel.htmlFor='bcCurrencySelect';var currencySelect=el('select');currencySelect.id='bcCurrencySelect';currencySelect.setAttribute('aria-label','اختيار العملة المعروضة');currencySelect.innerHTML='<option value="SYP">الليرة السورية</option><option value="USD">الدولار الأمريكي</option>';var currencyNote=el('small','bc-currency-note','تغيير طريقة العرض فقط؛ الشراء والخصم يبقيان وفق السعر المعتمد.');currencyBox.append(currencyLabel,currencySelect,currencyNote);drawer.appendChild(currencyBox);drawer.appendChild(el('div','bc-mobile-drawer-rule'));var theme=el('button','bc-mobile-theme','☼　تبديل الوضع الفاتح / الداكن');theme.id='bcMobileTheme';theme.type='button';drawer.appendChild(theme);b.appendChild(drawer);var scrim=el('div','bc-mobile-scrim');scrim.id='bcDrawerScrim';scrim.setAttribute('aria-hidden','true');b.appendChild(scrim);
 var bottom=el('nav','bc-mobile-bottom');bottom.id='bcMobileBottom';bottom.setAttribute('aria-label','المحفظة والدعم وتتبع الطلب');bottom.innerHTML='<a href="#wallet" data-route="wallet" aria-label="المحفظة"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="15" rx="3"></rect><path d="M3 9h18M16 14h2M6 5V3h12v2"></path></svg><span>المحفظة</span></a><a href="#track" data-route="track" aria-label="تتبع الطلب"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"></path><circle cx="10" cy="20" r="1.2"></circle><circle cx="18" cy="20" r="1.2"></circle></svg><span>تتبع الطلب</span></a><a href="#support" data-route="support" aria-label="الدعم"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.8 8.8 0 0 1-4-.95L3 21l1.95-5.5A8.8 8.8 0 0 1 4 11.5 8.5 8.5 0 1 1 21 11.5Z"></path><path d="M8 11h8M8 14h5"></path></svg><span>الدعم</span></a>';b.appendChild(bottom);
 var grid=q('.quick-sections-grid');if(grid){grid.classList.add('bc-home-compact');qa('.quick-section-card.wallet-card-link,.quick-section-card.support-card,.quick-section-card.track-card',grid).forEach(function(n){n.classList.add('bc-home-hidden')});var gameIcon=q('.shop-card .quick-icon',grid);if(gameIcon){gameIcon.classList.add('bc-game-icons');gameIcon.innerHTML='<div class="bc-card-art bc-games-art"><img src="./assets/km-game/7faa82c20d21fef1.svg" alt="" loading="eager"><img src="./assets/km-game/3fe35d742b12ef4c.svg" alt="" loading="eager"></div>'}var appCard=q('.quick-section-card[href="#chatapps"]',grid),appIcon=q('.quick-icon',appCard);if(appIcon){appIcon.innerHTML='<div class="bc-card-art bc-app-art"><svg viewBox="0 0 180 125" role="img" aria-label="تطبيقات الدردشة"><defs><linearGradient id="bcChatA" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#49f0d0"/><stop offset="1" stop-color="#3988ff"/></linearGradient><linearGradient id="bcChatB" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#bd7dff"/><stop offset="1" stop-color="#5264ff"/></linearGradient></defs><circle cx="90" cy="63" r="53" fill="#48d8e8" opacity=".1"/><path d="M22 27c0-9 7-16 16-16h62c9 0 16 7 16 16v37c0 9-7 16-16 16H62L43 110V96c-12-2-21-12-21-24Z" fill="url(#bcChatA)"/><path d="M78 48c0-8 7-15 15-15h47c8 0 15 7 15 15v28c0 8-7 15-15 15h-8v17l-20-17H93c-8 0-15-7-15-15Z" fill="url(#bcChatB)" stroke="#fff" stroke-opacity=".58" stroke-width="3"/><circle cx="50" cy="49" r="4" fill="#082334"/><circle cx="68" cy="49" r="4" fill="#082334"/><circle cx="86" cy="49" r="4" fill="#082334"/><path d="M101 62h31m-31 12h22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M148 13l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffe07d"/></svg></div>'}var transferCard=q('.quick-section-card[href="#transfer"]',grid),transferIcon=q('.quick-icon',transferCard);if(transferIcon){transferIcon.innerHTML='<div class="bc-card-art"><div class="bc-transfer-art"><div class="bc-transfer-half"><b>S</b><small>SYRIATEL</small></div><div class="bc-transfer-half"><b>M</b><small>MTN</small></div></div></div>'}}
 function signed(){var u=q('#userMenu');return !!(u&&!u.classList.contains('hidden'))}
 var currency=localStorage.getItem('basecard_price_currency')==='USD'?'USD':'SYP';
 function rate(){return Number(window.__baseSettings?.usd_to_syp_rate)||NaN}
 function freeFireSelected(){var o=q('#gameId')?.selectedOptions?.[0];return /free\s*fire|فري\s*فاير/i.test(o?.textContent||'')}
 function parseAmount(v){var s=String(v||'').replace(/[٠-٩]/g,function(x){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(x))}).replace(/[۰-۹]/g,function(x){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(x))}).replace(/٫/g,'.').replace(/٬/g,'').replace(/[^0-9.,]/g,'');if(/^\d{1,3}(,\d{3})+$/.test(s))s=s.replace(/,/g,'');else if(s.includes(',')&&!s.includes('.'))s=s.replace(',','.');else s=s.replace(/,/g,'');var n=Number(s);return Number.isFinite(n)?n:NaN}
 function moneyDisplay(n,c){return c==='USD'?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2}).format(n):new Intl.NumberFormat('ar-SY',{maximumFractionDigits:2}).format(n)+' ل.س'}
 function syncBalance(){var src=q('#balanceSyp');if(!src)return;var t=src.textContent||'';if(/ل\.?س|SYP/i.test(t)){var n=parseAmount(t);if(Number.isFinite(n)&&src.dataset.bcSyp!==String(n))src.dataset.bcSyp=String(n)}var amount=Number(src.dataset.bcSyp);var value=q('.bc-balance-text',account);if(!Number.isFinite(amount)){if(value)value.textContent='جارٍ تحميل الرصيد';return}var shown=currency==='USD'?(Number.isFinite(rate())?moneyDisplay(amount/rate(),'USD'):'— $'):moneyDisplay(amount,'SYP');if(value)value.textContent=shown;}
 function updateAccount(){if(signed()){account.classList.add('is-signed');account.innerHTML='<span class=\"bc-balance-avatar\" aria-hidden=\"true\">👤</span><span class=\"bc-balance-text\">جارٍ تحميل الرصيد</span>';account.title='رصيد المحفظة — اضغط لفتحها';account.setAttribute('aria-label','رصيد المحفظة، اضغط لفتح المحفظة');syncBalance();auth.textContent='↪　تسجيل الخروج';auth.dataset.action='logout';try{if(sessionStorage.getItem('bc_go_wallet_after_login')==='1'){sessionStorage.removeItem('bc_go_wallet_after_login');if(location.hash!=='#wallet')location.hash='#wallet'}}catch(_){}}else{account.classList.remove('is-signed');account.innerHTML='<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"3.4\"></circle><path d=\"M5.7 19c.7-3.1 2.9-4.8 6.3-4.8s5.6 1.7 6.3 4.8\"></path></svg>';account.title='تسجيل الدخول بحساب Google';account.setAttribute('aria-label','تسجيل الدخول بحساب Google');auth.textContent='G　تسجيل الدخول بحساب Google';auth.dataset.action='login'}}
 account.addEventListener('click',function(){if(signed())location.hash='#wallet';else{try{sessionStorage.setItem('bc_go_wallet_after_login','1')}catch(_){}var login=q('#googleLogin');if(login)login.click();else location.hash='#login'}});
 auth.addEventListener('click',function(){if(auth.dataset.action==='logout'){var out=q('#logoutUser');if(out)out.click()}else{try{sessionStorage.setItem('bc_go_wallet_after_login','1')}catch(_){}var login=q('#googleLogin');if(login)login.click()}});
 if(window.MutationObserver){var observer=new MutationObserver(function(){updateAccount();syncBalance()});[q('#userMenu'),q('#googleLogin'),q('#balanceSyp')].forEach(function(n){if(n)observer.observe(n,{attributes:true,childList:true,characterData:true,subtree:true})})}
 currencySelect.value=currency;
 var desktopBox=el('label','bc-desktop-currency','العملة المعروضة'),desktopSelect=currencySelect.cloneNode(true);desktopSelect.id='bcDesktopCurrency';desktopBox.appendChild(desktopSelect);var desktopNav=q('.site-header nav');if(desktopNav)desktopNav.appendChild(desktopBox);
 function setCurrency(v){currency=v==='USD'?'USD':'SYP';try{localStorage.setItem('basecard_price_currency',currency)}catch(_){}document.body.dataset.priceCurrency=currency;currencySelect.value=currency;desktopSelect.value=currency;refreshCurrencyPrices();syncBalance()}
 currencySelect.addEventListener('change',function(){setCurrency(currencySelect.value)});desktopSelect.addEventListener('change',function(){setCurrency(desktopSelect.value)});
 window.addEventListener('base-settings-ready',function(){refreshCurrencyPrices();syncBalance()});window.addEventListener('base-usd-rate-updated',function(){refreshCurrencyPrices();syncBalance()});
 function refreshCurrencyPrices(){document.body.dataset.priceCurrency=currency;var rateValue=rate();qa('.package-price').forEach(function(node){if(node.classList.contains('bc-rate-display'))return;var currentText=node.textContent.trim(),text=node.dataset.bcPriceText;if(!text||currentText!==text){text=currentText;node.dataset.bcPriceText=text;}if(/\$|USD|دولار/i.test(text))node.dataset.nativeCurrency='USD';else if(/ل\.?س|SYP|ليرة/i.test(text))node.dataset.nativeCurrency='SYP';var p=node.parentElement;if(!p||!p.classList.contains('package-card'))return;if(node.classList.contains('bc-rate-display'))return;var n=parseAmount(text);if(!Number.isFinite(n)||!Number.isFinite(rateValue)||rateValue<=0)return;if(currency==='SYP'&&node.dataset.nativeCurrency==='USD'){var local=q('.bc-rate-display[data-currency=\"SYP\"]',p);if(!local){local=el('span','package-price bc-rate-display');local.dataset.currency='SYP';p.appendChild(local)}var localText='≈ '+moneyDisplay(n*rateValue,'SYP');if(local.textContent!==localText)local.textContent=localText}else if(currency==='USD'&&node.dataset.nativeCurrency==='SYP'){var usd=q('.bc-rate-display[data-currency=\"USD\"]',p);if(!usd&&!q('.package-usd',p)){usd=el('span','package-usd bc-rate-display');usd.dataset.currency='USD';p.appendChild(usd)}if(usd){if(p.closest('#packagesGrid')&&freeFireSelected()){if(usd.textContent!=='سعر الدولار غير مضبوط في الإدارة')usd.textContent='سعر الدولار غير مضبوط في الإدارة'}else{usd.dataset.sypPrice=String(n);var converted=window.baseCardUsdEquivalentFromSyp?.(n),nextUsd=converted?'≈ '+converted:'جارٍ تحميل سعر الصرف…';if(usd.textContent!==nextUsd)usd.textContent=nextUsd}}}});var usdSummary=q('#orderPriceUsd');if(currency==='USD'&&usdSummary&&freeFireSelected()&&!String(usdSummary.textContent||'').trim())usdSummary.textContent='سعر البيع بالدولار غير مضبوط في الإدارة';document.body.dataset.priceCurrency=currency}
 setCurrency(currency);updateAccount();try{if(sessionStorage.getItem('bc_go_wallet_after_login')==='1'&&signed()){sessionStorage.removeItem('bc_go_wallet_after_login');location.hash='#wallet'}}catch(_){}
 function open(){b.classList.add('bc-mobile-open');drawer.setAttribute('aria-hidden','false');menu.setAttribute('aria-expanded','true')}function shut(){b.classList.remove('bc-mobile-open');drawer.setAttribute('aria-hidden','true');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',open);close.addEventListener('click',shut);scrim.addEventListener('click',shut);drawer.addEventListener('click',function(e){if(e.target.closest('a[href^="#"]'))shut();if(e.target.closest('#bcMobileTheme')){var t=q('#baseThemeToggle');if(t)t.click()}});d.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
 function active(){var h=(location.hash||'#home').slice(1);qa('.bc-mobile-bottom [data-route]').forEach(function(a){if(a.dataset.route===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}addEventListener('hashchange',function(){shut();active()});addEventListener('pageshow',active);active();var priceQueued=false;if(window.MutationObserver){var priceObserver=new MutationObserver(function(){if(priceQueued)return;priceQueued=true;requestAnimationFrame(function(){priceQueued=false;refreshCurrencyPrices()})});priceObserver.observe(d.body,{childList:true,subtree:true})}
})();
