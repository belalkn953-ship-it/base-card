(function(){'use strict';
function mount(){
 var home=document.getElementById('sectionHome');if(!home||home.dataset.bcHomeFixed==='1')return;home.dataset.bcHomeFixed='1';
 var container=home.querySelector('.container'),hero=home.querySelector('.bc-store-hero'),grid=home.querySelector('.quick-sections-grid');
 if(!container||!hero||!grid)return;
 var defs=[
  {title:'الألعاب',desc:'شحن الألعاب العالمية',href:'#shop',img:'category-games.svg',alt:'ألعاب الفيديو'},
  {title:'التطبيقات',desc:'SoulChill وSoulStar',href:'#chatapps',img:'category-social-v2.svg',alt:'تطبيقات SoulChill وSoulStar'},
  {title:'الرصيد',desc:'شحن رصيد MTN وسيريتل',href:'#transfer',img:'category-transfer.svg',alt:'تحويل الرصيد'},
  {title:'البنوك الرقمية',desc:'خدمات البنوك الرقمية',href:'#digital-banks',img:'category-banks.svg',alt:'البنوك الرقمية'},
  {title:'البنوك الرقمية',desc:'محافظ وشحن البنوك الرقمية المتاحة',href:'#digital-banks',img:'category-banks.svg',alt:'البنوك الرقمية'},
  {title:'وكلاؤنا',desc:'لا يوجد وكلاء إلى الآن',href:'#agents',img:'category-banks.svg',alt:'وكلاؤنا'}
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
 var agent=document.getElementById('agents');if(!agent){agent=document.createElement('section');agent.id='agents';agent.className='section';agent.setAttribute('data-main-section','agents');agent.innerHTML='<div class="container"><div class="section-title"><div><label>BASE CARD</label><h2>وكلاؤنا</h2></div></div><p class="bc-empty-section">لا يوجد وكلاء إلى الآن.</p></div>';document.querySelector('main').appendChild(agent)}
 var digitalBanks=document.getElementById('digital-banks');if(!digitalBanks){digitalBanks=document.createElement('section');digitalBanks.id='digital-banks';digitalBanks.className='section';digitalBanks.setAttribute('data-main-section','digital-banks');digitalBanks.innerHTML='<div class="container"><div class="section-title"><div><label>BASE CARD</label><h2>البنوك الرقمية</h2></div></div><p class="bc-empty-section">لا توجد منتجات بنكية مفعّلة للبيع في المتجر حاليًا.</p></div>';document.querySelector('main').appendChild(digitalBanks)}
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