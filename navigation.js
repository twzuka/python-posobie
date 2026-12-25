/* Navigation shared by the two independently hosted learning sites. */
(() => {
  const sidebar = document.getElementById('topics-panel');
  const toggle = document.querySelector('.topics-toggle');
  const close = document.querySelector('.topics-close');
  const backdrop = document.querySelector('.menu-backdrop');
  const reading = document.querySelector('.reading-pane');
  const header = document.querySelector('.site-header');
  const list = document.querySelector('.chapter-list');
  const links = [...list.querySelectorAll('a[href^="#"]')];
  const sections = [...document.querySelectorAll('main section.sec')];
  const toc = document.getElementById('toc');
  const search = document.getElementById('q');
  const status = document.getElementById('search-status');
  const resultsButton = document.querySelector('.search-results-button');
  const current = document.querySelector('[data-current-topic]');
  const mobile = window.matchMedia('(max-width: 900px)');
  const main = document.getElementById('main');
  const intro = document.querySelector('.hero');
  const empty = document.querySelector('#nores, #empty');
  const baseTitle = document.title;
  const results = document.createElement('section');
  results.className = 'search-results';
  results.setAttribute('aria-labelledby', 'results-heading');
  results.hidden = true;
  const resultsHeading = document.createElement('h2');
  resultsHeading.id = 'results-heading';
  resultsHeading.textContent = 'Результаты поиска';
  const resultList = document.createElement('div');
  resultList.className = 'search-result-list';
  results.append(resultsHeading, resultList);
  toc.before(results);
  let selectedPage = toc;
  let activeId = '';
  let open = false;

  function revealCurrent() {
    const active = links.find(link => link.classList.contains('on'));
    if (!active) return;
    const item = active.getBoundingClientRect();
    const viewport = list.getBoundingClientRect();
    if (item.top < viewport.top) list.scrollTop += item.top - viewport.top - 8;
    else if (item.bottom > viewport.bottom) list.scrollTop += item.bottom - viewport.bottom + 8;
  }

  function mark(id) {
    if (activeId === id) return;
    activeId = id;
    links.forEach(link => {
      const selected = link.hash === '#' + id;
      link.classList.toggle('on', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const active = links.find(link => link.hash === '#' + id);
    current.textContent = active?.dataset.ch
      ? [...active.childNodes].map(node => node.textContent.trim()).filter(Boolean).join(' · ')
      : id === 'words' ? 'Словарик' : 'Оглавление';
    if (!mobile.matches || open) revealCurrent();
  }

  function setOpen(value, restoreFocus = true) {
    open = value && mobile.matches;
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    backdrop.hidden = !open;
    sidebar.inert = mobile.matches && !open;
    reading.inert = open;
    header.inert = open;
    if (open) {
      sidebar.setAttribute('role', 'dialog');
      sidebar.setAttribute('aria-modal', 'true');
      close.focus();
      revealCurrent();
    } else {
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
      if (restoreFocus) toggle.focus();
    }
  }

  toggle.addEventListener('click', () => setOpen(!open));
  close.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
    if (event.key === 'Tab') {
      const focusable = [...sidebar.querySelectorAll('a[href],button,input')]
        .filter(element => !element.disabled && element.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  mobile.addEventListener('change', () => {
    const focusedInSidebar = sidebar.contains(document.activeElement);
    setOpen(false, false);
    if (mobile.matches && focusedInSidebar) toggle.focus();
    else if (!mobile.matches && document.activeElement === toggle) links[0].focus();
    if (!mobile.matches) revealCurrent();
  });

  function makePageLink(target, next) {
    const link = document.createElement('a');
    link.href = '#' + target.id;
    link.className = next ? 'next' : 'previous';
    const label = document.createElement('span');
    label.textContent = next ? 'Следующая тема →' : '← Предыдущая тема';
    const title = document.createElement('strong');
    title.textContent = target.querySelector('h2').textContent;
    link.append(label, title);
    return link;
  }
  sections.forEach((section, index) => {
    const pagination = document.createElement('nav');
    pagination.className = 'chapter-pagination';
    pagination.setAttribute('aria-label', 'Переходы между темами');
    pagination.append(makePageLink(sections[index - 1] || toc, false));
    if (sections[index + 1]) pagination.append(makePageLink(sections[index + 1], true));
    section.append(pagination);
    if (!section.dataset.c) return;
    if (section.querySelector('.city-links')) return;
    const jump=document.createElement('nav');
    jump.className='jump';
    jump.setAttribute('aria-label','В этой главе');
    const choices=[
      ['.stepper','По шагам'], ['.attempt','Практика'], ['.practice','Практика'],
      ['.err-item','Ошибки'], ['[data-quizset]','Проверь себя'], ['.sum','Итоги']
    ];
    const anchorNames=new Set();
    for(const [selector,label] of choices){
      const item=section.querySelector(selector)?.closest('[data-s]');
      if(!item || anchorNames.has(item)) continue;
      anchorNames.add(item);
      if(!item.id) item.id=section.id+'-'+selector.replace(/[^a-z-]/g,'');
      const link=document.createElement('a');
      link.href='#'+item.id;
      link.textContent=label;
      jump.append(link);
    }
    section.querySelector('.sec-head').after(jump);
  });

  function showPage(page) {
    selectedPage = page;
    sections.forEach(section => section.hidden = section !== page);
    toc.hidden = page !== toc;
    intro.hidden = page !== toc;
    results.hidden = true;
    empty.hidden = true;
    document.querySelectorAll('.chapter-pagination').forEach(nav => nav.hidden = false);
    document.title = page === toc ? baseTitle : page.querySelector('h2').textContent + ' — ' + baseTitle;
    mark(page.id);
    paintLine();
  }

  const clear=document.getElementById('clear');
  const line=document.querySelector('.reading-line');
  function paintLine(){
    const height=document.documentElement.scrollHeight-innerHeight;
    line.style.transform='scaleX('+(height>0 ? Math.min(1,Math.max(0,scrollY/height)) : 0)+')';
  }
  window.addEventListener('scroll',paintLine,{passive:true});
  new ResizeObserver(paintLine).observe(main);
  const compact=s=>s.replace(/\s+/g,' ').trim();
  const normalize=s=>compact(s).toLowerCase().replaceAll('ё','е');
  // Index the lessons once. Omit quiz answers, animation data and interface labels.
  const index=sections.map(section=>{
    const blocks=[section.querySelector('.sec-head'),...section.querySelectorAll('[data-s]:not(.sec-head)')];
    const items=blocks.filter(Boolean).map((node,n)=>{
      if(!node.id) node.id=section.id+'-part-'+n;
      const copy=node.cloneNode(true);
      copy.querySelectorAll('script,svg,.copy,.st-ctrl,.why,.opts,.attempt details').forEach(el=>el.remove());
      copy.querySelectorAll('h2,h3,h4,p,pre,li,td,dt,summary,.st-line').forEach(el=>el.append(' '));
      const text=compact(copy.textContent);
      return {node,text,key:normalize(text)};
    });
    return {section,items};
  });
  function makeSearchResult(section,item,term){
    const link=document.createElement('a');
    link.className='search-result';
    link.href='#'+item.node.id;
    const title=document.createElement('h3');
    title.textContent=section.querySelector('h2').textContent;
    const excerpt=document.createElement('p');
    const pos=item.key.indexOf(term);
    const start=Math.max(0,pos-54),end=pos+term.length;
    const mark=document.createElement('mark');
    mark.textContent=item.text.slice(pos,end);
    excerpt.append((start?'…':'')+item.text.slice(start,pos),mark,item.text.slice(end,end+105)+(item.text.length>end+105?'…':''));
    const action=document.createElement('span');
    action.textContent='К фрагменту →';
    link.append(title,excerpt,action);
    return link;
  }
  let savedScroll=0;
  function updateSearch() {
    const term=normalize(search.value);
    clear.hidden=!search.value;
    if(!term){
      const wasSearching=!results.hidden || !empty.hidden;
      resultsButton.hidden=true;
      status.textContent='';
      showPage(selectedPage);
      if(wasSearching) window.scrollTo(0,savedScroll);
      return;
    }
    if(results.hidden && empty.hidden) savedScroll=scrollY;
    const hits=[];
    for(const {section,items} of index){
      const item=items.find(i=>i.key.includes(term));
      if(item) hits.push(makeSearchResult(section,item,term));
      section.hidden=true;
    }
    resultList.replaceChildren(...hits);
    status.textContent=hits.length?'Найдено тем: '+hits.length:'Ничего не найдено';
    resultsButton.hidden=!hits.length;
    intro.hidden=toc.hidden=true;
    results.hidden=!hits.length;
    empty.hidden=!!hits.length;
    document.title='Поиск — '+baseTitle;
    mark('');
    current.textContent='Результаты поиска';
    window.scrollTo(0,0);
  }
  search.addEventListener('input',updateSearch);
  clear.addEventListener('click',()=>{clearSearch();search.focus()});
  search.addEventListener('keydown',e=>{
    if(e.key==='Escape' && search.value){e.stopPropagation();clearSearch()}
  });
  resultsButton.addEventListener('click', () => {
    setOpen(false, false);
    if (!results.hidden) focusTarget(results);
  });
  search.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !resultsButton.hidden) {
      event.preventDefault();
      resultsButton.click();
    }
  });

  function focusTarget(target) {
    for(let node=target;node;node=node.parentElement){
      if(node.tagName==='DETAILS') node.open=true;
    }
    target.setAttribute('tabindex', '-1');
    target.scrollIntoView({block: 'start', behavior: 'instant'});
    target.focus({preventScroll: true});
  }
  function clearSearch() {
    if (!search.value) return;
    search.value = '';
    search.dispatchEvent(new Event('input', {bubbles: true}));
  }
  function pageFor(target) {
    return target && (target.closest('section.sec') || target.closest('#toc'));
  }
  function hashTarget() {
    try {
      return document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      return null;
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (target === main) {
      focusTarget(main);
      return;
    }
    clearSearch();
    if (open) setOpen(false, false);
    const page = pageFor(target);
    if (page) showPage(page);
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    focusTarget(target);
  });

  window.addEventListener('hashchange', () => {
    clearSearch();
    if (open) setOpen(false, false);
    const target = hashTarget();
    showPage(pageFor(target) || toc);
    if (target) focusTarget(target);
    else window.scrollTo({top: 0, behavior: 'instant'});
  });
  document.body.classList.add('nav-ready');
  setOpen(false, false);
  showPage(pageFor(hashTarget()) || toc);
  if(hashTarget()) focusTarget(hashTarget());
  window.addEventListener('load', () => {
    const target = hashTarget();
    if (target && results.hidden && empty.hidden && !open && !scrollY) focusTarget(target);
  }, {once: true});
})();
