/* Маршрут, поиск, закладки и история чтения. */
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

  const current = document.querySelector('[data-current-topic]');
  const mobile = window.matchMedia('(max-width: 900px)');
  const main = document.getElementById('main');
  const intro = document.querySelector('.hero');
  const {get,put,byId,lessons,heading,compact,normalize,rank} = book;
  const baseTitle = document.title;
  const dialog = document.querySelector('#lookup');
  const results = byId('matches');
  const route = byId('route');
  const star = byId('star');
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
    course.moduleFor(id);
    const active = links.find(link => link.hash === '#' + id);
    current.textContent = active?.dataset.ch
      ? [...active.childNodes].map(node => node.textContent.trim()).filter(Boolean).join(' · ')
      : byId(id)?.querySelector('h2')?.textContent || 'Оглавление';
    if (!mobile.matches || open) revealCurrent();
  }

  function setOpen(value, restoreFocus = true) {
    open = value && mobile.matches;
    document.body.classList.toggle('menu-open', open);
    const collapsed = !mobile.matches && get('collapsed',false);
    document.body.classList.toggle('collapsed',collapsed);
    toggle.setAttribute('aria-expanded', String(mobile.matches ? open : !collapsed));
    backdrop.hidden = !open;
    sidebar.inert = collapsed || (mobile.matches && !open);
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

  toggle.addEventListener('click', () => {
    if (!mobile.matches) put('collapsed',!document.body.classList.contains('collapsed'));
    setOpen(!open);
    revealCurrent();
  });
  close.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
    if (event.key === 'Tab') {
      const focusable = [...sidebar.querySelectorAll('a[href],button,input,summary')]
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
  });

  function showPage(page) {
    selectedPage = page;
    sections.forEach(section => section.hidden = section !== page);
    toc.hidden = page !== toc;
    intro.hidden = page !== toc;
    preparePage(page);
    updateSteps(page);
    document.querySelector('.reference-nav').hidden=page!==toc&&!page.matches('.reference');
    document.querySelectorAll('.reference-nav a').forEach(a=>{
      if(a.hash==='#'+page.id) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    document.title = page === toc ? baseTitle : page.querySelector('h2').textContent + ' — ' + baseTitle;
    mark(page.id);
  }

  const aliases = new Map([...document.querySelectorAll('[data-old]')].map(el=>[el.dataset.old,el]));
  document.querySelectorAll('#ch17 [data-s]').forEach((el,i)=>{ if (!el.id) el.id='ch17-part-'+i; });
  const resolve = id => byId(id) || aliases.get(id);
  const line = document.querySelector('.reading-line');
  let explicitStep;
  let steps = [], starred = new Set(get('stars',[])), place = get('place',null);
  let path;
  const picker=route.parentElement;
  function updateSteps(page) {
    path=lessons.includes(page)?course.initPath(page):null;
    steps=path?[page,...path.nodes]:[];
    picker.hidden=star.parentElement.hidden=!path;
    if(path) path.nav.append(picker);
    else document.body.append(picker);
    route.replaceChildren(...steps.map((node,i)=>new Option(i ? i+'. '+heading(node) : 'Маршрут',node.id)));
  }
  function paintStar() {
    const on = starred.has(route.value);
    star.setAttribute('aria-pressed',String(on));
    star.textContent=on?'★':'☆';
  }
  function paintLine(){
    const height=document.documentElement.scrollHeight-innerHeight;
    line.style.transform='scaleX('+(height>0 ? Math.min(1,Math.max(0,scrollY/height)) : 0)+')';
    if (!steps.length) return;
    const top = header.offsetHeight+path.nav.offsetHeight+24;
    const chosen = steps.indexOf(explicitStep);
    const rect = explicitStep?.getBoundingClientRect();
    if (chosen > 0 && rect.bottom>top && (rect.top<=top || scrollY>=height-1)) {
      route.selectedIndex=chosen;
    } else {
      explicitStep=null;
      route.selectedIndex=scrollY>=height-1 ? steps.length-1 :
        Math.max(0,steps.findLastIndex(node=>node.getBoundingClientRect().top<=top));
    }
    const n=route.selectedIndex;
    const stage=path.stages.findLast(s=>s.start<Math.max(1,n));
    if(!stage.a.hasAttribute('aria-current')){
      path.strip.querySelector('[aria-current]')?.removeAttribute('aria-current');
      stage.a.setAttribute('aria-current','step');
      const dx=stage.a.getBoundingClientRect().left-path.strip.getBoundingClientRect().left;
      if(dx<0||dx+stage.a.offsetWidth>path.strip.clientWidth)
        path.strip.scrollLeft+=dx-(path.strip.clientWidth-stage.a.offsetWidth)/2;
    }
    const label=n?'Шаг '+n+'/'+(steps.length-1):'Все шаги';
    if(picker.firstElementChild.textContent!==label) picker.firstElementChild.textContent=label;
    picker.title=route.selectedOptions[0].text;
    paintStar();
  }
  function bookmarks(){
    const box = byId('saved');
    box.hidden = !starred.size && location.hash!=='#saved';
    const links = [];
    for (const id of starred) {
      const target = resolve(id);
      if (!target) continue;
      const a = document.createElement('a');
      a.href = '#' + id;
      a.textContent = target.closest('.sec').dataset.c+' · '+heading(target);
      links.push(a);
    }

    box.lastElementChild.replaceChildren(...(links.length ? links : ['Отметь звёздочкой шаг в верхней панели главы.']));
  }
  star.onclick=()=>{
    if (starred.has(route.value)) starred.delete(route.value);
    else starred.add(route.value);
    put('stars',[...starred]);
    paintStar();
    bookmarks();
  };
  route.onchange=()=>go(route.value);
  let frame,saveTimer;
  function remember() {
    if (!selectedPage.dataset.c) return;
    let step;
    if (path) {
      paintLine();
      step = resolve(route.value);
    } else {
      // У проекта своя навигация. Запоминаем существующую карточку, не добавляя панель этапов.
      const top = header.offsetHeight + 24;
      step = [...selectedPage.querySelectorAll('[data-s]')].findLast(node=>node.getBoundingClientRect().top<=top);
    }
    step ||= selectedPage;
    place = {id:step.id, offset:step.getBoundingClientRect().top};
    put('place',place);
  }
  function resumeLink() {
    let link = byId('place');
    if (!place || !resolve(place.id)) return;
    if (!link) {
      link = document.createElement('a');
      link.id = 'place';
      byId('resume').after(link);
    }
    link.href = '#'+place.id;
    const step=resolve(place.id);
    const chapter=step.closest('.sec');
    course.moduleFor(chapter.id);
    link.textContent='Продолжить · глава '+chapter.dataset.c+' →';
    byId('resume').hidden=true;
    byId('last-step').hidden=false;
    byId('last-step').textContent='Место чтения · '+heading(step);
  }
  window.addEventListener('scroll',()=>{
    if (!frame) frame=requestAnimationFrame(()=>{frame=null;paintLine()});
    clearTimeout(saveTimer);
    saveTimer=setTimeout(remember,200);
  },{passive:true});
  new ResizeObserver(paintLine).observe(main);

  // Поисковый индекс строится при первом обращении. Не включаем ответы и скрытые решения.
  let index;
  function buildIndex() {
    return sections.flatMap(page=>{
      const group=page.dataset.c?'lesson':page.id;
      const blocks=[...page.querySelectorAll('.sec-head,[data-s]')];
      return blocks.filter(el=>el.id && !el.matches('[data-quizset],#city-solution,[data-fixes]') &&
        !el.querySelector('[data-fixes]')).map(node=>{
        const copy=node.cloneNode(true);
        copy.querySelectorAll('script,svg,.code-tools,.st-ctrl,.why,.opts,details:not(.theory,.case-body),.st-note,.st-side,.mini,.hint,.experiment,button').forEach(el=>el.remove());
        const data=node.querySelector('.stepper script');
        if(data) copy.append(' '+JSON.parse(data.textContent).code.join(' '));
        copy.querySelectorAll('h2,h3,h4,p,pre,li,td,.st-line,small').forEach(el=>el.append(' '));
        copy.querySelectorAll('.n,.st-code,.back-to-lesson').forEach(el=>el.remove());
        const text=compact(copy.textContent);
        const label=heading(node);
        return {node,group,label,chapter:page.querySelector('h2').textContent,
          title:normalize(label),text,key:normalize(text)};
      });
    });
  }
  const scope=byId('scope'), clear=byId('clear');
  let timer;
  function updateSearch() {
    clearTimeout(timer);
    clear.hidden=!search.value;
    const term=normalize(search.value);
    results.replaceChildren();
    if (!term) {
      status.textContent='Быстрый переход';
      const targets={lesson:['ch1','ch8-range','ch14-start'],words:['words','words-print','words-find'],fix:['fix','fix-zero','fix-pen'],keys:['keys','keys-run','keys-terminal']};
      for(const id of targets[scope.value]||['words','fix','keys-run','ch8-range','turtle-help']){
        const a=document.createElement('a');
        a.href='#'+id;
        a.className='search-result quick';
        a.textContent=heading(byId(id));
        results.append(a);
      }
      return;
    }
    index ??= buildIndex();
    const hits=[];
    for (const item of index) {
      if (scope.value && item.group!==scope.value) continue;
      const score=rank(item,term);
      if (isFinite(score)) hits.push({item,score});
    }
    hits.sort((a,b)=>a.score-b.score || (a.item.group==='lesson')-(b.item.group==='lesson'));
    status.textContent=hits.length?'Найдено: '+hits.length:'Ничего не найдено. Попробуй другое слово или раздел.';
    let shown=0;
    function more() {
      const chunk=document.createDocumentFragment();
      for(const {item} of hits.slice(shown,shown+24)) {
        const a=document.createElement('a');
        a.href='#'+item.node.id;
        a.className='search-result';
        const title=document.createElement('h3'), context=document.createElement('p'), origin=document.createElement('span');
        handbookSearch.emphasize(title,item.label,term);
        origin.textContent=item.chapter;
        const snippet=item.text.replace(item.label,'').trim();
        handbookSearch.emphasize(context,snippet,term,true);
        a.append(origin,title,context);
        chunk.append(a);
      }
      shown+=24;
      if (shown<hits.length) {
        const button=document.createElement('button');
        button.className='btn';
        button.textContent='Ещё результаты';
        button.onclick=()=>{const last=button.previousSibling;button.remove();more();last.nextSibling.focus()};
        chunk.append(button);
      }
      results.append(chunk);
    }
    more();
  }
  function find() {
    if(open) setOpen(false);
    if(!dialog.open) dialog.showModal();
    updateSearch();
    search.focus();
    search.select();
  }
  document.querySelector('.open-search').onclick=find;
  byId('close-search').onclick=()=>dialog.close();
  search.oninput=()=>{clearTimeout(timer);timer=setTimeout(updateSearch,80)};
  scope.onchange=updateSearch;
  clear.onclick=()=>{search.value='';updateSearch();search.focus()};
  document.addEventListener('keydown',event=>{
    if ((event.ctrlKey||event.metaKey)&&event.code==='KeyK'&&!event.target.closest('input,textarea,select,[contenteditable]')) {
      event.preventDefault();
      find();
    } else if(dialog.open && event.target.closest('.search-result') && ['ArrowUp','ArrowDown'].includes(event.key)){
      event.preventDefault();
      const a=event.target.closest('a');
      const next=event.key==='ArrowDown'?a.nextElementSibling:a.previousElementSibling;
      (next||search).focus();
    } else if(dialog.open && event.target===search) {
      if(event.key==='Escape' && search.value){event.preventDefault();clear.click()}
      if(event.key==='Enter'||event.key==='ArrowDown'){
        event.preventDefault();
        updateSearch();
        if(event.key==='Enter') results.querySelector('a')?.click();
        else results.querySelector('a')?.focus();
      }
    }
  });

  history.scrollRestoration='manual';
  function snapshot(){
    const filter=selectedPage.matches('.reference') ?
      [...selectedPage.querySelectorAll('.filters input,.filters select')].map(el=>el.value) : null;
    const state={...history.state,y:scrollY,filter,query:dialog.open?[search.value,scope.value,dialog.scrollTop]:null,
      focus:document.activeElement.closest('.gloss')?.id};
    history.replaceState(state,'');
  }
  function focusTarget(target){
    for(let el=target;el;el=el.parentElement) if(el.tagName==='DETAILS') el.open=true;
    if (!target.matches('a,button,input,select')) target.tabIndex=-1;
    target.focus({preventScroll:true});
  }
  function display(state) {
    if(dialog.open) dialog.close();
    if(open) setOpen(false,false);
    let id;
    try { id=decodeURIComponent(location.hash.slice(1)); } catch {}
    const target=resolve(id) || toc;
    const page=target.closest('section.sec') || toc;
    if(page===toc) {resumeLink();bookmarks()}
    page.restoreFilter?.(state?.filter,target);
    explicitStep=target.closest("[data-s]");
    showPage(page);
    const ref=target.closest('.reference article');
    const focus=byId(state?.focus)||target;
    if(state?.y==null) {
      target.querySelector(':scope > .theory, :scope > .case-body')?.setAttribute('open','');
    }
    document.querySelector('.back-to-lesson')?.remove();
    if (ref && state?.back) {
      const back=document.createElement('button');
      back.className='btn back-to-lesson';
      back.textContent='← Вернуться к тексту';
      back.onclick=()=>history.back();
      ref.prepend(back);
    }
    if(id || state?.focus) focusTarget(focus);
    if (state?.y!=null) window.scrollTo(0,state.y);
    else if (state?.offset!=null) window.scrollBy(0,target.getBoundingClientRect().top-state.offset);
    else if(target===page) window.scrollTo(0,0);
    else target.scrollIntoView({block:'start',behavior:'instant'});
    paintLine();
    if(state?.query){
      [search.value,scope.value]=state.query;
      find();
      dialog.scrollTop=state.query[2];
    }
  }
  function go(id,resume=false){
    const target=resolve(id);
    if(!target) return;
    if(target===main){focusTarget(main);return}
    remember();
    snapshot();
    const state={back:!!(target.closest('.reference article') && lessons.includes(selectedPage) && !dialog.open)};
    if(resume) state.offset=place.offset;
    if(location.hash!=='#'+id || dialog.open) history.pushState(state,'','#'+id);
    else history.replaceState(state,'');
    display(state);
  }
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href^="#"]');
    if(!a||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    go(a.hash.slice(1),a.id==='place');
  });
  window.addEventListener('popstate',event=>display(event.state));
  main.addEventListener('toggle',()=>{if(path)paintLine()},true);
  window.addEventListener('pagehide',()=>{remember();snapshot()});
  document.body.classList.add('nav-ready');
  setOpen(false,false);
  bookmarks();
  display(history.state);
  const initialHash=location.hash;
  // При прямой ссылке загрузка шрифтов и иллюстраций может изменить высоту предыдущих блоков.
  const initialY=scrollY;
  document.fonts.ready.then(()=>{
    if (location.hash!==initialHash || !initialHash || Math.abs(scrollY-initialY)>120 || history.state?.y!=null) return;
    const target=resolve(initialHash.slice(1));
    if(target && target!==selectedPage) target.scrollIntoView({block:'start'});
  });
})();
