/* ---------- подсветка кода ---------- */
const KW=/^(if|elif|else|while|for|in|and|or|not|True|False|None|break|continue|def|return|import|from)$/;
const FN=/^(print|input|int|float|str|len|type|range|round)$/;
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function hl(src){
  const re=/(#[^\n]*)|(\x27{3}[\s\S]*?\x27{3}|"{3}[\s\S]*?"{3}|'(?:[^'\\\n]|\\.)*'?|"(?:[^"\\\n]|\\.)*"?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
  let out='',last=0,m;
  while((m=re.exec(src))){
    out+=esc(src.slice(last,m.index));
    const t=esc(m[0]);
    if(m[1])out+='<span class="s-com">'+t+'</span>';
    else if(m[2])out+='<span class="s-str">'+t+'</span>';
    else if(m[3])out+='<span class="s-num">'+t+'</span>';
    else if(KW.test(m[4]))out+='<span class="s-kw">'+t+'</span>';
    else if(FN.test(m[4]))out+='<span class="s-fn">'+t+'</span>';
    else out+=t;
    last=re.lastIndex;
  }
  return out+esc(src.slice(last));
}
// Подготавливаем только открытую главу. Остальные ждут первого перехода.
const prepared = new WeakSet();
function preparePage(page) {
  if (prepared.has(page)) return;
  prepared.add(page);
  page.querySelectorAll('.cb pre').forEach(pre=>{
    const src=pre.textContent.replace(/^\n/,'').replace(/\s+$/,'');
    pre.dataset.src=src; pre.innerHTML=hl(src);
    const b=document.createElement('button'); b.className='copy'; b.type='button'; b.textContent='Копировать';
    pre.tabIndex=0;
    const bar=document.createElement('div');
    bar.className='code-tools';
    const name=pre.parentNode.querySelector('.fname');
    const label=name || document.createElement('span');
    if (!name) {
      label.textContent=pre.parentElement.dataset.label || (page.id==='ch17'?'Python':
        pre.closest('.attempt') && !pre.closest('details')?'С пропуском':
        pre.closest('.quiz')?'Вопрос · возможна ошибка':'Пример кода');
    }
    if (pre.closest('[data-read-only]')) {
      label.textContent='Ошибка · без запуска';
      bar.append(label);
      pre.before(bar);
      return;
    }
    b.setAttribute('aria-live','polite');
    let timer;
    b.onclick=async()=>{
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(src);
        b.textContent='Скопировано ✓';
      } catch {
        const range=document.createRange();
        range.selectNodeContents(pre);
        const selection=window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        b.textContent='Выделено. Скопируй вручную';
      }
      timer=setTimeout(()=>b.textContent='Копировать',3000);
    };
    bar.append(label,b);
    if (name && pre.closest('#ch13-replies')) {
      const save=document.createElement('a');
      save.href='data:text/plain;charset=utf-8,'+encodeURIComponent(src+'\n');
      save.download=name.textContent.trim();
      save.textContent='Скачать';
      save.setAttribute('aria-label','Скачать '+save.download);
      bar.append(save);
    }
    pre.before(bar);
  });

  /* ---------- пошаговый разбор ---------- */
  function typeOf(v){if(v==='True'||v==='False')return'bool';if(v==='None')return'NoneType';if(v.startsWith("'"))return'str';if(v.includes('.'))return'float';return'int'}
  page.querySelectorAll('.stepper').forEach(box=>{
    const data=JSON.parse(box.querySelector('script').textContent);
    const codeEl=box.querySelector('.st-code'),varsEl=box.querySelector('.st-vars-box'),outEl=box.querySelector('.st-out'),noteEl=box.querySelector('.st-note'),cnt=box.querySelector('.st-count');
    const [bBack,bNext,bReset]=box.querySelectorAll('.st-ctrl .btn');
    codeEl.innerHTML=data.code.map((l,i)=>'<div class="st-line"><span class="ln">'+(i+1)+'</span><span>'+hl(l)+'</span></div>').join('');
    box.querySelector('.st-badge').textContent='Разбор по шагам';
    const info=document.createElement('p');
    info.className='step-info';
    info.textContent='Данные и шаги подготовлены заранее. Здесь Python не запускается.';
    box.querySelector('.st-top').after(info);
    // Controls stay in place as variables and output appear.
    info.after(box.querySelector('.st-ctrl'));
    codeEl.tabIndex=0;
    noteEl.setAttribute('aria-live','polite');
    const lines=codeEl.querySelectorAll('.st-line');
    let k=-1;
    function render(){
      lines.forEach((el,i)=>{el.classList.remove('cur','done')});
      let vars={},out=[],changed=null;
      for(let i=0;i<=k;i++){
        const s=data.steps[i];
        if(s.set){for(const n in s.set){if(s.set[n]===null)delete vars[n];else vars[n]=s.set[n]}}
        if(s.out!==undefined)out.push(s.out);
        if(i===k)changed=s.set?Object.keys(s.set):[];
      }
      if(k>=0){
        const s=data.steps[k];
        lines[s.line-1].classList.add('cur');
        for(let i=0;i<k;i++){const L=data.steps[i].line;if(L!==s.line)lines[L-1].classList.add('done')}
        noteEl.innerHTML=s.note;
      }else noteEl.innerHTML=data.start||'Предскажи, что произойдёт на первом шаге.';
      const names=Object.keys(vars);
      varsEl.innerHTML=names.length?'<table class="st-vars">'+names.map(n=>{const v=vars[n],t=typeOf(v);return'<tr class="'+((changed||[]).includes(n)?'chg':'')+'"><td>'+n+'</td><td class="v">'+esc(v)+'</td><td><span class="type '+t+'">'+t+'</span></td></tr>'}).join('')+'</table>':'<p class="st-empty">Пока ни одной переменной</p>';
      if (data.frames) {
        outEl.innerHTML = data.frames[k + 1];
      } else outEl.innerHTML=out.length?out.map(o=>o.startsWith('⌨')?'<span class="in">'+esc(o)+'</span>':esc(o)).join('\n'):'<span>экран пуст</span>';
      cnt.textContent=(k+1)+' / '+data.steps.length;
      bBack.disabled=k<0; bNext.disabled=k>=data.steps.length-1;
      bNext.textContent=k===data.steps.length-1?'Готово ✓':'Шаг ▶';
      if (k<0) codeEl.scrollTop=codeEl.scrollLeft=0;
      else {
        const row=lines[data.steps[k].line-1];
        const top=row.getBoundingClientRect().top-codeEl.getBoundingClientRect().top;
        if(top<0 || top+row.offsetHeight>codeEl.clientHeight)
          codeEl.scrollTop+=top-codeEl.clientHeight/2;
      }
    }
    bNext.onclick=()=>{if(k<data.steps.length-1){k++;render()}};
    bBack.onclick=()=>{if(k>=0){k--;render()}};
    bReset.onclick=()=>{k=-1;render()};
    render();
  });

  /* ---------- вопросы ---------- */
  page.querySelectorAll('[data-quizset]').forEach(set=>{
    const qs=set.querySelectorAll('.quiz'),bar=set.querySelector('.score i'),txt=set.querySelector('.score span');
    if (page.id!=='ch17') {
      retryQuiz(set,qs,bar,txt);
      return;
    }
    let ok=0;
    function upd(){txt.textContent='Верно: '+ok+' из '+qs.length;bar.style.width=(ok/qs.length*100)+'%'}
    qs.forEach(q=>{
      const why=q.querySelector('.why'); why.hidden=true;
      why.setAttribute('role','status');
      q.querySelectorAll('.opts button').forEach(b=>{
        b.type='button';
        b.onclick=()=>{
          if(q.dataset.done)return; q.dataset.done=1;
          const right=b.dataset.k===q.dataset.answer;
          q.querySelectorAll('.opts button').forEach(x=>{if(x.dataset.k===q.dataset.answer)x.classList.add('right')});
          if(right){ok++}else{b.classList.add('wrong');q.classList.add('miss')}
          why.querySelector('b').textContent=right?'Верно! ':'Не совсем. ';
          q.querySelectorAll('.opts button').forEach(x=>x.setAttribute('aria-disabled','true'));
          why.hidden=false; upd();
        };
      });
    });
    const again=set.querySelector('.again');
    if(again)again.onclick=()=>{ok=0;qs.forEach(q=>{delete q.dataset.done;q.classList.remove('miss');q.querySelector('.why').hidden=true;q.querySelectorAll('.opts button').forEach(x=>{x.classList.remove('right','wrong');x.removeAttribute('aria-disabled')})});upd()};
    upd();
  });
}

/* ---------- отметки «глава пройдена» ---------- */
let sessionDone;
function getDone(){
  if(sessionDone) return sessionDone;
  try{
    const saved=JSON.parse(localStorage.getItem('py-done'));
    return Array.isArray(saved)?saved.map(String):[];
  }catch{return []}
}
function setDone(a){sessionDone=a;try{localStorage.setItem('py-done',JSON.stringify(a))}catch(e){}}
// В первой версии модуля Turtle под номером 14 был только город.
try {
  if (!localStorage.getItem('py-city-17')) {
    const old = getDone();
    if (old.includes('14')) setDone([...new Set(old.map(id => id === '14' ? '17' : id))]);
    localStorage.setItem('py-city-17', '1');
  }
} catch {} // В приватном режиме хранилище может быть недоступно.
function paintDone(){
  const d=getDone();
  const chapters=[...document.querySelectorAll('.chapter-list a[data-ch]:not([data-bonus])')];
  const next=chapters.find(a=>!d.includes(a.dataset.ch));
  const meter=document.getElementById('course-progress');
  meter.max=chapters.length;
  meter.value=chapters.filter(a=>d.includes(a.dataset.ch)).length;
  document.getElementById('course-count').textContent=meter.value+' из '+meter.max;
  document.querySelectorAll('.toc a').forEach(a=>{
    const read=d.includes(a.hash.slice(3));
    a.classList.toggle('read',read);
    if(read && !a.querySelector('.read-label')) a.insertAdjacentHTML('beforeend','<span class="read-label">✓ Прочитано</span>');
    if(!read) a.querySelector('.read-label')?.remove();
  });
  const resume=document.getElementById('resume');
  resume.href=next?next.hash:'#chproject';
  resume.textContent=!next?'Вернуться к проекту →':meter.value?'Дальше · глава '+(next.dataset.ch==='project'?17:next.dataset.ch)+' →':'Начать с первой главы →';
  document.querySelectorAll('.chapter-list a[data-ch]').forEach(a=>a.classList.toggle('done',d.includes(a.dataset.ch)));
  document.querySelectorAll('.donebtn').forEach(b=>{const on=d.includes(b.dataset.ch);b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));b.textContent=b.dataset.ch==='17'?(on?'✓ Глава пройдена':'Отметить главу пройденной'):(on?'✓ Прочитано':'Отметить прочитанной')});
}
document.querySelectorAll('.donebtn').forEach(b=>b.onclick=()=>{let d=getDone();d=d.includes(b.dataset.ch)?d.filter(x=>x!==b.dataset.ch):d.concat(b.dataset.ch);setDone(d);paintDone()});
paintDone();
