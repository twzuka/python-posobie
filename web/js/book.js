/* Общая оболочка. Обычные скрипты работают и с file://, и в подкаталоге Pages. */
(() => {
  'use strict';
  const {pages, modules, graduation, owners, aliases} = BookData;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const byId = id => document.getElementById(id);
  const E = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const paths = {
    menu:'M3 5h18M3 12h18M3 19h18', x:'M5 5l14 14M5 19 19 5',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    right:'M8.5 5 15.5 12 8.5 19', arrow:'M3 12h18m-7-7 7 7-7 7', back:'M21 12H3m7-7-7 7 7 7',
    cap:'M2 9 12 4l10 5-10 5L2 9Z M6 11v5c3 3 9 3 12 0v-5 M22 9v7',
    home:'M2.5 11 12 3l9.5 8M5 9v12h5v-7h4v7h5V9',
    theme:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 3a9 9 0 0 0 0 18Z',
    snow:'M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l4-1-1-4M20 13l-4 1 1 4M4 13l4 1-1 4M20 11l-4-1 1-4',
    words:'M12 6C8 3 5 4 2 4v15c3 0 6-1 10 2 4-3 7-2 10-2V4c-3 0-6-1-10 2Zm0 0v15',
    fix:'M12 3 1.8 21h20.4L12 3Zm0 6v5m0 3v.4',
    history:'M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5m4-1v5l3 2',
    copy:'M9 9h11v12H9zM15 6V3H4v12h2', check:'M4 12l5 5L20 6',
    link:'M9 15l6-6M7.5 10 5 12.5a4.6 4.6 0 0 0 6.5 6.5l2.5-2.5M10 7.5 12.5 5a4.6 4.6 0 0 1 6.5 6.5L16.5 14'
  };
  const icon = name => `<svg class="icon i-${name}" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/>${name==='theme'?'<path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>':''}</svg>`;
  $$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
  BookExamples.setup({icon, E});
  const {codeBlock, renderExample} = BookExamples;
  // The old navigation exposed #saved outside the chapter address map.
  owners.saved='home';
  function legacy(key) {
    try{
      const raw=localStorage.getItem('py-'+key);
      return raw && raw.length<=131072 ? JSON.parse(raw) : null;
    }catch(_){return null}
  }
  const lessons = [...modules.flatMap(m => m.lessons), graduation];
  // A title alone should never replace the reader's last explanation.
  const readable = id => id==='ch17'||(lessons.includes(id)&&pages[id].sections.length>0);
  const listedRefs = ['words','fix'];
  const refs = [...listedRefs,'keys']; // Сохраняем прямой вход по старым ссылкам.
  const winter = {id:'ch17',title:'Новогодний город',sections:WinterBook.sections};
  const main = $('#text'), toc = $('#toc'), drawer = $('#drawer'), menu = $('.button-menu');
  const dialog = $('#lookup'), input = $('#query'), results = $('#results'), meaning = $('#meaning');
  const narrow = matchMedia('(max-width: 930px)');
  const get = key => {try {return localStorage.getItem('python-book:'+key)} catch(_) {return null}};
  const save = (key,val) => {try {localStorage.setItem('python-book:'+key, val)} catch(_) {}};
  const theme = () => document.documentElement.dataset.theme;
  function setTheme(t) {
    document.documentElement.dataset.theme=t;
    const label=t==='dark'?'Включить светлую тему':'Включить тёмную тему';
    $('.theme').setAttribute('aria-label','Тема. '+label);
    $('.theme').title = label;
    $$('[data-art]').forEach(img => {
      const src=img.getAttribute('src');
      const next=src.replace(/^assets\/map\/(light|dark)\//,'assets/map/'+t+'/');
      if(next!==src) img.setAttribute('src',next);
    });
  }
  $('.theme').onclick = () => {setTheme(theme()==='light'?'dark':'light');save('theme',theme())};
  setTheme(theme());
  if (/Mac/i.test(navigator.platform)) $('kbd').dataset.keys='⌘ K';

  function art(n, size='scene', hint='') {
    const small=size==='icon', folder=n>=6||(small&&n===5)?'':theme()+'/';
    return `<img class="art ${size}" data-art alt="${E(hint)}" width="${small?48:480}" height="${small?48:288}" src="assets/map/${folder}0${n}-${size}.svg">`;
  }
  const alt = [
    'Вычисление print(7 * 2) даёт 14.',
    'Условие определяет, нужно ли ещё одно повторение.',
    'Одна функция обрабатывает разные входные данные.',
    'Черепашка рисует, меняя направление движения.',
    'У двух черепашек свои цвет и положение.'
  ];
  const plural = new Intl.PluralRules('ru');
  const count = n => n + ' ' + ({one:'урок',few:'урока',many:'уроков'}[plural.select(n)]||'уроков');
  const partTitle = m => `Модуль ${m.n} <span aria-hidden="true">·</span> ${E(m.title)}`;
  const getPage = id => pages[id] || (id==='ch17'?winter:modules.find(m=>m.id===id));
  const heading = id => getPage(id)?.title || 'Содержание';
  const destination = key => {
    if(typeof key!=='string'||!/^[a-zA-Z0-9_/-]{1,128}$/.test(key)) return null;
    const aid = Object.hasOwn(aliases,key) ? aliases[key] : key;
    return Object.hasOwn(owners,aid) ? {id:aid,pid:owners[aid]} : null;
  };
  function decode(h) {
    if(h.length>512)return '?';
    try{return decodeURIComponent(h)}catch(_){return '?'}
  }
  let current = '', lastAnchor = '', activeSection = '', stops=[], cleanup=[], navVersion=0;
  let requestedPosition=null, aligned=true, readerAction=0, settle=null;
  function unpin(){
    settle?.disconnect();
    settle=null;
  }
  for(const type of ['wheel','touchmove','pointerdown','keydown']){
    addEventListener(type,()=>{readerAction++;unpin()},{passive:true,capture:true});
  }
  const sectionList = p => p.sections.filter(x=>x.level!==3);
  function tocLink(id, label, cls='', prefix='') {
    return `<a href="#${id}" class="${cls}"${current===id?' aria-current="page"':''}>${prefix}<span>${E(label)}</span></a>`;
  }
  const sectionLinks = p => sectionList(p).map((s,i)=>
    tocLink(s.id,(p.m?(i+1)+'. ':'')+s.title,'part')).join('');
  function tocEntry(id) {
    const p=pages[id];
    const link=id===graduation?tocLink(id,p.title,'grad-link',icon('cap')):
      p.m?tocLink(id,p.title):tocLink(id,p.title,'ref-link',icon(id));
    return link+(current===id&&p.sections.length?`<div class="parts">${sectionLinks(p)}</div>`:'');
  }
  function tocGroup(p) {
    const special=p===winter, key='toc-'+p.id;
    const open=current===p.id||(!special&&pages[current]?.m===p.n);
    const label=special?'Разделы главы «'+p.title+'»':'Уроки модуля «'+p.title+'»';
    return `<div class="group ${special?'rail-group':'mod-'+p.n}">
      <div class="group-head">
        ${tocLink(p.id,p.title,special?'special-link':'module-link',special?icon('snow'):art(p.n,'icon'))}
        <button type="button" class="toc-toggle" aria-label="${E(label)}" aria-expanded="${open}" aria-controls="${key}">${icon('right')}</button>
      </div>
      <div id="${key}" class="${special?'parts':'chapters'}"${open?'':' hidden'}>
        ${special?sectionLinks(p):p.lessons.map(tocEntry).join('')}
      </div></div>`;
  }
  function expand(button, open) {
    // Only the lesson lists share an accordion. The winter outline is independent.
    if(open && button.closest('.modules')) {
      for(const other of $$('.modules .toc-toggle[aria-expanded="true"]',toc))
        if(other!==button) expand(other,false);
    }
    button.setAttribute('aria-expanded',String(open));
    byId(button.getAttribute('aria-controls')).hidden=!open;
  }
  toc.addEventListener('click',event=>{
    const button=event.target.closest('.toc-toggle');
    if(!button)return;
    const open=button.getAttribute('aria-expanded')!=='true';
    expand(button,open);
    // Closing a long list above this button can move the focused group out of view.
    exposeInToc(true,open?byId(button.getAttribute('aria-controls')).firstElementChild:button);
  });
  function renderToc() {
    toc.innerHTML = `<div class="toc-label">Оглавление</div>
      ${tocLink('home','Главная','toc-home',icon('home'))}
      <div class="modules">${modules.map(tocGroup).join('')}</div>
      <div class="rail-group" role="group" aria-label="Выпускной">${tocEntry(graduation)}</div>
      ${tocGroup(winter)}
      <div class="rail-group refs"><div class="toc-label">Справочник</div>
      ${listedRefs.map(tocEntry).join('')}</div>`;
  }
  function exposeInToc(force=false,target=null) {
    const active = target||$('[aria-current="location"]',toc)||$('[aria-current="page"]',toc);
    if(!active||!toc.clientHeight||(!force&&toc.matches(':focus-within,:hover')))return;
    const head=active.closest('.group')?.querySelector('.group-head');
    const item=active.closest('[hidden]')?head:active;
    const rail=toc.getBoundingClientRect(), pos=item.getBoundingClientRect();
    if(!pos.height)return;
    // When space permits, keep both the group control and the current part in view.
    const top=head?.getBoundingClientRect().top;
    if(force && head && pos.bottom-top<=toc.clientHeight-12) {
      if(top<rail.top+6||pos.bottom>rail.bottom-6)toc.scrollTop+=top-rail.top-6;
    } else if(pos.top<rail.top+6||pos.bottom>rail.bottom-6) {
      toc.scrollTop+=pos.top-rail.top-toc.clientHeight*.34;
    }
  }
  function drawerLayout() {
    if(narrow.matches) drawer.append(toc);
    else {
      if(drawer.open) {drawer.close(); $('.brand').focus({preventScroll:true})}
      $('.rail').append(toc);exposeInToc(true);
    }
  }
  narrow.addEventListener('change',drawerLayout);
  drawerLayout();
  menu.onclick = () => {drawer.showModal();menu.setAttribute('aria-expanded','true');exposeInToc(true)};
  drawer.addEventListener('close',()=>menu.setAttribute('aria-expanded','false'));
  $$('dialog').forEach(d=>{
    $$('.close,.return',d).forEach(b=>b.onclick=()=>d.close());
    d.addEventListener('keydown',ev=>{
      if(ev.key!=='Tab'||ev.altKey||ev.ctrlKey||ev.metaKey)return;
      const targets=$$('a[href],button:not(:disabled),input,summary',d).filter(el=>el.getClientRects().length&&el.checkVisibility?.()!==false);
      const first=targets[0],last=targets.at(-1);
      if(ev.shiftKey?document.activeElement===first:document.activeElement===last){
        ev.preventDefault();(ev.shiftKey?last:first).focus();
      }
    });
    d.addEventListener('click',ev=>{
      if(ev.target!==d) return;
      const r=d.getBoundingClientRect();
      if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)d.close();
    });
  });
  function resume() {
    const target = [get('place'),legacy('place')?.id].map(destination)
      .find(v=>v&&readable(v.pid));
    if(!target) return '';
    const p=getPage(target.pid), title=p.sections.find(s=>s.id===target.id)?.title;
    return `<a class="resume" href="#${target.id}">${icon('history')}<span>Продолжить чтение <b>${E(p.title)}${title?' · '+E(title):''}</b></span>${icon('arrow')}</a>`;
  }
  function oldLinks() {
    const raw=legacy('stars');
    const seen=new Set(), saved=[];
    for(const value of Array.isArray(raw)?raw:[]) {
      if(typeof value!=='string')continue;
      const target=destination(value);
      if(!target||seen.has(target.id)||target.pid==='home')continue;
      if(target.pid==='keys'&&location.hash!=='#saved')continue;
      const p=getPage(target.pid);
      if(!p) continue;
      const section=p.sections?.find(s=>s.id===target.id);
      saved.push(tocLink(target.id,p.title+(section?' · '+section.title:'')));
      seen.add(target.id);
    }
    if(!saved.length&&decode(location.hash.slice(1))!=='saved')return '';
    return `<section class="old-links"><h2 id="saved" tabindex="-1">Закладки</h2>${saved.join('')||'<p>В этом браузере нет прежних закладок. Нужный раздел можно найти через поиск по книге.</p>'}</section>`;
  }
  function pythonCover() {
    return `<svg class="python-cover" aria-hidden="true" viewBox="0 0 440 278" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="py-case" x2="0.2" y2="1"><stop stop-color="#afacff"/><stop offset="1" stop-color="#7360dd"/></linearGradient>
        <linearGradient id="py-skin" x2="0.3" y2="1"><stop stop-color="#61d8ff"/><stop offset=".6" stop-color="#399bf5"/><stop offset="1" stop-color="#4264d9"/></linearGradient>
        <path id="py-spark" d="M0-13Q1-1 12 0Q1 2 0 13Q-2 2-12 0Q-1-1 0-13"/>
      </defs>
      <path fill="var(--soft)" d="M42 152C20 88 136 26 243 28c113 2 187 42 166 122-23 86-132 109-240 92C93 230 56 202 42 152Z"/>
      <ellipse cx="223" cy="245" rx="157" ry="13" fill="var(--soft)"/>
      <path d="M48 181C-27 112 346-4 389 47c49 57-257 216-334 154" stroke="var(--accent)" stroke-dasharray="4 7" opacity=".6" stroke-width="1.8"/>
      <use href="#py-spark" x="82" y="48" fill="#ffb623"/><use href="#py-spark" x="403" y="173" fill="#ffac28"/>
      <use href="#py-spark" x="239" y="28" fill="#39cdb4"/><use href="#py-spark" x="37" y="111" fill="#35c7ad"/>
      <g stroke="#3d328b" stroke-width="3">
        <g transform="rotate(-5 204 148)">
          <rect x="88" y="65" width="224" height="143" rx="15" fill="url(#py-case)"/>
          <rect x="96" y="65" width="220" height="143" rx="14" fill="#d2d1ff"/>
          <rect x="107" y="76" width="198" height="120" rx="7" fill="var(--bg)"/>
          <path d="M108 98H304" stroke="#938fe1" stroke-width="2"/>
          <g stroke="none"><circle cx="120" cy="87" r="4" fill="#ff7c7b"/><circle cx="133" cy="87" r="4" fill="#ffbd34"/><circle cx="146" cy="87" r="4" fill="#34c697"/></g>
          <g font-family="JetBrains Mono,monospace" font-size="20" font-weight="700" stroke="none">
            <text x="122" y="136" fill="var(--ink)"><tspan fill="var(--accent)">print</tspan>(<tspan fill="var(--orange)">7</tspan> * <tspan fill="var(--orange)">2</tspan>)</text>
            <text x="122" y="173" fill="var(--teal)">14</text>
          </g>
          <path d="M156 174h12" stroke="var(--teal)"/>
          <path d="M88 202h226l42 22v7q0 7-10 7H133q-7 0-14-5L88 210Z" fill="#7260da"/>
          <path d="M88 202h226l42 22H119Z" fill="#c9c9ff"/>
          <path d="M129 209h148m-137 6h146" stroke="#8276da" stroke-width="4" stroke-dasharray="9 5"/>
        </g>
        <g transform="rotate(-16 63 90)">
          <rect x="31" y="67" width="62" height="45" rx="11" fill="#6c49dd"/>
          <path d="m52 82-10 8 10 7m20-15 10 8-10 7m-7-19-7 23" stroke="white" stroke-width="4"/>
        </g>
        <g transform="translate(30 0)">
        <path d="M284 231Q223 258 173 232q-10-5-4-7c25 1 67 1 94-17" fill="#4387ed"/>
        <path d="M313 111c-49 72 45 67 17 106" stroke-width="46"/>
        <path d="M313 111c-49 72 45 67 17 106" stroke="#4381ea" stroke-width="40"/>
        <path d="M306 128c-18 42 53 59 22 85" stroke="#ffe070" stroke-width="16"/>
        <path d="M371 191c34 5 18 47-15 51-39 6-98 7-118-10-31-29 7-48 38-48 35 0 63 23 95 7Z" fill="url(#py-skin)"/>
        <path d="M260 203q37-1 69 10t48-1" stroke="#314eb9" stroke-width="4"/>
        <path d="M260 221q44 15 95 6" stroke="#8cdcfe" stroke-width="5"/>
        <path d="M302 130c-32 4-48-4-47-23 1-16 17-19 30-27 9-29 53-36 71-15 24 30 4 66-35 69Z" fill="url(#py-skin)"/>
        <path d="M257 112q4 26 60 19c13-2 21-10 24-20-15-2-22 8-42 8-17 0-29-8-42-7Z" fill="#ffe087" stroke="none"/>
        <path d="M256 110q34 19 66 4"/>
        <path d="M267 116l-16 6-9-2m9 2-4 7" stroke="#d94664" stroke-width="3.5"/>
        <ellipse cx="315" cy="88" rx="12" ry="15" fill="#fff"/>
        <ellipse cx="312" cy="90" rx="7" ry="10" fill="#292361" stroke="none"/>
        <circle cx="314" cy="85" r="3" fill="white" stroke="none"/><circle cx="269" cy="102" r="2.6" fill="#302b6b" stroke="none"/>
        <path d="M307 66q8-6 17-1"/><path d="M333 105h6" stroke="#ffaba4" stroke-width="6"/>
        <g fill="#ffcc4c" stroke="none"><circle cx="348" cy="84" r="5"/><circle cx="352" cy="97" r="3"/><circle cx="337" cy="176" r="5"/><circle cx="330" cy="165" r="3"/></g>
      </g>
      </g>
      <use href="#py-spark" x="400" y="121" fill="var(--accent)"/><use href="#py-spark" x="73" y="222" fill="#ffb623"/>
      <g fill="#3ccfb0"><circle cx="54" cy="151" r="6"/><circle cx="385" cy="78" r="4"/></g>
    </svg>`;
  }
  function home() {
    const picks=[
      ['ch7','Теория',2],
      ['ch10','Разбор примеров',3],
      ['ch14','Графика',4],
      ['ch17','Новогодняя глава',1]
    ];
    return `<article id="home" class="map">
      <div class="book-intro">
        <div><div class="kicker">Программирование на Python</div>
        <h1>Содержание</h1>
        <p>Как повторить команду, нарисовать узор или создать свою игру? Выбери тему и посмотри, как работает код.</p></div>
        ${pythonCover()}
      </div>
      ${resume()}
      <h2>Главы для чтения</h2>
      <div class="shelf">${picks.map(([id,label,n])=>`<a href="#${id}" class="pick mod-${n}${id==='ch17'?' winter-link':''}">
        ${id==='ch17'?'<img class="winter-cover" src="assets/winter-city/city.png" width="800" height="800" alt="">':art(n)}
        <span><small>${label}</small><strong>${E(heading(id))}</strong></span>${icon('arrow')}</a>`).join('')}</div>
      <h2>Все занятия</h2>
      <div class="catalog">${modules.map(m=>`<section class="mod-${m.n}">
        <h3><a href="#${m.id}" class="map-row mod-${m.n}">${art(m.n,'icon')}<span>${E(m.title)}</span></a></h3>
        <ol>${m.lessons.map((id,i)=>`<li><a href="#${id}"><span aria-hidden="true">${i+1}</span>${E(heading(id))}${icon('arrow')}</a></li>`).join('')}</ol>
      </section>`).join('')}
      <section class="mod-1"><h3>${icon('cap')}Другие главы</h3>
        <ul><li><a class="grad-link" href="#${graduation}">${icon('cap')}${E(heading(graduation))}${icon('arrow')}</a></li>
        <li><a href="#ch17">${icon('snow')}${E(winter.title)}${icon('arrow')}</a></li></ul>
      </section></div>
      ${oldLinks()}
      <a class="map-top" href="#home">${icon('arrow')}К началу</a>
    </article>`;
  }
  function modulePage(m) {
    return `<article id="${m.id}" class="module mod-${m.n}">
      <div class="cover"><div><a class="kicker" href="#home">Содержание</a> <span class="kicker">· Модуль ${m.n}</span>
      <h1>${E(m.title)}</h1>${m.desc?`<p>${E(m.desc)}</p>`:''}</div>
      ${art(m.n,'scene',alt[m.n-1])}</div>
      <h2>Уроки модуля</h2>
      <ol class="lesson-list">${m.lessons.map((id,i)=>`<li><a href="#${id}"><span class="num">${i+1}</span>
        <span><b>${E(pages[id].title)}</b>${pages[id].task?`<span>${E(pages[id].task)}</span>`:''}</span>${icon('arrow')}</a></li>`).join('')}</ol>
      ${neighbors(modules.map(x=>x.id),m.id)}
    </article>`;
  }
  function neighbors(order,id) {
    const i=order.indexOf(id);
    const next = order[i+1],prev = order[i-1], type=id.startsWith('module')?'модуль':'урок';
    return `<nav class="pager" aria-label="Листать книгу">
      <a href="#${prev||'home'}">${icon('back')}<span>${prev?'Предыдущий '+type:'К началу'}<b>${E(heading(prev))}</b></span></a>
      <a href="#${next||'home'}"><span>${next?'Следующий '+type:'К началу'}<b>${E(heading(next))}</b></span>${icon('arrow')}</a></nav>`;
  }
  function sectionHTML(s,i,p) {
    const tag=s.level===3?'h3':'h2';
    let out=`<section class="${s.level===3?'entry':'chapter-section'}">
      <${tag} id="${s.id}" tabindex="-1">${p.m?`<span class="ordinal">${i+1}.</span>`:''}${E(s.title)}<a class="permalink" href="#${s.id}" aria-label="Ссылка на раздел «${E(s.title)}»">${icon('link')}</a></${tag}>`;
    for (const part of s.blocks) out+=typeof part==='string'?part:renderExample(part);
    return out+'</section>';
  }
  function chapter(p) {
    if(!p.sections.length) {
      return `<article class="lesson" id="${p.id}"><h1>${E(p.title)}</h1>${neighbors(lessons,p.id)}</article>`;
    }
    const m=modules[p.m-1];
    const lesson=lessons.includes(p.id);
    const lead=m?`<a class="kicker" href="#${m.id}">${partTitle(m)}</a>`:
      lesson?'<a class="kicker" href="#home">Выпускной</a>':'<span class="kicker">Справочник</span>';
    const picture = m ? BookExamples.lead(p.id,art(m.n)) : '';
    return `<article class="${m?'lesson mod-'+m.n:lesson?'lesson':'reference'}" id="${p.id}">
      <div class="intro"><div>${lead}<h1>${E(p.title)}</h1>${p.intro.join('')}</div>${picture}</div>
      ${p.sections.map((s,i)=>sectionHTML(s,i,p)).join('')}
      ${lesson?neighbors(lessons,p.id):`<a class="ref-top" href="#${p.id}">К началу справочника ↑</a>`}
    </article>`;
  }

  let search;
  function searchNow() {
    const q=input.value.slice(-8192).trim(), count=$('#count');
    results.scrollTop=0;
    if(!q){
      count.textContent='Например, «как повторить 5 раз» или «NameError».';
      results.innerHTML=listedRefs.map(id=>`<a href="#${id}">${icon(id)}<b>${E(pages[id].title)}</b></a>`).join('');
      return;
    }
    if(!search)search=BookSearch.create(BookSearch.records(BookData).concat(WinterBook.records()));
    const ranked=search(q,8);
    // A precise answer should not be followed by distant mentions in the book.
    const first=ranked[0]?.score || 0;
    const found=ranked.filter(hit=>hit.score>=(first>1000?410:.60*first));
    count.textContent=found.length ? `Подходящие разделы · ${found.length}` : 'Ничего не найдено. Попробуй другое слово или короткую фразу.';
    results.innerHTML=found.map(hit=>{
      const page=getPage(owners[hit.id]), prefix=page?.m?'Модуль '+page.m:'';
      const context=[prefix,hit.chapter===hit.title?'':hit.chapter].filter(Boolean).join(' · ');
      return `<a href="#${E(hit.id)}"><span><b>${E(hit.title)}</b>${context?`<small>${E(context)}</small>`:''}</span>${icon('arrow')}</a>`;
    }).join('');
  }
  function openSearch() {
    if(dialog.open) {input.focus();input.select();return}
    $('dialog[open]')?.close();
    dialog.showModal();
    input.value=''; searchNow();input.focus();
  }
  $('.open-search').onclick=openSearch;
  input.addEventListener('input',searchNow);
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.code==='KeyK') {e.preventDefault();openSearch()}
  });
  dialog.addEventListener('keydown',e=>{
    if(e.isComposing) return;
    if(e.key==='Escape'){e.preventDefault();dialog.close();return}
    const links=$$('a',results);
    if(!links.length) return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const i=links.indexOf(document.activeElement);
      if(e.key==='ArrowUp' && i===0){input.focus();return}
      const next=e.key==='ArrowDown'?Math.min(i+1,links.length-1):i<0?links.length-1:i-1;
      links[next].focus({preventScroll:true});
      links[next].scrollIntoView({block:'nearest'});
    } else if(e.target===input&&e.key==='Enter') {
      e.preventDefault();links[0].click();
    } else if(e.target.closest('#results')&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey) {
      input.focus();input.value+=e.key;searchNow();e.preventDefault();
    } else if(e.target.closest('#results')&&e.key==='Backspace'){
      input.focus();input.value=input.value.slice(0,-1);searchNow();e.preventDefault();
    }
  });

  const words = pages.words.sections.filter(s=>s.level===3);
  const names = new Map(words.flatMap(s=>s.title.split(' и ').map(n=>[n.toLowerCase(),s])));
  // Только проверенные формы из объяснений. Имена в программах не меняем.
  const termForms = new Map(Object.entries({
    'алгоритмом':'алгоритм', 'среза':'срез', 'итерацией':'итерация',
    'параметрами':'параметр', 'аргументы':'аргумент', 'линейным':'линейный алгоритм',
    'экземпляром класса':'экземпляр', 'подпиской':'подписка', 'полями':'поле',
    'свойствами':'свойство', 'объектно-ориентированным программированием':'ооп',
    'бесконечным':'бесконечный цикл', 'локальная':'локальная переменная'
  }));
  function glossary() {
    const offered=new Set();
    const selector=current==='ch17' ? '.winter p > code,.winter p > strong'
                                 : '.chapter-section :is(p,li) > :is(code,strong)';
    $$(selector,main).forEach(el=>{
      if(el.closest('a,button,details'))return;
      const key=el.textContent.trim().replace(/\(\)$/,'').toLowerCase();
      // В уроке про расчёт скорости speed и distance — собственные имена,
      // а не одноимённые методы черепашки.
      if(current==='ch11' && (key==='speed'||key==='distance'))return;
      const term=termForms.get(key)||key;
      const def=names.get(term);
      // В общей статье два разных понятия, например and и or.
      if(!def||offered.has(term)||key.length<2) return;
      offered.add(term);
      const btn=document.createElement('button');
      btn.type='button'; btn.className='word';btn.setAttribute('aria-haspopup','dialog');
      btn.title='Объяснение слова «'+def.title+'»';
      btn.setAttribute('aria-label',el.textContent.trim()+' — открыть объяснение');
      el.replaceWith(btn);btn.append(el);
      btn.onclick=()=>{
        $('#definition').textContent=def.title;
        $('.definition-text').innerHTML=def.blocks.join('');
        meaning.showModal();
      };
    });
  }
  function render(pid) {
    cleanup.forEach(fn=>fn()); cleanup=[];
    current=pid; activeSection='';
    if(pid==='home') main.innerHTML=home();
    else if(pid==='ch17') {
      main.innerHTML='<article id="ch17" class="winter"></article>';
      const dispose=WinterBook.mount(byId('ch17'),{codeBlock});
      glossary();
      if(typeof dispose==='function')cleanup.push(dispose);
    }
    else if(pages[pid]) {
      main.innerHTML=chapter(pages[pid]);
      if(readable(pid)) {
        const dispose=BookExamples.mount(main,pages[pid]);
        if(typeof dispose==='function')cleanup.push(dispose);
        glossary();
        for(const table of $$('.table table',main)) {
          const id=table.closest('section').querySelector('h2').id;
          if(['ch5-bool','ch16-speed','m5u1-race'].includes(id))continue;
          table.classList.add('stackable');
          table.setAttribute('role','table');
          for (const part of $$('thead,tbody',table))part.setAttribute('role','rowgroup');
          for (const row of table.rows)row.setAttribute('role','row');
          const heads=$$('th',table);
          heads.forEach(h=>h.setAttribute('role','columnheader'));
          for(const row of table.tBodies[0].rows)for(const td of row.cells){
            td.setAttribute('role','cell');
            const label=document.createElement('span');
            label.setAttribute('aria-hidden','true');
            label.className='cell-name';
            label.dataset.label=heads[td.cellIndex].textContent;
            td.prepend(label);
          }
        }
      }
    } else main.innerHTML=modulePage(getPage(pid));
    renderToc();
    stops=(getPage(pid)?.sections||[]).map(s=>byId(s.id)).filter(Boolean);
    document.title=heading(pid)+' — Пособие по Python';
  }
  let viewWidth=innerWidth, point=null;
  function mark(id) {
    if(!id)return;
    const heading=byId(id);
    if(heading&&viewWidth===innerWidth)
      point={id,version:navVersion,offset:aligned?null:heading.getBoundingClientRect().top-$('.top').offsetHeight};
    if(activeSection===id) return;
    activeSection=id;
    if(readable(current)) save('place',id);
    let section=id;
    if(refs.includes(current)&&id!==current) {
      for(const s of pages[current].sections) {
        if(s.level===2)section=s.id;
        if(s.id===id)break;
      }
    }
    $$('[aria-current="location"]',toc).forEach(a=>a.removeAttribute('aria-current'));
    if(section!==current) $$('.part',toc).find(a=>a.hash==='#'+section)?.setAttribute('aria-current','location');
    exposeInToc();
  }
  // A resize can reflow earlier paragraphs after the reader has scrolled.
  addEventListener('resize',()=>{
    if(viewWidth===innerWidth)return;
    viewWidth=innerWidth;
    if(point?.version!==navVersion||!stops.length)return;
    const {id,offset}=point;
    const el=byId(id), next=stops[stops.indexOf(el)+1];
    const bar=$('.top').offsetHeight;
    let top;
    if(Number.isFinite(offset)&&offset<innerHeight-bar-40){
      const span=next?next.getBoundingClientRect().top-el.getBoundingClientRect().top:Infinity;
      top=bar+Math.min(22,Math.max(offset,120-span));
    }
    const dest=destination(id);
    bring(dest,top,false);
    pin(dest,top);
    mark(id);
    remember();
  });
  function track() {
    if(viewWidth!==innerWidth)return;
    if(requestedPosition!==null&&Math.abs(scrollY-requestedPosition)<3)return;
    requestedPosition=null;
    aligned=false;
    const offset=$('.top').offsetHeight+Math.min(115,innerHeight*.2);
    const visible=stops.filter(el=>el.getClientRects().length);
    const atEnd=scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-3;
    const hit=(atEnd?visible:visible.filter(el=>el.getBoundingClientRect().top<=offset)).at(-1);
    const before=activeSection;
    mark(hit?.id||current);
    if(before!==activeSection) remember();
    else {
      clearTimeout(scrollTimer);
      scrollTimer=setTimeout(remember,150);
    }
  }
  let tracking=false, scrollTimer;
  addEventListener('scroll',()=>{
    if(tracking)return; tracking=true;
    requestAnimationFrame(()=>{track();tracking=false});
  },{passive:true});
  // Сохраняем место относительно раздела. Высота материала над ним может меняться.
  function remember() {
    clearTimeout(scrollTimer);
    if(lastAnchor!==location.hash||lastAnchor.length>513||!destination(activeSection))return;
    // В длинном списке ссылку можно открыть раньше, чем браузер сообщит о прокрутке.
    const scrolledList=!stops.length&&scrollY>0;
    const state={...history.state,route:location.hash,section:activeSection,
      offset:aligned&&!scrolledList?null:byId(activeSection)?.getBoundingClientRect().top,
      width:innerWidth,height:innerHeight};
    if(current==='ch17')state.hints=$$('details',main).map(el=>el.open);
    try{history.replaceState(state,'')}catch(_){}
  }
  addEventListener('pagehide',remember);
  // Offer one way back at the definition the reader actually opened. A
  // direct link from outside the book must never send them to a different site.
  function referenceReturn(id) {
    if(!refs.includes(current))return;
    $('.back-reading',main)?.remove();
    const state=history.state;
    const origin=destination(state?.reading);
    if(!origin||!readable(origin.pid))return;
    const host=id===current?$('.intro>div',main):byId(id).parentElement;
    const back=document.createElement('a');
    back.className='back-reading'; back.href='#'+origin.id;
    back.innerHTML=icon('back')+'<span>Вернуться к '+(origin.pid==='ch17'?'главе':'уроку')+'</span>';
    back.title=heading(origin.pid);
    if(state.oneStep)back.onclick=ev=>{
      if(ev.button===0&&!ev.altKey&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey){
        ev.preventDefault(); history.back();
      }
    };
    host.append(back);
  }
  function restoreFocus() {
    const bar=$('.top').offsetHeight;
    const visible=$$('h1,h2,h3,p,li,button,a[href],.source,.demo-host,select,summary,.entry',main)
      .filter(x=>{
        const box=x.getBoundingClientRect();
        return box.height&&box.top>=bar&&box.top<innerHeight-16;
      });
    const el=visible[0]||document.elementFromPoint(main.getBoundingClientRect().left+14,bar+30);
    if(!el||!main.contains(el))return;
    if(!el.matches('a,button,input,select,summary,[tabindex]'))el.tabIndex=-1;
    el.focus({preventScroll:true});
  }
  function bring(target,restore,focus) {
    const {id,pid}=target, el=byId(id)||byId(pid);
    for(let parent=el;parent&&parent!==main;parent=parent.parentElement)
      if(parent.tagName==='DETAILS')parent.open=true;
    if(focus&&!Number.isFinite(restore)) {
      const focused=id===pid?$('h1',main)||el:el;
      if(!focused.hasAttribute('tabindex')&&!focused.matches('a,button,input')) focused.tabIndex=-1;
      focused.focus({preventScroll:true});
    }
    if(Number.isFinite(restore)){
      window.scrollTo(0,scrollY+el.getBoundingClientRect().top-restore);
      if(focus)restoreFocus();
    }
    else if(id===pid)window.scrollTo(0,0);
    else el.scrollIntoView({block:'start'});
    requestedPosition=scrollY;
    aligned=!Number.isFinite(restore);
  }
  function realign(dest,restore) {
    bring(dest,restore,false);
    mark(dest.id);
    // При смене шрифта прокрутка могла записать в историю соседний раздел.
    if(history.state?.route===location.hash)remember();
  }
  // Шрифты и демонстрации могут изменить высоту текста через несколько кадров.
  // Любое действие читателя снимает привязку к заголовку.
  function pin(dest,restore) {
    unpin();
    const {id,pid}=dest, version=navVersion, action=readerAction;
    const anchor=byId(id);
    if(id!==pid&&anchor&&window.ResizeObserver) {
      let y=anchor.getBoundingClientRect().top+scrollY;
      settle=new ResizeObserver(()=>{
        if(version!==navVersion||readerAction!==action)return;
        const top=anchor.getBoundingClientRect().top+scrollY;
        if(Math.abs(top-y)<1)return;
        y=top;realign(dest,restore);
      });
      settle.observe(main);
    }
  }
  function visit(key,state,focus=true) {
    unpin();
    clearTimeout(scrollTimer);
    const version=++navVersion;
    const route=destination(key||'home');
    const saved=route&&state?.route===location.hash?destination(state.section):null;
    // A different line length invalidates pixel offsets. Keep the heading instead.
    const same=saved&&saved.pid===route.pid;
    const dest=same?saved:route||destination('home');
    const restore=same&&state.width===innerWidth&&state.height===innerHeight&&
      Number.isFinite(state.offset) ? state.offset : undefined;
    const {id,pid}=dest;
    lastAnchor=location.hash;
    if(pid!==current||pid==='home') render(pid);
    if(same&&pid==='ch17'&&Array.isArray(state.hints)) {
      const hints=$$('details',main);
      if(hints.length===state.hints.length&&state.hints.every(v=>typeof v==='boolean'))
        hints.forEach((el,i)=>{el.open=state.hints[i]});
    }
    if(!route) {
      $('.missing',main)?.remove();
      main.insertAdjacentHTML('afterbegin','<p class="missing" role="status">Такого раздела нет. Найди тему по названию или выбери модуль.</p>');
    }
    const branch=$('[aria-current="page"]',toc)?.closest('.group');
    const toggle=branch?.querySelector('.toc-toggle');
    if(toggle?.getAttribute('aria-expanded')==='false') expand(toggle,true);
    referenceReturn(id);
    bring(dest,restore,focus);
    mark(id);
    exposeInToc(true);
    const action=readerAction;
    pin(dest,restore);
    document.fonts.ready.then(()=>requestAnimationFrame(()=>{
      if(version!==navVersion||readerAction!==action)return;
      realign(dest,restore);
    }));
  }
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const a=e.target.closest('a[href^="#"]'); if(!a)return;
    const key=decode(a.hash.slice(1));
    if(key==='text') {e.preventDefault();main.focus({preventScroll:true});window.scrollTo(0,0);return}
    if(!destination(key))return;
    e.preventDefault();
    $('dialog[open]')?.close();
    remember();
    if(location.hash!==a.hash){
      let state=null;
      if(refs.includes(destination(key).pid)){
        const oneStep=readable(current);
        const reading=oneStep?activeSection:history.state?.reading;
        if(reading)state={reading,oneStep};
      }
      history.pushState(state,'',a.hash);
    } else {
      const {reading,oneStep}=history.state||{};
      history.replaceState(reading?{reading,oneStep}:null,'');
    }
    visit(key);
  });
  addEventListener('popstate',e=>{
    $('dialog[open]')?.close();
    visit(decode(location.hash.slice(1)), e.state);
  });
  addEventListener('hashchange',()=>{
    if(lastAnchor!==location.hash)visit(decode(location.hash.slice(1)));
  });
  const initial=location.hash;
  const nav=performance.getEntriesByType('navigation')[0]?.type;
  const resumed=nav==='reload'||nav==='back_forward'?history.state:null;
  visit(decode(initial.slice(1)),resumed,Boolean(initial));
  if(initial&&!resumed?.section) addEventListener('load',()=>requestAnimationFrame(()=>{
    const dest=destination(decode(initial.slice(1)));
    if(navVersion===1&&readerAction===0&&dest&&(document.activeElement===document.body||document.activeElement===toc)) {
      bring(dest,undefined,true);
      mark(dest.id);
    }
  }),{once:true});
})();
