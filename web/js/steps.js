/* Снимки состояния отдельных примеров. В браузере Python не исполняется. */
(() => {
  'use strict';
  const builders={
    '12-change':add=>{
      let people=18,price=120,total=people*price;
      const state=()=>({people,price,total});
      add(1,{people},'В поездку пока едут 18 человек.');
      add(2,{people,price},'Билет стоит 120 рублей.');
      add(3,state(),'18 × 120 = 2160. Это число запомнилось в total.');
      people+=2;
      add(4,state(),'Теперь едут 20 человек. В total по-прежнему хранится прошлый результат.');
      add(5,state(),'На экран попали новое число людей и старая стоимость.',people+' '+total);
      total=people*price;
      add(6,state(),'Теперь произведение вычисляется заново. 20 × 120 = 2400.');
      add(7,state(),'После пересчёта на экране обе новые величины.',people+' '+total);
    },
    '14-team':add=>{
      add(1,{'На вводе':'Маяк'},'Сначала выполняется самый внутренний вызов. Введём «Маяк».',null,'print(len(input()))');
      add(1,{'Ответ input':"'Маяк'"},'input вернул строку. Теперь len может посчитать её символы.',null,"print(len('Маяк'))");
      add(1,{'Ответ len':4},'Четыре буквы дают число 4. Пока его никто не вывел.',null,'print(4)');
      add(1,{'Аргумент print':4},'Только теперь print выводит число.',4,'print(4)');
    },
    '23-down':add=>{
      let n=3;
      add(1,{n},'Начинаем отсчёт с трёх.');
      while(n>0){
        add(2,{n,'n > 0':'Да'},n+' больше нуля. Входим в тело цикла.');
        add(3,{n},'Печатаем текущее значение до вычитания.',n);
        n--;
        add(4,{n},'Уменьшили n на 1. Дальше снова проверим условие.');
      }
      add(2,{n,'n > 0':'Нет'},'Ноль не больше нуля. Тело пропускаем, поэтому в выводе нет нуля.');
      add(5,{n},'После цикла выполняется строка без отступа.','Старт!');
    },
    '25-tracks':add=>{
      const a=(n,command,track,msg,out)=>add(n,track?{command,track}:{command},msg,out);
      a(1,'записи',0,'Первый ответ получен до начала цикла.');
      a(2,'записи',0,'Команда не равна «выход». Остаёмся в меню.');
      a(3,'записи',0,'Команда «записи» открывает список дорожек.');
      for(let track=1;track<=2;track++){
        a(4,'записи',track,'Внутренний цикл берёт номер '+track+'.');
        a(5,'записи',track,'На экране появилась дорожка.','Дорожка '+track);
        a(6,'записи',track,track===1?'Ввод «дальше». Проверка не прошла, продолжаем цикл for.':'Ввод «назад». Условие верно, переходим к break.');
      }
      a(7,'записи',2,'break завершает только цикл for. Третью дорожку пропускаем.');
      a(8,'записи',2,'Мы всё ещё внутри while. Эта строка уже за пределами for.','Меню');
      a(9,'выход',2,'Новый ввод «выход» заменяет прежнюю команду.');
      a(2,'выход',2,'Условие while ложно. Завершаем внешний цикл.');
      a(10,'выход',2,'Строка без отступа выполняется один раз после цикла.','Конец');
    },
    '31-width':add=>{
      add(1,{},'Запомнили определение. Команды внутри пока не выполняются.');
      add(5,{'Аргумент':"'Утро'"},'Чтобы присвоить значение used, нужен результат вызова.');
      add(2,{title:"'Утро'",width:8},'Внутри функции четыре буквы и ещё четыре символа дают 8.');
      add(3,{width:8,'Результат':8},'return передаёт число обратно в точку вызова. На экране пока пусто.');
      add(5,{used:8},'Вызов завершён. В основной программе теперь есть used.',null,'used = 8');
      add(6,{used:8,'30 - used':22},'Из 30 вычитаем 8. В консоль попадает результат вычитания.','Осталось: 22');
    }
  };
  function mount(host,id,code,onLine,{E,icon,highlight}) {
    const frames=[],lines=code.split('\n');
    let output='',index=0;
    function add(line,state,explain,print,expression){
      if(print!==undefined&&print!==null) output+=(output?'\n':'')+print;
      frames.push({line,state,explain,output,expression});
    }
    add(0,{},'Сделай шаг, чтобы увидеть, что изменится.');
    builders[id](add);
    const titles={'12-change':'Как меняются значения','14-team':'Изнутри наружу','23-down':'Обратный отсчёт','25-tracks':'Выход из внутреннего цикла','31-width':'Куда возвращается число'};
    host.innerHTML=`<div class="trace" role="group" aria-label="Демонстрация. ${titles[id]}">
      <div class="trace-head"><strong>${titles[id]}</strong><span>Демонстрация</span></div>
      <div class="trace-live" aria-live="polite" aria-atomic="true"></div>
      <div class="step-tools">
        <button data-act="next" class="tool step-next"></button>
        <button data-act="prev" class="tool">${icon('back')} Назад</button>
        <button data-act="reset" class="tool">Сначала</button>
      </div>
    </div>`;
    const q=s=>host.querySelector(s), next=q('[data-act=next]');
    function frameMarkup(i) {
      const f=frames[i];
      const original=lines[f.line-1]?.trim();
      const shown=f.expression||original;
      let state=Object.entries(f.state).map(([k,v])=>{
        const changed=frames[i-1]?.state[k]!==v;
        return `<div class="cell${changed?' changed':''}"><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`;
      }).join('');
      return `<div class="now"><span>${f.line?'Строка '+f.line:'До запуска'}</span>${shown?`<code>${highlight(shown)}</code>`:'<span>Первая строка ещё не выполнена</span>'}</div>
        <div class="trace-grid">
          <div><div class="io-label">${f.expression?'Вычисление':'Значения'}</div>
            ${state?`<dl>${state}</dl>`:'<span class="empty">Пока нет</span>'}</div>
          <div><div class="io-label">На экране</div>${f.output?`<pre>${E(f.output)}</pre>`:'<span class="empty">Пусто</span>'}</div>
        </div>
        <p>${E(f.explain)}</p>`;
    }
    function draw(i) {
      index=i;
      const f=frames[i], last=i===frames.length-1;
      q('.trace-live').innerHTML=frameMarkup(i);
      next.innerHTML=last?'Повторить':`Шаг ${icon('arrow')}`;
      for(const b of host.querySelectorAll('[data-act=prev],[data-act=reset]'))
        b.setAttribute('aria-disabled',String(i===0));
      onLine(f.line);
    }
    q('.step-tools').onclick=e=>{
      const b=e.target.closest('[data-act]');
      if(!b||b.getAttribute('aria-disabled')==='true')return;
      draw(b.dataset.act==='reset'?0:b.dataset.act==='prev'?index-1:(index+1)%frames.length);
    };
    // Ставим кнопку в одну точку на всех шагах. Измерение делается при
    // загрузке шрифта и смене ширины, а не после каждого нажатия.
    draw(0);
    const live=q('.trace-live');
    let lastWidth=0;
    const size=()=>{
      const width=live.clientWidth;
      if(!width||width===lastWidth)return;
      lastWidth=width;
      const probe=live.cloneNode(true);
      probe.removeAttribute('aria-live');
      probe.setAttribute('aria-hidden','true');
      probe.classList.add('measure');
      probe.style.width=width+'px';
      let height=0;
      live.after(probe);
      const fragments=[];
      for (let n=0;n<frames.length;n++)fragments.push(frameMarkup(n));
      probe.innerHTML=fragments.map(x=>'<div class="estimate">'+x+'</div>').join('');
      for(const row of probe.children)height=Math.max(height,row.offsetHeight);
      probe.remove();
      live.style.minHeight=height+'px';
    };
    const observer=new ResizeObserver(size);
    observer.observe(host);
    document.fonts.ready.then(()=>{lastWidth=0;size()});
    return ()=>observer.disconnect();
  }
  window.BookSteps={has:id=>Object.hasOwn(builders,id),mount};
})();
