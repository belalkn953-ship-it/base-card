/* Home category artwork using Base Card's existing local catalog artwork. */
(function(){
  const artwork={
    '.shop-card':{kind:'games',src:'./assets/km-game/7faa82c20d21fef1.svg',alt:'ألعاب وشحن'},
    'a[href="#chatapps"]':{kind:'chat',src:'./assets/km-chat/376761d9079734e2.svg',alt:'تطبيقات ودردشة'}
  };
  function mount(){
    const home=document.querySelector('#sectionHome .container');
    const grid=home?.querySelector('.quick-sections-grid');
    if(!home||!grid)return;
    if(!home.querySelector('#bcHomeSearch')){
      const search=document.createElement('input');
      search.id='bcHomeSearch';search.type='search';search.dir='auto';search.autocomplete='off';
      search.placeholder='بحث';search.setAttribute('aria-label','ابحث عن قسم أو لعبة');
      search.addEventListener('input',()=>{
        const q=search.value.trim().toLocaleLowerCase();
        grid.querySelectorAll('.quick-section-card').forEach(card=>{card.hidden=!!q&&!card.textContent.toLocaleLowerCase().includes(q)});
      });
      search.addEventListener('keydown',e=>{
        if(e.key!=='Enter')return;
        const q=search.value.trim();if(!q)return;
        const matching=[...grid.querySelectorAll('.quick-section-card')].find(card=>card.textContent.toLocaleLowerCase().includes(q.toLocaleLowerCase()));
        if(matching){matching.click();return}
        const gameSearch=document.querySelector('#gamesSearchInput');
        if(gameSearch){gameSearch.value=q;gameSearch.dispatchEvent(new Event('input',{bubbles:true}))}
        location.hash='#shop';
      });
      home.insertBefore(search,grid);
    }
    for(const [selector,item] of Object.entries(artwork)){
      const card=grid.querySelector(selector),host=card?.querySelector('.quick-icon');
      if(!host||host.querySelector('img'))continue;
      host.textContent='';
      const img=document.createElement('img');img.src=item.src;img.alt=item.alt;img.loading='lazy';img.decoding='async';
      host.append(img);
    }
    const transfer=grid.querySelector('a[href="#transfer"] .quick-icon');
    if(transfer&&!transfer.querySelector('.bc-transfer-art')){
      transfer.textContent='';
      const art=document.createElement('span');art.className='bc-transfer-art';
      art.innerHTML='<span>MTN</span><span>SYRIATEL</span>';
      transfer.append(art);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
