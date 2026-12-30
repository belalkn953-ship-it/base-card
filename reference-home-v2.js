(function(){'use strict';
function mount(){
 var home=document.getElementById('sectionHome');if(!home||home.dataset.bcHomeFixed==='1')return;home.dataset.bcHomeFixed='1';
 var container=home.querySelector('.container'),hero=home.querySelector('.bc-store-hero'),grid=home.querySelector('.quick-sections-grid');
 if(!container||!hero||!grid)return;
 var defs=[
  {title:'الألعاب',desc:'شحن الألعاب العالمية',href:'#shop',img:'category-games.svg',alt:'ألعاب الفيديو'},
  {title:'التطبيقات',desc:'SoulChill وSoulStar',href:'#chatapps',img:'category-social-v2.svg',alt:'تطبيقات SoulChill وSoulStar'},
  {title:'الرصيد',desc:'شحن رصيد MTN وسيريتل',href:'#transfer',img:'category-transfer.svg',alt:'تحويل الرصيد'},
  {title:'بطاقات رقمية',desc:'بطاقات وهدايا رقمية',href:'#digital-cards',img:'category-cards.svg',alt:'بطاقات رقمية'},
  {title:'البنوك الرقمية',desc:'خدمات البنوك الرقمية',href:'#digital-banks',img:'category-banks.svg',alt:'البنوك الرقمية'},
  {title:'خدمات أخرى',desc:'خدمات رقمية متنوعة',href:'#other-services',img:'category-services.svg',alt:'خدمات أخرى'}
 ];
 grid.innerHTML='';
 defs.forEach(function(item,i){
  var a=document.createElement('a');a.className='quick-section-card bc-reference-card';a.href=item.href;a.setAttribute('aria-label',item.title);
  var icon=document.createElement('span');icon.className='quick-icon';
  var img=document.createElement('img');img.className='bc-category-art';img.src='./assets/base-card/'+item.img;img.alt=item.alt;img.loading=i<2?'eager':'lazy';icon.appendChild(img);
  var title=document.createElement('strong');title.textContent=item.title;
  var desc=document.createElement('small');desc.textContent=item.desc;
  var arrow=document.createElement('span');arrow.className='bc-card-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='›';
  a.append(icon,title,desc,arrow);grid.appendChild(a);
 });
 var labels={'digital-cards':'بطاقات رقمية','digital-banks':'البنوك الرقمية','other-services':'خدمات أخرى'};
 Object.keys(labels).forEach(function(id){
  if(document.getElementById(id))return;
  var section=document.createElement('section');section.id=id;section.className='section';section.setAttribute('data-main-section',id);
  var name=labels[id];
  var wrap=document.createElement('div');wrap.className='container';
  var heading=document.createElement('div');heading.className='section-title';
  heading.innerHTML='<div><label>BASE CARD</label><h2></h2></div><p>اطلب من الدعم توفير الخدمة التي تبحث عنها.</p>';
  heading.querySelector('h2').textContent=name;
  var panel=document.createElement('div');panel.className='panel bc-category-notice';
  var symbol=document.createElement('span');symbol.setAttribute('aria-hidden','true');symbol.textContent='✦';
  var title=document.createElement('strong');title.textContent='الخدمة غير مفعّلة بعد';
  var note=document.createElement('p');note.textContent='لن نعرض لك منتجات وهمية أو نخصم رصيداً على خدمة غير متاحة. يمكنك إرسال طلب للدعم لإضافتها.';
  var ask=document.createElement('a');ask.className='btn';ask.href='#support';ask.dataset.requestService=name;ask.textContent='اطلب توفير '+name;
  var back=document.createElement('a');back.className='btn ghost';back.href='#home';back.textContent='العودة إلى الرئيسية';
  panel.append(symbol,title,note,ask,back);wrap.append(heading,panel);section.appendChild(wrap);document.querySelector('main').appendChild(section);
 });
 document.addEventListener('click',function(e){
  var link=e.target.closest&&e.target.closest('[data-request-service]');if(!link)return;
  var field=document.querySelector('#supportForm textarea[name="message"]');
  if(field){field.value='أرغب بطلب توفير خدمة: '+link.dataset.requestService;field.dispatchEvent(new Event('input',{bubbles:true}));}
 });
 var banner=hero.querySelector('.bc-hero-banner');
 if(banner){
  banner.innerHTML='<div class="bc-hero-track" aria-live="polite"><img src="./assets/base-card/hero-banner.svg" alt="Base Card لشحن الألعاب والخدمات الرقمية"><img src="./assets/base-card/hero-slide-2.svg" alt="تطبيقاتك المفضلة في Base Card"><img src="./assets/base-card/hero-slide-3.svg" alt="شحن سريع وآمن من Base Card"></div><button class="bc-hero-arrow bc-hero-prev" type="button" aria-label="الشريحة السابقة">‹</button><button class="bc-hero-arrow bc-hero-next" type="button" aria-label="الشريحة التالية">›</button>';
  var oldDots=hero.parentNode.querySelector('.bc-home-dots');if(oldDots)oldDots.remove();
  var dots=document.createElement('div');dots.className='bc-home-dots';dots.setAttribute('aria-label','اختيار بانر العرض');
  for(var i=0;i<3;i++){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','عرض الشريحة '+(i+1));b.setAttribute('aria-current',i===0?'true':'false');b.dataset.slide=String(i);dots.appendChild(b);}
  hero.after(dots);
  var track=banner.querySelector('.bc-hero-track'),buttons=Array.from(dots.querySelectorAll('button')),index=0,timer=null;
  function show(n){index=(n+3)%3;track.style.transform='translateX('+(index*33.333333)+'%)';buttons.forEach(function(b,j){b.setAttribute('aria-current',j===index?'true':'false');});}
  function restart(){if(timer)clearInterval(timer);timer=setInterval(function(){show(index+1);},5000);}
  banner.querySelector('.bc-hero-prev').addEventListener('click',function(){show(index-1);restart();});
  banner.querySelector('.bc-hero-next').addEventListener('click',function(){show(index+1);restart();});
  buttons.forEach(function(b){b.addEventListener('click',function(){show(Number(b.dataset.slide));restart();});});
  banner.addEventListener('mouseenter',function(){if(timer)clearInterval(timer);});
  banner.addEventListener('mouseleave',restart);
  document.addEventListener('visibilitychange',function(){if(document.hidden){if(timer)clearInterval(timer);}else restart();});
  show(0);restart();
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();