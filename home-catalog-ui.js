/* Home catalogue header/search, matching the compact reference layout. */
(function(){
  function mount(){
    const home=document.querySelector('#sectionHome .container');
    const grid=home?.querySelector('.quick-sections-grid');
    if(!home||!grid||home.querySelector('#bcHomeSearch'))return;
    const search=document.createElement('input');
    search.id='bcHomeSearch';
    search.type='search';
    search.dir='auto';
    search.autocomplete='off';
    search.placeholder='بحث';
    search.setAttribute('aria-label','ابحث عن قسم أو لعبة');
    search.addEventListener('input',()=>{
      const q=search.value.trim().toLocaleLowerCase();
      grid.querySelectorAll('.quick-section-card').forEach(card=>{
        card.hidden=!!q&&!card.textContent.toLocaleLowerCase().includes(q);
      });
    });
    search.addEventListener('keydown',e=>{
      if(e.key!=='Enter')return;
      const q=search.value.trim();
      if(!q)return;
      const matching=[...grid.querySelectorAll('.quick-section-card')].find(card=>card.textContent.toLocaleLowerCase().includes(q.toLocaleLowerCase()));
      if(matching){matching.click();return;}
      const gameSearch=document.querySelector('#gamesSearchInput');
      if(gameSearch){gameSearch.value=q;gameSearch.dispatchEvent(new Event('input',{bubbles:true}));}
      location.hash='#shop';
    });
    home.insertBefore(search,grid);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
