/* Один показ кода для уроков, демонстраций и зимней главы. */
(() => {
  'use strict';
  let E, icon;
  const tokens = /#[^\n]*|(?:[frbu]{0,2})(?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|\b(?:\d+(?:\.\d+)?)\b|[a-z_][a-z_0-9]*|[\s\S]/gi;
  const kw = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
  function highlight(line) {
    let depth=0, prev='', before='';
    return Array.from(line.matchAll(tokens),match=>{
      const word=match[0], next=line.slice(match.index+word.length).trimStart();
      let kind='';
      if(word.startsWith('#')) kind='comment';
      else if(/^(?:[frbu]{0,2})['"]/.test(word))kind='str';
      else if(/^[0-9]/.test(word))kind='num';
      else if(kw.has(word))kind='kw';
      else if(/^[a-z_]/i.test(word)) {
        if(prev==='.')kind=next[0]==='('?'method':'field';
        else if(next[0]==='.'||/^(t1|t2|t3|red|blue|self|north|spark|doc|friend|target|hero|player|sprite)$/.test(word))kind='obj';
        else if(next[0]==='('||prev==='def'||prev==='class')kind='fn';
        else if(depth>0&&before!=='def')kind='arg';
      }
      if(word==='(')depth++;
      if(word===')')depth--;
      if(word.trim()){before=prev;prev=word}
      return kind?`<span class="tok-${kind}">${E(word)}</span>`:E(word)+((word==='(' && next[0]!==')')?'<wbr>':'');
    }).join('');
  }
  function setup(opts){
    E=opts.E;icon=opts.icon;
    document.addEventListener('click',async evt=>{
      const button=evt.target.closest('.copy-code');
      if(!button) return;
      const code=button.closest('.code-panel').querySelector('pre code');
      const raw=code.textContent;
      let ok=false;
      try {
        await navigator.clipboard.writeText(raw);ok=true;
      } catch(_) {
        const sel=getSelection(),range=document.createRange();
        range.selectNodeContents(code);sel.removeAllRanges();sel.addRange(range);
        try{ok=document.execCommand('copy')}catch(_){}
        if(ok)sel.removeAllRanges();
      }
      if (!button.isConnected)return;
      const message=ok?'Скопировано':'Текст выделен';
      if(!button.dataset.label)button.dataset.label=button.getAttribute('aria-label');
      button.setAttribute('aria-label',message);
      button.innerHTML=icon(ok?'check':'copy')+`<span>${message}</span>`;
      document.getElementById('copy-status').textContent=ok?'Код скопирован':'Код выделен. Используй команду копирования.';
      clearTimeout(button._timer);
      button._timer=setTimeout(()=>{
        button.innerHTML=icon('copy')+'<span>Копировать</span>';
        button.setAttribute('aria-label',button.dataset.label);
        document.getElementById('copy-status').textContent='';
      },2200);
    });
  }
  function codeBlock(text,filename='') {
    const lines=text.split('\n'),numbered=lines.length>=4;
    // A blank block needs a break to survive native drag selection. Its
    // textContent remains empty, keeping the original string byte for byte.
    const body=lines.map((line,i)=>{
      const indent=line.match(/^[ \t]*/)[0];
      const columns=indent.replace(/\t/g,'    ').length;
      const start=indent?`<span class="indent">${indent}</span>`:'';
      const source=line?start+highlight(line.slice(indent.length)):'<br>';
      return `<span class="code-line" data-line="${i+1}" style="--indent:${columns}ch">${source}</span>`;
    }).join('\n');
    return `<div class="code-panel${numbered?' numbered':''}"><div class="code-head"><span>${E(filename||'Python')}</span>
      <button type="button" class="copy-code" aria-label="Копировать код${filename?' · '+E(filename):''}">${icon('copy')}<span>Копировать</span></button></div>
      <pre class="source"><code>${body}</code></pre></div>`;
  }
  const io=(label,text,cls)=>text==null?'':`<div class="io ${cls}"><div>${E(label)}</div><pre>${E(text)}</pre></div>`;
  function renderExample(item) {
    const {id,code,file,stdin,label,stdout}=item;
    const hasDemo=BookDemos.ids.includes(id)||BookSteps.has(id);
    const width = s=>Math.max(...(s||'').split('\n').map(line=>line.length));
    const pair = width(code)<55 && Math.max(width(stdin),width(stdout))<33;
    const side = id==='43-limit'?signalPanel(stdin):io('Ввод',stdin,'stdin')+io(label,stdout,'stdout');
    return `<div class="example" id="example-${id}">
      <div class="source-grid${side&&pair?' paired':''}">
        ${codeBlock(code,file)}
        ${side?`<div class="sample">${side}</div>`:''}
      </div>
      ${hasDemo?`<div class="demo-host" data-demo="${id}"></div>`:''}
    </div>`;
  }

  function signalPanel(initial){
    return `<div class="limit">
      <div class="io stdin"><div>Ввод</div><pre>${E(initial)}</pre></div>
      <fieldset><legend>Демонстрация</legend>
        <div>${[59,60,61].map(n=>`<label><input type="radio" name="speed" value="${n}" ${n===Number(initial)?'checked':''}><span>${n}</span></label>`).join('')}</div>
      </fieldset>
      <div class="signal-value" aria-live="polite" aria-atomic="true"></div>
    </div>`;
  }
  function showSignal(host){
    const get=s=>host.querySelector(s),box=host.closest('.example');
    const line=n=>box.querySelector(`[data-line="${n}"]`);
    function paint() {
      const v=Number(get('input:checked').value),ok=v<=60;
      const ink=ok?'green':'red';
      get('.stdin pre').textContent=v;
      for(const i of [4,5,7,10])line(i).classList.toggle('live',i===4||i===(ok?5:7)||i===10);
      get('.signal-value').innerHTML=`<code>${v} &lt;= 60 → ${ok?'True':'False'}</code>
        <code>${highlight(line(ok?5:7).textContent.trim())}</code>
        <svg width="98" height="98" viewBox="0 0 98 98" aria-hidden="true"><circle cx="49" cy="49" r="35" fill="${ink}" stroke="${ink}" stroke-width="3"/></svg>
        <strong>${ok?'В пределах':'Выше границы'}</strong>
        <span>${ok?'Зелёный':'Красный'} круг</span>`;
    }
    host.addEventListener('change',paint);
    paint();
  }
  function lead(id,fallback) {
    return `<div class="lead-art" aria-hidden="true">${BookFigures.lead[id]||fallback}</div>`;
  }
  function mount(root,page) {
    const close=[];
    root.querySelectorAll('.limit').forEach(showSignal);
    const code=new Map(page.sections.flatMap(s=>s.blocks).filter(b=>typeof b!=='string').map(b=>[b.id,b.code]));
    root.querySelectorAll('.demo-host').forEach(host=>{
      const id=host.dataset.demo, panel=host.closest('.example');
      let prev;
      const onLine=n=>{
        if(prev) prev.classList.remove('live');
        prev=panel.querySelector(`[data-line="${n}"]`);
        if(prev)prev.classList.add('live');
      };
      const library=BookDemos.ids.includes(id)?BookDemos:BookSteps;
      const end=library.mount(host,id,code.get(id),onLine,{icon,E,highlight});
      if(typeof end==='function')close.push(end);
    });
    for (const fig of [...BookFigures.diagrams[page.id]||[],...BookPlots[page.id]||[]]) {
      const anchor=document.getElementById(fig.at);
      if (!anchor)throw Error('Не найден раздел для схемы '+fig.at);
      const container=anchor.matches('h2')?anchor.parentNode:anchor;
      let position=anchor;
      if (fig.after==='end')position=container.lastElementChild;
      else if (typeof fig.after==='number')position=container.children[fig.after];
      const inside=fig.svg ? `<div class="plot" role="img" aria-label="${E(fig.alt)}">${fig.svg}${fig.small||''}</div>`:fig.markup;
      const palette=fig.type==='drawing' && fig.svg.includes('fill="#fff"')
        ? '<p class="figure-note turtle-palette">В окне Turtle фон белый. Здесь цвета подстроены под тёмную тему.</p>' : '';
      const markup=`<figure class="diagram ${fig.type||''}">
        <figcaption>${E(fig.title)}</figcaption>${inside}
        ${fig.note?`<p class="figure-note">${fig.note}</p>`:''}${palette}</figure>`;
      if(fig.type==='drawing') {
        // Keep the picture next to its input and program whenever both fit.
        const grid=anchor.querySelector('.source-grid');
        grid.classList.add('paired','with-drawing');
        if(!grid.querySelector('.sample'))grid.insertAdjacentHTML('beforeend','<div class="sample"></div>');
        grid.querySelector('.sample').insertAdjacentHTML('beforeend',markup);
      } else position.insertAdjacentHTML('afterend',markup);
    }
    root.querySelectorAll('.chapter-section :is(p,li,td,th) code').forEach(el=>{
      const s=el.textContent;
      if(s==='.forward') el.innerHTML='<span class="tok-method">.forward</span>';
      else if(s==='(5)'||/^(?:t[123]|self|north|spark|friend|target|doc)(?:\..+)?$/.test(s)) el.innerHTML=highlight(s);
    });
    return ()=>close.forEach(fn=>fn());
  }
  window.BookExamples={setup,highlight,lead,codeBlock,renderExample,mount};
})();
