const book = (() => {
  const byId = id => document.getElementById(id);
  const get = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem('py-' + key)) ?? fallback; }
    catch { return fallback; }
  };
  const put = (key, value) => {
    try { localStorage.setItem('py-' + key, JSON.stringify(value)); } catch {}
  };
  const compact = s => s.replace(/\s+/g, ' ').trim();
  const normalize = s => compact(s).toLowerCase().replaceAll('ё','е')
    .replace(/\(\s*\)/g,'').replace(/[«»"'‘’“”]/g,'').replace(/−/g,'-');
  const heading = node => {
    const title = node.querySelector(node.matches('details')?'summary':'h2,h3')?.cloneNode(true);
    title?.querySelector('.n')?.remove();
    return compact(title?.textContent || node.id);
  };
  const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const code = s => `<div class="cb"><pre>${escape(s)}</pre></div>`;
  const lessons = [...document.querySelectorAll('.sec[data-c]:not(#ch17)')];
  const hints = new Map();
  const snippets = [
    ['run','Запуск','Как запустить и проверить программу','ch1-errors','Открой нужный уровень в разделе «Курс». В задачнике прочитай условие и образец. В поле программы введи код и нажми ▶. Сверь результат построчно, затем нажми ✓ для проверки. Если возникла ошибка, исправь её и запусти ещё раз.','print("Привет!")','В поле результата появится Привет! Кавычки в вывод не попадут.'],
    ['modules','Запуск','Сохранение и подключение модуля','ch13-files','На платформе нажми «Сохранить» и укажи имя модуля. Проверь его в «Лаборатории» на вкладке «Проекты». В основной программе напиши import и то же имя без расширения.','import city\ncity.draw_sky()','Если в модуле city определена функция draw_sky, она нарисует небо. Названия бери из своей программы.'],
    ['turtle','Запуск','Рисунок Turtle','ch14-start','Открой уровень с черепашкой. Проверь подключение команд. После запуска ищи рисунок в графическом окне. В конце оставь exitonclick(), если это требуется в задании.','from turtle import *\nforward(50)\nexitonclick()','Виден отрезок вправо. Щелчок закрывает окно рисунка.'],
    ['editor','Клавиши','Поле программы','ch1-errors','Код вводи в поле программы. В задачнике находятся условие и образец. Если задачник свёрнут, нажми полоску у правого края. Для отмены последней правки используй Ctrl + Z.'],
    ['terminal','Клавиши','Ввод и остановка','ch7-infinite','Если программа ждёт ввод, напечатай ответ в поле результата и нажми Enter. Если цикл повторяется без конца, нажми кнопку остановки ■. Проверь, что значение в условии меняется внутри цикла.'],
    ['book','Клавиши','В пособии',null,'Ctrl + K или ⌘ + K вне поля ввода открывает поиск. Tab переходит к следующей ссылке, Enter открывает её. Esc скрывает подсказку или очищает строку поиска.'],
    ['commands','Команды','Ввод, вычисление и вывод','ch2-convert','input читает текст, int превращает запись целого в число, print выводит ответ.','n = int(input())\nprint(n * 2)','Введи 5 → 10'],
    ['loops','Команды','Повтор и проверка','ch8-range','for перебирает числа, if выбирает подходящие.','for i in range(5):\n    if i > 2:\n        print(i)','3 и 4'],
    ['functions','Команды','Своя функция','ch10-return','Объяви через def, верни значение через return и вызови по имени.','def plus(n):\n    return n + 1\nprint(plus(2))','3']
  ];
  function article(page, group, key, name, step, body, old) {
    const el = document.createElement('article');
    el.className = 'card';
    el.dataset.s = '';
    el.dataset.group = group;
    el.id = page + '-' + key;
    if (old) el.dataset.old = 'words-part-' + old;
    el.innerHTML = `<small>${group}</small><h3>${escape(name)}</h3>${body}`;
    if (step) {
      const link = document.createElement('a');
      link.href = '#' + step;
      link.textContent = 'К уроку · ' + heading(byId(step)) + ' →';
      el.append(link);
    }
    byId(page).querySelector('.entries').append(el);
    return el;
  }
  for (const page of document.querySelectorAll('.reference')) {
    page.insertAdjacentHTML('beforeend', `<div class="filters">
      <input type="search" maxlength="400" placeholder="Найти в разделе" aria-label="Поиск в разделе">
      <select aria-label="Фильтр по теме"><option value="">Все темы</option></select>
      <button class="btn">Сбросить</button><span role="status"></span></div><div class="entries grid"></div>`);
  }
  for (const [group, rows] of Object.entries(terms)) {
    for (let [key,name,step,meaning,example,result,old] of rows) {
      if (group === 'Turtle') example = 'from turtle import *\n' + example + (key === 'exit' ? '' : '\nexitonclick()');
      const item = article('words',group,key,name,step,`<p>${escape(meaning)}</p>${code(example)}<p class="outcome">${escape(result)}</p>`,old);
      const aliases = name.match(/[a-z_]+(?=\(\)|\b)/gi) || [];
      for (const term of [...aliases.filter(t=>t.length>1),key,name.split(' · ')[0]]) hints.set(normalize(term),{item,meaning});
    }
  }
  for (const [key,group,name,step,text,sample,result] of snippets) {
    const el = article('keys',group,key,name,step,`<p>${text}</p>` + (sample ? code(sample)+`<p>${result}</p>` : ''));
    if(key==='run')el.insertAdjacentHTML('beforeend','<a class="course-open" href="https://learn.algoritmika.org/" target="_blank" rel="noopener noreferrer">Открыть Алгоритмику ↗</a>');
    if (key==='modules') el.querySelector('.cb').dataset.label='main.py';
  }
  const summaries = new Map();
  for (const [key,step,name,why,bad,tip,good,test] of mistakes) {
    const group = /ch1[456]-/.test(step) ? 'Turtle' : /ch1[23]-/.test(step) ? 'Импорт' :
      /^(Syntax|Indentation)/.test(name) ? 'Запись кода' : /Error/.test(name) ? 'Выполнение' : 'Логика';
    const el = article('fix',group,key,name,step,`<p>${escape(why)}</p>
      <b>Ошибка · не запускай</b><pre class="broken" tabindex="0">${escape(bad)}</pre>
      <p>${escape(tip)}</p>${code(good)}<p><b>Проверка.</b> ${escape(test)}</p>`);
    el.querySelector('.cb').dataset.label = group==='Импорт' ? 'Исправление · модуль' : 'Исправленный код';
    if (key==='notfound') {
      const [module,main]=good.split('# main.py\n');
      el.querySelector('.cb').outerHTML=code(module.trim())+code(main.trim());
      el.querySelectorAll('.cb').forEach((box,i)=>box.dataset.label=i?'main.py':'replies.py');
    }
    summaries.set(key, `<div class="err-item"><div class="msg">${escape(name)}</div>
      <div class="body"><p><b>Почему</b>${escape(why)}</p><p><b>Как исправить</b>${escape(tip)}</p>
      <a href="#${el.id}">Сравнить код и проверить →</a></div></div>`);
  }
  for (const box of document.querySelectorAll('[data-fixes]')) {
    box.innerHTML = box.dataset.fixes.split(' ').map(key => summaries.get(key)).join('');
  }

  const {rank,emphasize,destination}=handbookSearch;
  // При явном выборе словаря ищем короткое определение по тем же словам, что и урок.
  // Например, в одном разделе разобраны и str(), и float(), а в словаре это две статьи.
  const dictionary=new Map();
  for(const rows of Object.values(terms))for(const [key,,step] of rows){
    if(!dictionary.has(step))dictionary.set(step,[]);
    dictionary.get(step).push(key);
  }
  const dictionaryCues={
    language:/язык/,argument:/аргумент/,parameter:/параметр/,
    randint:/randint|рандинт|целое|числ|диапазон/, sleep:/sleep|слип|пауз|подож|задерж/,round:/round|раунд|округл/,
    fill:/fill|филл?|залив|закрас|залить/,pen:/pen|пенап|пендаун|перо|след|без линии/,
    linear:/линейн/,forward:/forward|backward|форвард|бэквард|вперед|назад|линии?|отрезок/,
    float:/float|фло[ау]т|дроб|веществ/,str:/\bstr\b|^стр$|стринг|число в |превратить число|тип строк/,
    find:/find|ф[иа]й?нд|поиск|найти|позици|минус|искать|подстрок|найдет/,
    upper:/upper|аппер|заглав|больш|верхн/,indent:/отступ|пробел/,counter:/счетчик|увелич|прибав|=|прибавить/,
    write:/write|писать|надпис|подпис|текст/,hide:/hideturtle|хайд|скрыть|спрятать/,exit:/exitonclick|щелч|закрыть|окно/
  };
  function preferredResult(query,scope){
    const lesson=destination(query);
    if(scope!=='words')return lesson;
    if(query==='python'||query==='питон'||query==='пайтон')return 'words-language';
    if(lesson==='ch14-turn'&&/backward|бэквард|назад/.test(query))return 'words-forward';
    if(lesson==='ch5-else')return 'words-if';
    if(lesson==='ch13-from')return 'words-import';
    if(lesson==='ch10-functions')return 'words-def';
    const matches=dictionary.get(lesson);
    if(!matches)return;
    const match=matches.find(key=>dictionaryCues[key]?.test(query))||
      matches.find(key=>!dictionaryCues[key])||matches[0];
    return 'words-'+match;
  }
  for(const article of byId('fix').querySelectorAll('article')){
    const details=document.createElement('details');
    details.className='case-body';
    const summary=document.createElement('summary');
    const text=document.createElement('div');
    text.append(article.querySelector('h3'));
    const caption=errorCaptions[article.id.slice(4)];
    if(caption){
      const note=document.createElement('span');
      note.textContent=caption;
      text.append(note);
    }
    summary.append(text);
    details.append(summary,...article.children);
    article.append(details);
  }
  for(const page of document.querySelectorAll('.reference')){
    const input=page.querySelector('input'), select=page.querySelector('select');
    const entries=page.querySelector('.entries');
    const items=[...entries.children].map(node=>{
      const label=heading(node);
      return {node,label,title:normalize(label),key:normalize(node.textContent)};
    });
    const groups=[...new Set(items.map(i=>i.node.dataset.group))];
    const chips=document.createElement('div');
    chips.className='categories';
    chips.setAttribute('role','group');
    chips.setAttribute('aria-label','Темы раздела');
    const titles=new Map();
    for(const group of ['',...groups]){
      if(group){
        select.add(new Option(group,group));
        const title=document.createElement('h3');
        title.className='category-title wide';
        title.textContent=group;
        titles.set(group,title);
      }
      const chip=document.createElement('button');
      chip.textContent=group||'Все';
      chip.value=group;
      chip.onclick=()=>{select.value=group;filter()};
      chips.append(chip);
    }
    entries.before(chips);
    let previous;
    function filter(){
      const query=normalize(input.value.slice(0,400));
      const state=JSON.stringify([query,select.value]);
      if(state===previous) return;
      previous=state;
      for(const chip of chips.children) chip.setAttribute('aria-pressed',String(chip.value===select.value));
      const preferred=preferredResult(query,page.id);
      const ordered=[];
      for(const item of items){
        const score=!query?0:item.node.id===preferred?-50:rank(item,query);
        const group=item.node.dataset.group;
        item.node.hidden=!!(select.value && select.value!==group)||!isFinite(score);
        emphasize(item.node.querySelector('h3'),item.label,query);
        const note=item.node.querySelector('.case-body summary span');
        if(note) emphasize(note,note.textContent,query);
        ordered.push({...item,group,score});
      }
      const fragment=document.createDocumentFragment();
      if(query){
        for(const item of ordered.sort((a,b)=>a.score-b.score))fragment.append(item.node);
      }else{
        for(const [group,title] of titles){
          title.hidden=!!select.value && group!==select.value;
          fragment.append(title,...ordered.filter(item=>item.group===group).map(i=>i.node));
        }
      }
      entries.replaceChildren(fragment);
      const count=items.filter(i=>!i.node.hidden).length;
      page.querySelector('[role=status]').textContent=count?count+' из '+items.length:'Нет совпадений. Сбрось фильтр или сократи запрос.';
    }
    input.oninput=select.onchange=filter;
    page.querySelector('.filters button').onclick=()=>{
      input.value=select.value='';
      filter();
      input.focus();
    };
    page.restoreFilter=(state,target)=>{
      if(state) [input.value,select.value]=state;
      filter();
      if(target?.closest('article')?.hidden){
        input.value=select.value='';
        filter();
      }
    };
    filter();
  }
  return {lessons,byId,heading,compact,normalize,get,put,hints,rank,preferredResult};
})();

// Подсказки только на целых терминах в абзацах. Текст программ и варианты ответов не меняем.
(() => {
  const {hints,lessons,get,put,normalize}=book;
  const option=document.createElement('label');
  option.className='hint-option';
  option.innerHTML='<input type="checkbox"> Подсказки в тексте';
  document.querySelector('.course-meter').after(option);
  const check=option.firstChild;
  check.checked=get('hints',true);
  const popup=document.createElement('div');
  popup.id='definition';
  popup.hidden=true;
  popup.innerHTML='<div></div><a>Открыть в словаре →</a>';
  document.body.append(popup);
  let active;
  function close(){
    active?.removeAttribute('aria-describedby');
    popup.hidden=true;
    active=null;
  }
  function show(link){
    if (!link || !check.checked) return;
    close();
    active=link;
    popup.firstChild.textContent=link.dataset.meaning;
    popup.lastChild.href=link.hash;
    popup.hidden=false;
    link.setAttribute('aria-describedby','definition');
    const rect=link.getBoundingClientRect();
    popup.style.left=Math.max(8,Math.min(innerWidth-popup.offsetWidth-8,rect.left))+'px';
    popup.style.top=(rect.bottom+popup.offsetHeight+10>innerHeight ?
      Math.max(5,rect.top-popup.offsetHeight-4):rect.bottom+4)+'px';
  }
  lessons.forEach(page=>{
    const seen=new Set();
    for(const el of page.querySelectorAll('.card > p > code,.card > p > b')){
      if (seen.size>=5) break;
      const hint=hints.get(normalize(el.textContent));
      if (!hint || seen.has(hint.item) || el.closest('a,details,.quiz,.attempt,pre') || el.parentElement.querySelector('.gloss')) continue;
      seen.add(hint.item);
      const a=document.createElement('a');
      a.className='gloss';
      a.id=page.id+'-hint-'+hint.item.id;
      a.href='#'+hint.item.id;
      a.dataset.meaning=hint.meaning;
      el.before(a);
      a.append(el);
    }
  });
  function toggle(){
    close();
    document.querySelectorAll('.gloss').forEach(a=>{
      if(check.checked) a.href='#'+a.id.split('-hint-')[1];
      else a.removeAttribute('href');
    });
  }
  toggle();
  check.onchange=()=>{put('hints',check.checked);toggle()};
  let touched;
  document.addEventListener('pointerdown',e=>{
    const link=e.target.closest('.gloss[href]');
    touched=e.pointerType==='touch' && link && active!==link ? link : null;
    if(!popup.contains(e.target) && !link) close();
  });
  document.addEventListener('click',e=>{
    if (touched && touched.contains(e.target)) {
      e.preventDefault();
      show(touched);
    } else close();
    touched=null;
  },true);
  document.addEventListener('pointerover',e=>{
    if(e.pointerType==='mouse') show(e.target.closest('.gloss[href]'));
  });
  document.addEventListener('pointerout',e=>{
    if(active && e.pointerType==='mouse' && (active.contains(e.target)||popup.contains(e.target))) {
      const old=active;
      setTimeout(()=>{if(active===old && !old.matches(':hover,:focus') && !popup.matches(':hover'))close()},160);
    }
  });
  document.addEventListener('focusin',e=>{
    if(!popup.contains(e.target)) {close();show(e.target.closest('.gloss[href]'))}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  window.addEventListener('scroll',close,{passive:true});
  window.addEventListener('resize',close);
})();
