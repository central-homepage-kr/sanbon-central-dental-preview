(() => {
  const oldButton = document.querySelector('.story-header .specialty-menu-toggle');
  const script=document.currentScript;
  const root=new URL('./',script.src);
  const onCare=script.dataset.site==='care';
  const variant=onCare ? (new URLSearchParams(location.search).get('v')==='a'?'a':'b') : script.dataset.site;
  const mobile = matchMedia('(max-width: 700px)');
  const glyphs = {
    menu: 'M3 5h18M3 12h18M3 19h18',
    close: 'M5 5l14 14M19 5 5 19',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
    arrow: 'M8 5l7 7-7 7',
    doctors: 'M15.8 6.4a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 1 1 7.6 0ZM4 21v-2a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v2m-12-7 4 5 4-5',
    decay: 'M12 4C7 1 1 4 4 11c1 2 1 10 4 10 2 0 1-7 4-7s2 7 4 7c3 0 3-8 4-10 3-7-3-10-8-7Zm-4 0 5 2',
    guide: 'M5 9V6c0-4 3-4 7-3 4-1 7-1 7 3v3Zm4 3 1 8 2 2 2-2 1-8M8 14l8-1M8.5 17l7-1M9 20l6-1',
    veneer: 'M10 4c.6 5 2.6 7 7 8-4.4 1-6.4 3-7 8-.8-5-2.6-7-7-8 4.4-1 6.2-3 7-8ZM19 2v6m-3-3h6m-3 12v4m-2-2h4',
    warranty: 'M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5Zm-4 9 3 3 5-6',
    phone: 'M7 3H4a2 2 0 0 0-2 2c1 9 8 16 17 17a2 2 0 0 0 2-2v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2Z',
    date: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5'
  };
  const icon = key => '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="' + glyphs[key] + '"/></svg>';
  const account = document.querySelector('header.f12 .f37');
  let toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'finder-toggle';
  toggle.innerHTML = icon('menu');
  toggle.setAttribute('aria-label','진료 메뉴 열기');
  toggle.setAttribute('aria-haspopup','dialog');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls','clinic-finder');
  const dlg = document.createElement('dialog');
  dlg.id = 'clinic-finder';
  dlg.setAttribute('aria-label','진료 메뉴');
  dlg.innerHTML = `
    <div class="finder-top">
      <span class="clinic-mark" role="img" aria-label="산본중심치과"></span>
      <button type="button" aria-label="메뉴 닫기" autofocus>${icon('close')}</button>
    </div>
    <div class="finder-search">
      ${icon('search')}
      <input type="search" enterkeyhint="search" maxlength="90" aria-label="증상이나 진료명 검색" placeholder="증상이나 진료명을 입력하세요" autocomplete="off">
    </div>
    <div class="finder-scroll">
      <nav aria-label="세부 진료안내"></nav>
      <p class="finder-empty" hidden>일치하는 항목이 없어요.<br>‘시린이’나 ‘교정’으로 찾아보세요.</p>
      <div class="finder-account"></div>
    </div>
    <div class="finder-actions">
      <a>${icon('phone')}전화 문의</a>
      <a target="_blank" rel="noopener noreferrer"><span class="naver-n" aria-hidden="true"></span>네이버 예약</a>
    </div>`;
  const search = dlg.querySelector('input');
  const list = dlg.querySelector('nav');
  const scroll = dlg.querySelector('.finder-scroll');
  const close = dlg.querySelector('button');
  const [telephone,booking] = dlg.querySelectorAll('.finder-actions a');
  const label = dlg.querySelector('.finder-empty');
  const examples = document.createElement('div');
  examples.className = 'finder-examples';
  const results = document.createElement('nav');
  results.className = 'finder-results';
  results.setAttribute('aria-label','관련 진료');
  const status = document.createElement('p');
  status.className = 'finder-status';
  status.setAttribute('role','status');
  list.before(examples,status,results);
  let opener;
  let indexPromise, lookup;
  function install(clinic) {
    const {menu,names,contact,finder}=clinic;
    const href = id => new URL('care/guide-62.html?v=' + variant + '#' + encodeURIComponent(id),root).href;
    for (const section of finder.groups) {
      const group = menu.find(m => m.ids.includes(section.match));
      const block = document.createElement('section');
      const title = document.createElement('a');
      title.className = 'finder-heading';
      title.href = href(section.id);
      title.innerHTML = icon(section.id);
      title.append(group.label);
      title.insertAdjacentHTML('beforeend',icon('arrow'));
      const row = document.createElement('div');
      row.className = 'finder-links';
      for(const id of [...group.ids,...section.extra].filter(id=>id!=='-')) {
        const link = document.createElement('a');
        link.href = href(id);
        link.textContent = finder.labels[id] || names[id];
        row.append(link);
      }
      block.append(title,row);
      list.append(block);
    }
    telephone.href = 'tel:' + contact.phone.replace(/\D/g,'');
    if (new URL(contact.booking).protocol !== 'https:') throw new Error('Invalid booking link');
    booking.href = contact.booking;
    if (account) for (const a of account.querySelectorAll('a')) dlg.querySelector('.finder-account').append(a.cloneNode(true));
    else dlg.querySelector('.finder-account').hidden=true;
    for(const phrase of finder.examples) {
      const b=document.createElement('button');
      b.type='button';
      b.textContent=phrase;
      b.onclick=()=>{ search.value=phrase; filter(); search.focus(); };
      examples.append(b);
    }
    function prepareSearch() {
      if(!indexPromise)indexPromise=Promise.all([
        import(new URL('care/question-index.js?v=2',root)),
        fetch(new URL('care/services-62.json?v=39',root),{cache:'no-cache'}).then(r=>r.json())
      ]).then(([module,content])=>{
        lookup=module.createIndex(clinic,content);
        if(dlg.open && search.value)filter();
      }).catch(()=>{
        indexPromise=null;
        if(dlg.open && search.value)filter();
      });
      return indexPromise;
    }
    function filter() {
      const hasInput=!!search.value.trim();
      results.replaceChildren();
      list.hidden=hasInput;
      examples.hidden=hasInput;
      status.hidden=!hasInput;
      results.hidden=!hasInput;
      label.hidden=true;
      scroll.scrollTop=0;
      if(!hasInput)return;
      if(!lookup){
        status.textContent=indexPromise?'질문을 찾고 있어요.':'질문을 불러오지 못했습니다. 다시 시도해 주세요.';
        return;
      }
      const {rows,topics}=lookup(search.value);
      status.textContent=rows.length?'관련 질문 '+rows.length+'개':topics.length?'관련 안내':'검색 결과가 없습니다';
      label.hidden=Boolean(rows.length||topics.length);
      for(const entry of [...rows,...topics]){
        const a=document.createElement('a');
        a.href=new URL('care/guide-62.html?v='+variant+'#'+(entry.key || entry.id),root);
        const group=document.createElement('small');
        group.textContent=entry.authors ? entry.name+' · '+entry.authors.map(d=>d.name+' '+d.position).join(', ') : '진료 안내';
        a.append(group,entry.q || entry.name);
        a.insertAdjacentHTML('beforeend',icon('arrow'));
        results.append(a);
      }
    }
    function open(button) {
      if (dlg.open) return;
      if (onCare) document.dispatchEvent(new Event('clinic-finder-open'));
      opener=button;
      search.value='';
      filter();
      opener.setAttribute('aria-expanded','true');
      dlg.showModal();
      prepareSearch();
    }
    const searchPage=new URL('care/search-62.html?v='+variant,root);
    function searchButton(parent,before=null) {
      if(!parent)return;
      const button=document.createElement('button');
      button.className='symptom-search';
      button.type='button';
      button.setAttribute('aria-label','증상 검색');
      button.innerHTML=icon('search')+'<span>증상 검색</span>';
      button.onclick=()=>location.assign(searchPage);
      parent.insertBefore(button,before);
    }
    search.addEventListener('input',filter);
    search.addEventListener('keydown',async e=>{
      if(e.key==='Enter' && !e.isComposing){
        e.preventDefault();
        if(!lookup)await prepareSearch();
        if(dlg.open)results.querySelector('a')?.click();
      }
    });
    results.addEventListener('click',event=>{
      const link=event.target.closest('a');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button!==0) return;
      event.preventDefault();
      dlg.close();
      // Only the destination ID crosses pages. Do not put symptom text in the URL.
      location.assign(link.href + '/from-search');
    });
    close.onclick=()=>dlg.close();
    dlg.addEventListener('click',e=>{
      if (e.target.closest('a') || (e.target===dlg && e.clientX < dlg.getBoundingClientRect().left)) dlg.close();
    });
    dlg.addEventListener('close',()=>{
      opener?.setAttribute('aria-expanded','false');
      if (location.hash==='#menu' || location.hash==='#search') history.replaceState(history.state,'','#top');
      if(opener?.isConnected)opener.focus({preventScroll:true});
    });
    if(!onCare) mobile.addEventListener('change',()=>{if(!mobile.matches && opener===toggle)dlg.close()});
    document.body.append(dlg);
    if (onCare) {
      const insert=()=>{
        const tools=document.querySelector('#header .tools');
        if(!tools)return;
        searchButton(tools,tools.firstChild);
        toggle=tools.querySelector('#all');
        toggle.setAttribute('aria-haspopup','dialog');
        toggle.setAttribute('aria-controls',dlg.id);
        toggle.onclick=()=>open(toggle);
      };
      if(document.querySelector('#header .tools'))insert();
      else document.addEventListener('clinic-ready',insert,{once:true});
    } else {
      searchButton(document.querySelector('.pre-main'));
      const bar=document.querySelector('header.f12');
      searchButton(bar,account);
      if (oldButton) {
        toggle.onclick=()=>open(toggle);
        oldButton.replaceWith(toggle);
      }
    }
    function directly(){
      if(onCare)return;
      if(location.hash==='#menu')open(toggle);
      else if(location.hash==='#search')location.replace(searchPage);
    }
    window.addEventListener('hashchange',directly);
    directly();
  }
  fetch(new URL('care/clinic.json?v=39',root),{cache:'no-cache'}).then(r=>r.json()).then(install)
    .catch(error => console.warn('진료 메뉴 기본형을 사용합니다.',error));
})();
