// Надстройка над course.initPath. Идентификаторы, порядок, карточки и упражнения остаются у пособия.
const pilot = (() => {
  const {byId, get, put} = book;
  let page,stages;
  const shortcuts={
    1: {"ch1-print": "print()", "ch1-quotes": "Кавычки", "ch1-math": "Вычисления", "ch1-errors": "Ошибки"},
    2: {"ch2-assign": "Присваивание", "ch2-types": "Типы", "ch2-input": "input()", "ch2-convert": "int()"},
    3: {"ch3-len": "len()", "ch3-index": "Индекс", "ch3-slice": "Срез", "ch3-find": "find()", "ch3-lower": "lower()"},
    4: {"ch4-order": "Порядок вызовов", "ch4-shorten": "Сокращение", "ch4-comment": "Комментарии"},
    5: {"ch5-compare": "Знаки сравнения", "ch5-logic": "and и or", "ch5-if": "if", "ch5-else": "else"},
    6: {"ch6-nested": "Вложенный if", "ch6-elif": "elif", "ch6-priority": "Порядок условий"},
    7: {"ch7-while": "while", "ch7-counter": "Счётчик", "ch7-total": "Сумма", "ch7-infinite": "Как остановить"},
    8: {"ch8-for": "for", "ch8-in": "in", "ch8-range": "range()", "ch8-break": "break"},
    9: {"ch9-bot": "Диалог", "ch9-attempts": "Попытки", "ch9-menu": "Меню", "ch9-indent": "Отступы"},
    10: {"ch10-def": "def", "ch10-parameters": "Параметры", "ch10-return": "return", "ch10-none": "None"},
    11: {"ch11-order": "Порядок вызовов", "ch11-loop": "Цикл в функции", "ch11-debug": "Отладчик"},
    12: {"ch12-import": "import", "ch12-random": "randint()", "ch12-time": "time()", "ch12-stopwatch": "Секундомер"},
    13: {"ch13-files": "Сохранение", "ch13-from": "import и from", "ch13-map": "Автоответчик"},
    14: {"ch14-turn": "Повороты", "ch14-goto": "goto()", "ch14-boat": "Заливка", "turtle-help": "Команды"},
    15: {"ch15-polygon": "Угол", "ch15-star": "Звезда", "ch15-radius": "Круги", "ch15-pattern": "Орнамент"},
    16: {"ch16-tests": "Граница", "ch16-night": "День и ночь", "ch16-light": "Светофор", "turtle-github": "GitHub"},
    17: {"chproject-module": "Модуль city", "chproject-scene": "Пейзаж", "chproject-review": "Чек-лист", "chproject-repo": "README"}
  };
  const extra = [
    ['Знак должен помочь узнать цену трёх одинаковых билетов.', 'Умножение в Python записывают звёздочкой. Сок прибавь один раз.', 'print(3 * 40 + 15) даёт 135. Билеты стоят 120, один сок стоит 15.'],
    ['Что покупает каждый из трёх зрителей?', 'Сначала сложи цены билета и сока внутри скобок. Повтори всю покупку три раза.', 'print(3 * (40 + 15)) даёт 165. Каждый зритель тратит 55 рублей.'],
    ['Сколько тратит один зритель?', 'Умножь сумму цен на два. Для сдачи вычти расходы из оплаты.', 'print(2 * (90 + 30)) выводит 240, а print(300 - 240) — 60.']
  ];
  const svg = d => '<svg class="symbol" aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
  const menuIcon = svg('M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12');
  const helpIcon = svg('M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2.2m0 3v.1');
  const notes = ['Прочитал','Выполнил','Проверил'];
  const marks = get('first-notes-v1',{});
  let lesson, active, help, outline;
  const isLesson=el=>!!el?.dataset.c&&el.id!=='ch17';
  const isPilot=el=>isLesson(el)||el===byId('toc');
  const guideTarget=(stage,key)=>stage?.caption.querySelector(typeof key==='string'?'.task-ref[data-guide="'+CSS.escape(key)+'"] > summary':'.task-ref > summary');
  const select = (parent, selector) => [...parent.querySelectorAll(selector)];
  function newDialog(id, title) {
    const el = document.createElement('dialog');
    el.id=id;
    el.className='py-dialog';
    el.setAttribute('aria-labelledby',id+'-heading');
    el.innerHTML='<div class="py-modal-head"><h2 id="'+id+'-heading">'+title+'</h2><button class="btn" type="button">Закрыть</button></div>';
    el.querySelector('button').onclick=()=>el.close();
    document.body.append(el);
    return el;
  }
  function refreshList(){
    lesson.stages.forEach(({a,node},i)=>{
      const statuses=notes.filter((_,j)=>marks[node.id]?.[j]);
      const current=active===i;
      a.querySelector('small').textContent=[current?'Сейчас здесь':'',...statuses].filter(Boolean).join(' · ');
      a.querySelector('.py-index').textContent=String(i+1).padStart(2,'0');
    });
  }
  function showHelp(button, level=0){
    const i=Number(button.dataset.help);
    const task=button.dataset.task;
    const stage=lesson.stages[i];
    const opened=stage.caption.querySelector('.task-ref[open]');
    const guide=platformGuide.guides[opened?.dataset.guide];
    const guided=guide?.tips && task==null;
    const model=guided?{hints:guide.tips,link:guide.ref||stages[i].link,name:guide.refName||stages[i].name}:stages[i];
    const lines=extra[task]||model.hints;
    const criterion=guided&&!guide.ref;
    help.dataset.source=button.id;
    help.dataset.level=level;
    help.querySelector('h2').textContent=guided?guide.title:task==null?stage.label:'Задание '+(+task+1);
    const box=help.querySelector('.py-advice');
    box.replaceChildren();
    lines.slice(0,level+1).forEach((line,index)=>{
      const h=document.createElement('h3'),p=document.createElement('p');
      h.textContent=['С чего начать','Подсказка',criterion?'Как проверить':'Разбор'][index];
      for(const part of line.split(/(print\([^\n]*?\)(?=[., ]|$))/g)){
        if(/^(print\()/.test(part)){
          const code=document.createElement('code');
          code.textContent=part;
          p.append(code);
        }else p.append(part);
      }
      box.append(h,p);
    });
    const next=byId('py-more');
    next.textContent=['Ещё подсказка',criterion?'Как проверить':'Показать разбор','Вернуться к тексту'][level];
    next.onclick=()=>{
      if(level===2)help.close();
      else {
        showHelp(button,level+1);
        next.scrollIntoView({block:'nearest'});
      }
    };
    const ref=byId('py-guide');
    ref.href='#'+model.link;
    ref.textContent=model.name+' →';
    if(!help.open){help.showModal();help.scrollTop=0}
  }
  function progress(stage,i){
    const id=stage.node.id;
    const row=document.createElement('fieldset');
    row.className='py-ticks';
    row.innerHTML='<legend>Мои отметки</legend>';
    notes.forEach((label,j)=>{
      const control=document.createElement('label');
      const check=document.createElement('input');
      check.type='checkbox';
      check.checked=!!marks[id]?.[j];
      check.onchange=()=>{
        marks[id]??=[false,false,false];
        marks[id][j]=check.checked;
        put('first-notes-v1',marks);
        refreshList();
      };
      control.append(check,label);
      row.append(control);
    });
    const bar=stage.end.querySelector('nav');
    const back=bar.querySelector('.stage-prev');
    back.textContent='← Назад';
    back.title=i?lesson.stages[i-1].label:'К началу пособия';
    const next=bar.querySelector('.stage-next')||document.createElement('a');
    next.className='stage-next';
    const following=book.lessons[book.lessons.indexOf(page)+1];
    const nextTitle=following&&curriculum[following.dataset.c].title;
    next.href=lesson.stages[i+1]?.a.hash||(following?'#'+following.id:'#toc');
    next.textContent='Далее: '+(lesson.stages[i+1]?.label||nextTitle||'Оглавление')+' →';
    back.insertAdjacentHTML('afterend','<button class="py-help btn" data-help="'+i+'" aria-haspopup="dialog">'+helpIcon+'Не получается</button>');
    bar.append(next);
    const criterion=document.createElement('p');
    criterion.className='py-criterion';
    criterion.innerHTML='<b>Сверь результат.</b> ';
    criterion.append(stages[i].check);
    stage.end.insertBefore(criterion,stage.end.firstChild);
    stage.end.insertBefore(row,bar);
  }
  function firstRun(){
    const run=byId('ch1-run');
    const theory=run.querySelector('.theory');
    const title=theory.querySelector('h3');
    title.classList.add('py-visually-hidden');
    const directions=document.createElement('div');
    directions.className='py-directions';
    directions.append(theory.querySelector('p'),theory.querySelector('ol'));
    run.replaceChildren(title,directions,theory.querySelector('.py-sample'));
    const practice=byId('ch1-practice');
    const more=document.createElement('details');
    more.className='practice-more';
    const label=document.createElement('summary');
    label.append(practice.querySelector('h3'));
    more.append(label,...practice.childNodes);
    practice.append(more);
    const quiz=byId('ch1-quiz');
    quiz.querySelector('.theory').open=false;
  }
  function exercises(){
    // Восстанавливаем выбор через штатные обработчики, чтобы не дублировать логику проверки.
    const quiz=page.querySelector('[data-quizset]');
    if(!quiz)return;
    const prefix=page.id==='ch1'?'first':page.id;
    const answers=get(prefix+'-quiz-v1',[]);
    select(quiz,'.quiz').forEach((q,i)=>{
      const options=select(q,'.opts button');
      q.querySelector('.why').setAttribute('role','status');
      const choose=k=>options.find(b=>b.dataset.k===k)?.click();
      if(answers[i]?.miss)choose(answers[i].miss);
      if(answers[i]?.ok)choose(answers[i].ok);
      q.querySelector('.opts').addEventListener('click',e=>{
        const b=e.target.closest('button[data-k]');
        if(!b)return;
        answers[i]??={};
        if(b.classList.contains('wrong'))answers[i].miss=b.dataset.k;
        if(b.classList.contains('right'))answers[i].ok=b.dataset.k;
        put(prefix+'-quiz-v1',answers);
      });
    });
    quiz.querySelector('.again').addEventListener('click',()=>{answers.length=0;put(prefix+'-quiz-v1',[])});
    select(page,'.st-ctrl').forEach((ctrl,i)=>{
      const key=prefix+'-trace-v1'+(i?'-'+i:'');
      const saved=get(key,0);
      for(let j=0;j<Math.min(100,saved);j++)ctrl.querySelector('.main').click();
      ctrl.addEventListener('click',()=>put(key,parseInt(ctrl.querySelector('.st-count').textContent)));
    });
    if(page.id!=='ch1')return;
    select(page,'.attempt').forEach((attempt,j)=>{
      attempt.querySelector('details').insertAdjacentHTML('beforebegin','<button class="py-help btn" aria-haspopup="dialog" data-help="5" data-task="'+j+'">'+helpIcon+'Не получается</button>');
    });
  }
  function dialogs(){
    help=newDialog('py-help','Подсказки');
    help.insertAdjacentHTML('beforeend','<div class="py-advice" aria-live="polite"></div><button id="py-more" class="btn main"></button><a id="py-guide"></a>');
    outline=newDialog('py-outline','Все этапы');
    outline.addEventListener('close',()=>{
      if(page&&!page.hidden && !outline.open && outline.returnValue!=='route')byId('py-all').focus({preventScroll:true});
    });
    help.addEventListener('close',()=>{
      if(page&&!page.hidden&&!help.open&&byId(help.dataset.source)?.checkVisibility())byId(help.dataset.source).focus({preventScroll:true});
    });
  }
  function setup(path){
    if(!help)dialogs();
    const nav=path.nav;
    const list=document.createElement('div');
    list.className='py-list';
    const tasks=document.createElement('nav');
    tasks.className='py-course-links';
    tasks.setAttribute('aria-label','Задания урока');
    tasks.innerHTML='<strong>Помощь по заданиям Алгоритмики</strong>';
    for(const task of curriculum[page.dataset.c].tasks){
      const a=document.createElement('a');
      a.href='#'+task.anchor;
      a.dataset.taskGuide=task.anchor;
      a.textContent=task.name+(task.optional?' · по желанию':'');
      tasks.append(a);
    }
    path.parts=[list,tasks,page.querySelector('.objectives')].filter(Boolean);
    page.querySelector('.run-help')?.remove();
    page.querySelector('.sec-head').classList.add('py-visually-hidden');
    page.classList.add('course-lesson');
    nav.innerHTML='<div class="py-path"><a href="#toc">Глава '+page.dataset.c.padStart(2,'0')+'</a> <span aria-hidden="true">/</span> '+curriculum[page.dataset.c].title+'</div><button class="btn py-all" aria-haspopup="dialog">'+menuIcon+'Все этапы</button>';
    nav.querySelector('.py-all').onclick=()=>{refreshList();outline.returnValue='';outline.showModal();outline.scrollTop=0};
    if(page.id==='ch1')firstRun();
    exercises();
    path.stages.forEach(({node,nodes,a,caption,label,end},i)=>{
      list.append(a);
      a.innerHTML='<span class="py-index"></span><span>'+label+'<small></small></span>';
      nodes.slice(1).forEach(item=>{const d=item.querySelector('details.theory');if(d)d.open=false});
      const dots=stages.map((_,k)=>'<i class="'+(k===i?'here':k<i?'past':'')+'"></i>').join('');
      caption.querySelector('p').insertAdjacentHTML('beforeend','<span class="py-scale" aria-hidden="true">'+dots+'</span>');
      caption.insertAdjacentHTML('beforeend','<div class="py-goal">'+esc(stages[i].goal)+'</div><button class="py-help btn" aria-haspopup="dialog" data-help="'+i+'">'+helpIcon+'Не получается</button>');
      if(i===0){
        const quick=document.createElement('nav');
        quick.className='topic-jumps';
        quick.setAttribute('aria-label','Темы этого урока');
        for(const [id,title] of Object.entries(shortcuts[page.dataset.c])){
          const jump=document.createElement('a');
          jump.href='#'+id;
          jump.textContent=title;
          quick.append(jump);
        }
        caption.append(quick);
      }
      platformGuide.mount(path.stages[i]);

      progress(path.stages[i],i);
      // Связанные справочные материалы доступны из списка этапов.
      const related=end.querySelector('.related');
      if(related){related.dataset.index=i;path.parts.push(related)}
    });
    // Номера ранее сохранённых элементов не зависят от новых подсказок курса.
    const oldElements=selector=>select(page,selector).filter(el=>!el.closest('.task-ref'));
    oldElements('button,a,summary,input,pre,select,[tabindex]').forEach((el,i)=>{
      if(!el.id)el.id=page.id+'-control-'+i;
    });
    oldElements('details').forEach((el,i)=>el.dataset.panel=i);
    select(page,'.task-ref').forEach(panel=>{
      const key='guide-'+panel.dataset.guide;
      panel.dataset.panel=key;
      select(panel,'details').forEach((el,i)=>el.dataset.panel=key+'-'+i);
      select(panel,'summary,a').forEach((el,i)=>el.id=key+'-control-'+i);
    });
    path.parts.slice(1).forEach((part,k)=>select(part,'a').forEach((el,i)=>el.id=page.id+'-related-'+k+'-'+i));
    page.addEventListener('click',event=>{
      const b=event.target.closest('button[data-help]');
      if(b)showHelp(b);
    });
  }
  function layout(target,path){
    const enabled=isPilot(target);
    document.body.classList.toggle('reading-pilot',enabled);
    document.body.classList.toggle('py-home',target===byId('toc'));
    if(help?.open)help.close();
    if(outline?.open)outline.close('route');
    if(page)page.querySelector('.py-all')?.removeAttribute('id');
    page=null;
    if(target===byId('toc')){
      const place=byId('place');
      const resume=byId('resume');
      resume.hidden=!!place;
      if(!place && !book.get('done',[]).length)resume.textContent='Первый урок →';
    }
    if(!isLesson(target))return;
    page=target;
    lesson=path;
    stages=path.models??=path.stages.map(stage=>lessonAdvice(page,stage));
    const picker=byId('route').parentElement;
    if(!path.parts)setup(path);
    const [list,...more]=path.parts;
    outline.replaceChildren(outline.firstElementChild,list,picker,...more);
    path.nav.querySelector('.py-all').id='py-all';
  }
  function capture(){
    if(!page||page.hidden||!lesson)return {};
    const el=document.activeElement;
    const source=el.closest('#definition')?page.querySelector('.gloss[aria-describedby]'):el;
    return {
      focus:source?.id||undefined,
      panels:select(page,'details[open]').map(d=>d.dataset.panel),
      advice:help.open?{button:help.dataset.source,level:+help.dataset.level,y:help.scrollTop}:null,
      outline:outline.open&&el.closest('.related,.py-course-links')?{y:outline.scrollTop}:null,
      width:innerWidth
    };
  }
  function restore(target,stage,state){
    if(help?.open)help.close();
    if(outline?.open)outline.close('route');
    if(!page||page.hidden||!lesson)return;
    active=lesson.stages.indexOf(stage);
    select(outline,'.related').forEach(el=>el.hidden=Number(el.dataset.index)!==active);
    if(state?.panels)select(page,'details').forEach(d=>d.open=state.panels.includes(d.dataset.panel));
    if(!state?.guide&&!state?.panels)select(stage.caption,'.task-ref').forEach(d=>d.open=false);
    if(state?.guide&&!state.panels){
      const panel=guideTarget(stage,state.guide)?.parentElement;
      if(panel){select(stage.caption,'.task-ref').forEach(d=>d.open=d===panel)}
    }
    const button=byId(state?.advice?.button);
    if(button&&button.checkVisibility()){
      showHelp(button,state.advice.level);
      help.scrollTop=state.advice.y;
    }
    if(state?.outline){
      const related=byId(state.focus)?.closest('.related,.py-course-links');
      if(related){
        if(related.tagName==='DETAILS')related.open=true;
        outline.returnValue='';
        outline.showModal();
        outline.scrollTop=state.outline.y;
      }
    }
    refreshList();
  }
  return {isPilot,isLesson,guideTarget,layout,capture,restore};
})();
