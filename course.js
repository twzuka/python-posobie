// Начала этапов заданы адресами уроков. Один порядок карточек используется и для меню, и для нумерации.
const course = (() => {
  const {byId,heading,put,get}=book;
  const starts = {
    1: ['run Первый запуск','print Вывод','math Вычисления'],
    2: ['variables Переменные','types Типы','input Ввод'],
    3: ['len Символы','slice Срезы','find Поиск'],
    4: ['nested Вызовы','shorten Сокращение','comment Стиль'],
    5: ['bool Сравнения','logic Логика','if Ветвление'],
    6: ['options Выбор','nested Вложенность','elif Цепочка elif'],
    7: ['loop Повтор','counter Счётчик','total Сумма'],
    8: ['letters Перебор','range range()','break break'],
    9: ['plan План','bot Чат-бот','attempts Попытки','menu Меню'],
    10: ['functions Функции','parameters Параметры','return Результат','local Переменные'],
    11: ['calls Вызовы','speed Скорость','bug Отладка'],
    12: ['library Импорт','random Кубик','time Время'],
    13: ['modules Файлы','from Импорт','map Проект'],
    14: ['start Движение','goto Координаты','boat Кораблик'],
    15: ['square Многоугольники','star Звезда','pattern Орнамент'],
    16: ['speed Табло','night День и ночь','light Светофор']
  };
  const symbols={
    home:'M3 10l9-7 9 7v11h-7v-7h-4v7H3Z',
    saved:'M6 3h12v18l-6-4-6 4Z',
    words:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    fix:'M12 3 2 21h20L12 3Zm0 7v4m0 3v.2',
    keys:'M2 5h20v14H2Zm4 5h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 15h8',
    basics:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
    loops:'M3 11a9 9 0 0 1 15-6l3 3m0-5v5h-5m5 5a9 9 0 0 1-15 6l-3-3m0 5v-5h5',
    functions:'M4 4h6v6H4Zm10 10h6v6h-6ZM7 10v7h7m-2-10h5v5',
    drawing:'M3 21l2-7L17 2l5 5-12 12Zm11-16 5 5M5 14l5 5'
  };
  const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="symbol"><path d="${symbols[name]}"/></svg>`;
  const link=(node,label)=>{
    const a=document.createElement('a');
    a.href='#'+node.id;
    a.textContent=label;
    return a;
  };
  const topics=['Основы','Условия и циклы','Функции и модули','Turtle'];
  const icons=['basics','loops','functions','drawing'];
  const groups=[], tabs=byId('modules');
  const sidebar=document.querySelector('.chapter-list');
  const home=sidebar.querySelector('[href="#toc"]');
  home.firstElementChild.outerHTML=icon('home');
  home.after(sidebar.querySelector('[href="#saved"]'));
  for(const id of ['words','fix','keys','saved']) {
    sidebar.querySelector('[href="#'+id+'"] b').outerHTML=icon(id);
  }
  const menu=[...sidebar.querySelectorAll('.nav-group')];
  const entries=[...document.querySelectorAll('.toc-h')];
  for(const [i,name] of topics.entries()){
    const title=menu[i];
    const box=document.createElement('details');
    const summary=document.createElement('summary');
    summary.innerHTML=icon(icons[i])+name;
    box.append(summary);
    while(title.nextElementSibling?.matches('[data-ch]')) box.append(title.nextElementSibling);
    title.replaceWith(box);
    const cards=[...box.querySelectorAll('a')].map(a=>document.querySelector('.toc a[href="'+a.hash+'"]').parentElement);
    entries[i].remove();
    const button=document.createElement('button');
    button.innerHTML=icon(icons[i])+name+`<small>${cards.length}</small>`;
    button.onclick=()=>choose(i);
    tabs.append(button);
    groups.push({button,box,cards});
  }
  function choose(index) {
    groups.forEach(({button,cards},i)=>{
      button.setAttribute('aria-pressed',String(index===i));
      cards.forEach(el=>el.hidden=i!==index);
    });
  }
  function moduleFor(id){
    const i=groups.findIndex(g=>g.box.querySelector('a[href="#'+id+'"]'));
    if(i>=0) {
      groups.forEach(({box},j)=>box.open=i===j);
      choose(i);
    }
  }
  const last=get('place',null);
  moduleFor(byId(last?.id)?.closest('.sec')?.id || 'ch1');

  const paths=new Map();
  function initPath(page) {
    if(paths.has(page)) return paths.get(page);
    const nodes=[...page.querySelectorAll(':scope > .grid > [data-s]')];
    const introCards=[...page.querySelectorAll(':scope > .grid > :not([data-s])')];
    const number=Number(page.dataset.c);
    const project=number===17;
    const plan=starts[number]||[];
    const labels=new Map(plan.map(row=>{
      const [key,...label]=row.split(' ');
      return [page.id+'-'+key,label.join(' ')];
    }));
    const first=(selector,label)=>{
      const item=page.querySelector(selector)?.closest('[data-s]');
      if(item&&!labels.has(item.id)) labels.set(item.id,label);
    };
    if(project){
      const projectLabels=['Пример','Карта','Модуль city','Программа','Запуск','Проверка','Чек-лист','GitHub','Самопроверка','Выставка','Готовый код'];
      nodes.forEach((node,i)=>labels.set(node.id,projectLabels[i]||heading(node)));
      page.querySelector('.city-links').hidden=true;
    } else {
      if(number!==2 && number!==13 && !page.matches('.turtle')) first('.stepper','Разбор');
      first('.attempt, .practice','Практика');
      first('.err-item','Ошибки');
      first('[data-quizset]','Проверка');
    }
    const nav=document.createElement('nav');
    nav.className='journey';
    nav.setAttribute('aria-label','Этапы главы');
    const strip=document.createElement('div');
    strip.className='stage-strip';
    nav.append(strip);
    const goals=page.querySelector('.goals');
    if(goals){
      const info=document.createElement('details');
      info.className='objectives';
      info.innerHTML='<summary>Цели главы</summary>';
      goals.before(info);
      info.append(goals);
      page.querySelector('.sec-head > div:last-child').append(info);
    }
    page.querySelector('.sec-head').after(nav);
    const stages=[];
    nodes.forEach((node,i)=>{
      const h=node.querySelector('h3');
      if(h&&!project){
        const badge=h.querySelector('.n') || document.createElement('span');
        badge.className='n';
        badge.textContent=String(i+1);
        badge.setAttribute('aria-hidden','true');
        h.prepend(badge);
        if(node.matches('.card:not(.practice,.sum,.skills)')&&!node.querySelector('.attempt,.errs,.stepper')){
          const details=document.createElement('details');
          details.className='theory';
          details.open=true;
          const summary=document.createElement('summary');
          node.prepend(details);
          details.append(summary);
          summary.append(h);
          while(details.nextSibling) details.append(details.nextSibling);
        }
      }
      if(labels.has(node.id)||!i) {
        const label=labels.get(node.id)||'Начало';
        const a=link(node,label);
        strip.append(a);
        stages.push({a,node,label,start:i});
      }
    });
    // Ссылки ведут к точным карточкам, включая примеры по теме этапа.
    const refs=[...document.querySelectorAll('#words article, #fix article')];
    stages.forEach((stage,i)=>{
      const next=stages[i+1],prev=stages[i-1];
      const slice=nodes.slice(stage.start,next?.start);
      stage.nodes=slice;
      const range=slice.length===1?'Шаг '+(stage.start+1):'Шаги '+(stage.start+1)+'–'+(stage.start+slice.length);
      const caption=document.createElement('header');
      caption.className='stage-caption wide';
      const eyebrow=document.createElement('p');
      eyebrow.textContent='Этап '+(i+1)+' из '+stages.length;
      const label=document.createElement('h3');
      label.textContent=stage.label;
      caption.append(eyebrow,label);
      stage.node.before(caption);
      stage.caption=caption;
      stage.nodes.forEach(el=>el.dataset.stageBlock=String(i));
      stage.a.title=range+' · '+heading(stage.node);
      const after=document.createElement('div');
      after.className='stage-end wide';
      const related=project?[]:refs.filter(article=>slice.some(el=>article.querySelector('a[href="#'+el.id+'"]')));
      const service=stage.label==='Практика'||stage.label==='Проверка'||stage.label==='Разбор';
      if(!project && !related.length && service) {
        related.push(...refs.filter(a=>a.querySelector('a[href^="#'+page.id+'-"]')));
      }
      if(related.length && stage.label!=='Ошибки'){
        const help=document.createElement('details');
        help.className='related';
        help.innerHTML='<summary>Команды и ошибки по теме</summary>';
        for(const ref of related) help.append(link(ref,heading(ref)));
        after.append(help);
      }
      const bar=document.createElement('nav');
      bar.setAttribute('aria-label','Переходы · '+stage.label);
      const back=link(prev?.node||byId('toc'),prev?'← Назад · '+prev.label:'← Оглавление');
      back.className='stage-prev';
      bar.append(back);
      if(next){
        const forward=link(next.node,'Далее · '+next.label+' →');
        forward.className='stage-next';
        bar.append(forward);
      }
      after.append(bar);
      slice.at(-1).after(after);
      stage.end=after;
    });
    if(!project){
      const help=link(byId('keys-'+(page.matches('.turtle')?'turtle':number===13?'modules':'run')),'Как запустить');
      help.className='run-help';
      page.querySelector('.sec-head > div:last-child').append(help);
    }
    const path={nodes,nav,strip,stages,page,introCards,activeStage:null};
    paths.set(page,path);
    return path;
  }
  // Один экран — один смысловой этап. Карточки не удаляются, поэтому
  // их интерактивное состояние, старые адреса и поисковый индекс сохраняются.
  function showStage(path,target){
    const active=path.stages.find(stage=>stage.nodes.some(node=>node===target||node.contains(target)))||path.stages[0];
    path.activeStage=active;
    path.stages.forEach(stage=>{
      const visible=stage===active;
      stage.nodes.forEach(node=>node.hidden=!visible);
      stage.caption.hidden=stage.end.hidden=!visible;
      if(visible)stage.a.setAttribute('aria-current','step');
      else stage.a.removeAttribute('aria-current');
    });
    path.introCards.forEach(node=>node.hidden=active!==path.stages[0]);
    const last=active===path.stages.at(-1);
    path.page.querySelector(':scope > .end')?.toggleAttribute('hidden',!last);
    path.page.querySelector(':scope > .chapter-pagination')?.toggleAttribute('hidden',!last);
    const dx=active.a.getBoundingClientRect().left-path.strip.getBoundingClientRect().left;
    if(dx<0||dx+active.a.offsetWidth>path.strip.clientWidth)
      path.strip.scrollLeft+=dx-(path.strip.clientWidth-active.a.offsetWidth)/2;
    return active;
  }
  const theme=byId('theme');
  function apply(dark){
    document.documentElement.dataset.theme=dark?'dark':'light';
    theme.setAttribute('aria-pressed',String(dark));
    theme.title=dark?'Включить светлую тему':'Включить тёмную тему';
  }
  apply(get('dark',false));
  theme.onclick=()=>{
    const dark=document.documentElement.dataset.theme!=='dark';
    apply(dark);
    put('dark',dark);
  };
  return {moduleFor,initPath,showStage};
})();
