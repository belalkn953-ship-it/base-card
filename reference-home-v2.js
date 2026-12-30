(function(){'use strict';
function init(){
 const home=document.getElementById('sectionHome');if(!home||home.dataset.bcV2==='1')return;home.dataset.bcV2='1';
 const q=(s,r=document)=>r.querySelector(s),grid=q('.quick-sections-grid',home),hero=q('.bc-store-hero',home);if(!grid||!hero)return;
 const defs=[
  {name:'الألعاب',sub:'شحن الألعاب العالمية',img:'./assets/base-card/category-games.svg',href:'#shop'},
  {name:'التطبيقات',sub:'SoulChill وSoulStar وتطبيقات الدردشة',img:'./assets/base-card/category-social-v2.svg',href:'#chatapps'},
  {name:'الرصيد',sub:'شحن الرصيد والإنترنت',img:'./assets/base-card/category-transfer.svg',href:'#transfer'},
  {name:'بطاقات رقمية',sub:'بطاقات وهدايا رقمية',img:'./assets/base-card/category-cards.svg'},
  {name:'البنوك الرقمية',sub:'خدمات البنوك الرقمية',img:'./assets/base-card/category-banks.svg'},
  {name:'خدمات أخرى',sub:'خدمات رقمية متنوعة',img:'./assets/base-card/category-services.svg'}
 ];
 grid.innerHTML='';
 defs.forEach((item,i)=>{const card=document.createElement(i<3?'a':'div');card.className='quick-section-card bc-reference-card';if(item.href)card.href=item.href;else card.setAttribute('aria-label',item.name+' — قريباً');card.innerHTML='<span class="quick-icon"><img class="bc-category-art" loading="eager" alt=""></span><strong></strong><small></small><span class="bc-card-arrow" aria-hidden="true">›</span>';q('img',card).src=item.img;q('img',card).alt=item.name;q('strong',card).textContent=item.name;q('small',card).textContent=item.sub;if(i>=3)card.classList.add('bc-coming-soon');grid.appendChild(card);});
 const banner=q('.bc-hero-banner',hero);if(banner){
  banner.innerHTML='<div class="bc-hero-track"><img src="./assets/base-card/hero-banner.svg?v=16" alt="Base Card شحن سريع وآمن للألعاب"><img src="./assets/base-card/hero-slide-2.svg" alt="تطبيقاتك المفضلة SoulChill وSoulStar"><img src="./assets/base-card/hero-slide-3.svg" alt="شحن سريع وآمن لجميع احتياجاتك الرقمية"></div><button class="bc-hero-arrow bc-hero-prev" type="button" aria-label="الصورة السابقة">‹</button><button class="bc-hero-arrow bc-hero-next" type="button" aria-label="الصورة التالية">›</button>';
  const track=q('.bc-hero-track',banner),slides=Array.from(track.children),dots=q('.bc-home-dots',hero);if(dots)dots.innerHTML=slides.map((_,i)=>'<button type="button" aria-label="عرض الصورة '+(i+1)+'" '+(i===0?'aria-current="true"':'')+'></button>').join('');
  let current=0,timer=null;const show=n=>{current=(n+slides.length)%slides.length;track.style.transform='translateX('+(-current*100)+'%)';if(dots)Array.from(dots.children).forEach((b,i)=>{if(i===current)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});};
  const stop=()=>{if(timer)clearInterval(timer);timer=null;},start=()=>{stop();timer=setInterval(()=>{if(!document.hidden)show(current+1)},4800);};
  q('.bc-hero-prev',banner).addEventListener('click',()=>{show(current-1);start();});q('.bc-hero-next',banner).addEventListener('click',()=>{show(current+1);start();});
  if(dots)Array.from(dots.children).forEach((b,i)=>b.addEventListener('click',()=>{show(i);start();}));
  banner.addEventListener('mouseenter',stop);banner.addEventListener('mouseleave',start);banner.addEventListener('touchstart',stop,{passive:true});banner.addEventListener('touchend',start,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();});show(0);start();
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();