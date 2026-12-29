/* Fixed, reversible traces of the printed Python programs. No interpreter.
   Coordinates in the model use Turtle's axes. Only the drawing flips y. */
(() => {
  'use strict';
  const WIDTH = 352, HEIGHT = 226;
  const TAU = Math.PI * 2;
  const cos = a => Math.cos(a * TAU / 360);
  const sin = a => Math.sin(a * TAU / 360);
  const round = x => Math.round(x * 1000) / 1000;
  const minus = x => String(x).replace(/^-/, '−');
  const css = tone => 'var(--bd-' + tone + ')';
  const esc = text => String(text).replace(/[&<>"]/g, a =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[a]));
  const pos = (x, y) => 'translate(' + round(x) + ' ' + round(y) + ')';
  const metric = (text, tone = 'ink') => `<span style="color:${css(tone)}">${esc(text)}</span>`;
  const art = contents => `<svg class="bd-art" aria-hidden="true" viewBox="0 0 ${WIDTH} ${HEIGHT}" fill="none" stroke-linejoin="round" stroke-linecap="round" focusable="false">${contents}</svg>`;
  const group = (x, y, a, content) => `<g transform="${pos(x,y)} rotate(${-a})">${content}</g>`;
  const rect = (x, y, w, h, r, tone) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${css(tone)}"/>`;
  const dot = (x, y, radius, tone) =>
    `<circle cx="${round(x)}" cy="${round(y)}" r="${radius}" fill="${css(tone)}"/>`;
  const stroke = (d, tone, width, dash = '') =>
    `<path d="${d}" stroke="${css(tone)}" stroke-width="${width}"${dash ? ' stroke-dasharray="'+dash+'"' : ''}/>`;
  const line = (x, y, u, v, tone = 'guide', width = 2, dash = '') =>
    stroke('M' + [x,y].map(round).join(' ') + 'L' + [u,v].map(round).join(' '),tone,width,dash);
  const label = (x, y, text, tone = 'ink', anchor = 'middle', size = 17, mono = false) =>
    `<text x="${round(x)}" y="${round(y)}" text-anchor="${anchor}" fill="${css(tone)}" font-size="${size}" font-weight="650"${mono ? ' class="bd-mono"' : ''}>${esc(text)}</text>`;
  const guide = pts => poly(pts, 'guide', 2, '4 6');
  const poly = (pts, tone, width = 4, dash) => pts.length < 2 ? '' :
    stroke('M' + pts.map(p => p.map(round).join(' ')).join('L'), tone, width, dash);
  const pointer = (x, y, a, tone, scale = 1) => group(x,y,a,
    `<path transform="scale(${scale})" d="M-12 -10L15 0L-12 10L-7 0Z" fill="${css(tone)}" stroke="${css('paper')}" stroke-width="2"/>`);
  function arc(x, y, from, angle, radius) {
    const p = a => [x + radius * cos(a), y - radius * sin(a)];
    const [xs,ys] = p(from), [xe,ye] = p(from + angle);
    return line(x,y,xs+(xs-x)*.25,ys+(ys-y)*.25,'muted',1.5,'3 5') +
      stroke(`M${xs} ${ys}A${radius} ${radius} 0 0 ${angle > 0 ? 0 : 1} ${xe} ${ye}`, 'accent', 2.4) +
      group(xe,ye,from+angle+(angle>0?90:-90), `<path d="M-5 -4L4 0L-5 4Z" fill="${css('accent')}"/>`);
  }

  // Original characters follow the shell's faceted carapace design. The small
  // concentric mark shows the coordinate that crosses the finish line.
  function racer(x, y, tone, dancing = false) {
    return `<g transform="${pos(x,y)}" class="bd-racer bd-${tone}"><g${dancing?' class="bd-spin"':''}>
      <path d="M-18 -3L-25 0L-18 3Z" fill="var(--bd-shade)"/>
      <path d="M-11 -8C-23 -19 -18 -26 -6 -14L8 -15C20 -29 26 -18 13 -8M-11 8C-23 19 -18 26 -6 14L8 15C20 29 26 18 13 8" fill="var(--bd-shell)"/>
      <path d="M14 -7C32 -17 35 13 17 8L12 5Z" fill="var(--bd-skin)"/>
      <path d="M25 -4L25 -3.5M25 3.5L25 4" stroke="#231f3b" stroke-width="2.8"/>
      <ellipse rx="18.7" ry="15.5" fill="var(--bd-shell)" stroke="var(--bd-shade)" stroke-width="2"/>
      <path d="M-18.5 0H-8M-8 0L-4 -7H4L9 0L4 7H-4ZM9 0H18.5M-4 -7L-8 -14M4 -7L8 -14M-4 7L-8 14M4 7L8 14" stroke="var(--bd-shade)" stroke-width="1.7"/>
      <path d="M-12 -8Q-9 -11 -5 -12" stroke="white" stroke-width="2" opacity=".85"/>
      <circle r="3" fill="white" stroke="var(--bd-shade)" stroke-width="1.5"/>
    </g></g>`;
  }

  // Command selectors refer to the source read from the actual code block.
  // Repeated commands use a one-based occurrence within that example.
  function flag(variant=0) {
    const options=['Флажок из примера', '120° · два обхода', '60° · шесть сторон'];
    if(variant) {
      // The text below the example asks what would happen with six segments.
      // These two variants do not occur literally in the printed program.
      const turn=variant===1 ? 120 : 60, start=variant===1 ? [94,178] : [132,189];
      const length=variant===1 ? 164 : 88, path=[start];
      for(let k=0; k<6; k++) {
        const [x,y]=path[k];
        path.push([x+length*cos(turn*k),y-length*sin(turn*k)]);
      }
      return {options,max:13,at(i) {
        const count=i>6?i-1:i, n=Math.ceil(count/2), a=Math.floor(count/2)*turn%360;
        const [x,y]=path[n], turning=i!==0 && i!==7 && count%2===0;
        const chart=guide(path)+poly(path.slice(0,Math.min(n,3)+1),'accent')+
          poly(path.slice(3,n+1),'orange')+dot(...start,4,'ink')+
          (turning ? arc(x,y,a-turn,turn,22):'') + pointer(x,y,a,i>=7?'orange':'accent');
        const cmd={variant:!i?"color('purple')":i===7?"color('orange')":
          turning?'left('+turn+')':'forward(90)'};
        let note;
        if(!i) note='Изменим пример. Вместо мачты добавим ещё три стороны и сохраним поворот '+turn+'°.';
        else if(i===7) note='Сменим цвет. По оранжевой линии будет видно, куда лягут следующие три отрезка.';
        else if(n===6) note=turn===120?'По каждой стороне прошли дважды. Второй цвет полностью закрыл первый.':'Замкнулись шесть разных сторон. Получился шестиугольник.';
        else if(n===3) note=turn===120?'Третья сторона вернула стрелку в начало. Треугольник уже замкнут.':'После трёх сторон стрелка на другом конце фигуры. До замыкания ещё три отрезка.';
        else if(turning) note='Повернули на '+turn+'°. На рисунке не появилось новой линии.';
        else if(n>3) note=turn===120?'Оранжевая линия легла точно на фиолетовую. Новая сторона не появилась.':'Оранжевая линия продолжила контур. Это новая сторона.';
        else note='Стрелка продвинулась на 90 шагов. Дальше поворот на '+turn+'°.';
        return {cmd,chart,note,stats:metric('Отрезков '+n)+metric('Направление '+a+'°')};
      }};
    }
    const pts = [[116,138],[236,138],[176,138 - 120*sin(60)],[116,138],[116,138+120*50/90]];
    const states = [
      ["color('purple')",0,0,'Фиолетовый цвет выбран. Пунктир показывает будущий контур.'],
      [['forward(90)',1],1,0,'Первая сторона готова. Стрелка всё ещё смотрит вправо.'],
      [['left(120)',1],1,120,'Поворот отсчитывается от продолжения пути. Внутри треугольника остаётся 60°.'],
      [['forward(90)',2],2,120,'Вторая сторона идёт вверх и влево. Длина по-прежнему равна 90.'],
      [['left(120)',2],2,240,'Ещё поворот на 120°. Теперь стрелка направлена к начальной точке.'],
      [['forward(90)',3],3,240,'Треугольник замкнулся. Стрелка вернулась на место, но пока смотрит вниз и влево.'],
      [['left(120)',3],3,0,'Три поворота по 120° дали полный оборот. Нового отрезка нет.'],
      ["color('orange')",3,0,'Следующая линия будет оранжевой. Уже нарисованные стороны сохранят свой цвет.'],
      ['right(90)',3,270,'Поворот вправо на 90° направил стрелку вниз.'],
      ['forward(50)',4,270,'Появилась мачта длиной 50. Теперь флажок готов.']
    ];
    return { options, max: states.length - 1, at(i) {
      const [cmd,n,a,note] = states[i], [x,y] = pts[n];
      const turn = [2,4,6,8].includes(i);
      const chart = guide(pts) + poly(pts.slice(0, Math.min(n,3)+1),'accent') +
        (n===4 ? poly(pts.slice(3),'orange') : '') + dot(...pts[0],4.5,'accent') +
        (turn ? arc(x,y,states[i-1][2],i===8 ? -90 : 120,26) : '') +
        pointer(x,y,a,i>=7?'orange':'accent');
      return {cmd, chart, note, stats:metric('Направление '+a+'°')};
    }};
  }

  function petals() {
    const cx=176, cy=113;
    const point = a => [cx+91*cos(a),cy-91*sin(a)];
    const shapes=Array.from({length:8},(_,i)=>[[cx,cy],point(45*i),point(45*i+60),[cx,cy]]);
    const ruler = { label: 'Готово', max: 8, toFrame: value => value === 8 ? 57 : value*7 };
    return { max:57, ruler, at(i) {
      const part=Math.min(i,56), done=Math.floor(part/7), sub=part%7;
      const copy=Math.min(done,7), n=Math.ceil(sub/2), turned=Math.floor(sub/2);
      const heading=(45*done + turned*120)%360;
      const [x,y]=shapes[copy][n];
      const drawing=shapes.map((pts,j) => j<done?poly(pts,'teal',3.2):'').join('');
      const inner=sub>0 && sub%2===0;
      const chart = (done<8 ? guide(shapes[copy]) : '') + drawing +
        (n ? poly(shapes[copy].slice(0,n+1),'teal',4.2) : '') +
        (inner ? arc(x,y,(heading+240)%360,120,16) :
          i && !sub && i<57 ? arc(cx,cy,45*(done-1),45,37) : '') +
        (i===57?'':pointer(x,y,heading,'teal',.83));
      let cmd,note;
      if(!i) {
        cmd='for copy in range(8):';
        note='Пунктир намечает первую фигуру. Внутри функции повторятся три стороны и три поворота.';
      } else if(i===57) {
        cmd='hideturtle()';
        note='Стрелка скрылась. На рисунке осталось восемь треугольников, всего 24 отрезка.';
      } else if(!sub) {
        cmd='left(45)';
        note=done===8?'Восьмой поворот на 45° вернул начальное направление.':'Внешний цикл повернул стрелку на 45°. Следующий треугольник начнётся из той же точки.';
      } else if(inner) {
        cmd='left(120)';
        note=n===3?'После третьего поворота направление восстановлено. Дальше работает внешний цикл.':'Внутри функции угол всегда равен 120°. Поворачиваемся на месте.';
      } else {
        cmd='forward(size)';
        note=n===3?'Третья сторона замкнула фигуру. Внутри функции остался ещё один поворот.':'Один вызов движения добавил сторону длиной 75. Впереди поворот на 120°.';
      }
      return {cmd, chart, note, slider:done, delay:i<=8?1160:425,
        stats:metric('Фигура '+(copy+1)+' из 8')+metric('Сторона '+(done===8?3:n)+' из 3','teal')};
    }};
  }

  function pair() {
    return { max:3, at(i) {
      const red=i>0, up=i>1, blue=i>2, rx=red?246:106, by=blue?40:180;
      const chart=guide([[246,180],[106,180],[106,40]]) +
        (red ? line(106,180,246,180,'red',4.8) : '') +
        (blue ? line(106,180,106,40,'blue',4.8) : '') +
        dot(106,180,5.5,'accent') +
        pointer(rx,180,0,'red',red?1.18:1.52) + pointer(106,by,up?90:0,'blue',red?1.18:.93) +
        label(red?246:173,213,red?'t1 (40, 0)':'t1 (0, 0)','red','middle',17,true) +
        label(138,blue?46:149,blue?'t2 (0, 40)':'t2 (0, 0)','blue','start',17,true);
      const cmd=["t2.color('blue')",'t1.forward(40)','t2.left(90)','t2.forward(40)'][i];
      const note=[
        'Обе стрелки в одной точке и смотрят вправо. Пунктир показывает, где появятся линии.',
        'Команда дана красной t1. Синяя t2 осталась в начале пути.',
        'Синяя t2 повернулась вверх на месте. Координаты обеих стрелок не изменились.',
        'Обе прошли по 40 шагов. У каждой свой след, потому что направления разные.'
      ][i];
      return {cmd,chart,note,stats:metric('t1 →','red')+metric(up?'t2 ↑':'t2 →','blue')};
    }};
  }

  function pattern() {
    const inks=['red','green','blue'];
    const paths=inks.map((ink,index)=>{
      const points=[[0,0]];
      for (let k=0;k<60;k++) {
        const [x,y]=points[k], a=index*120+5*k;
        points.push([x+5*cos(a),y+5*sin(a)]);
      }
      return points.map(([x,y])=>[176+x*.97,126-y*.97]);
    });
    const ghosts=paths.map(p=>guide(p)).join('');
    return {
      max:180, ruler:{label:'Проходы',max:60,toFrame:n=>3*n},
      // The first pass is slow enough to read every call. Thereafter autoplay
      // shows completed passes so the three code lines never flash in a loop.
      // Manual stepping always advances by just one call.
      advance:i=>i>=3 && i%3===0 ? i+3 : i+1,
      at(i) {
        const complete=Math.floor(i/3), j=(i+2)%3;
        const counts=inks.map((_,k)=>complete+Number(i%3>k));
        const angles=counts.map((n,k)=>(5*n+120*k)%360);
        const sections=paths.map((pts,k)=>poly(pts.slice(0,counts[k]+1),inks[k],3.6)).join('');
        const markers=paths.map((pts,k)=>{
          const [x,y]=pts[counts[k]];
          return pointer(x,y,angles[k],inks[k],counts[k]<4 ? .48 : .69);
        });
        // At normal scale the first move is only about four screen pixels.
        // Magnify just the first pass; each pointer's tail starts at the origin.
        let zoom='';
        if(i<=3) {
          zoom='<circle cx="56" cy="54" r="46" fill="'+css('paper')+'" stroke="'+css('guide')+'" stroke-width="1.5"/>';
          inks.forEach((ink,k)=>{
            const [u,v]=paths[k][counts[k]], a=angles[k];
            const x=56+6*(u-176), y=54+6*(v-126);
            if(counts[k]) zoom+=line(56,54,x,y,ink,3);
            const offset=counts[k]?0:7;
            zoom+=pointer(x+offset*cos(a),y-offset*sin(a),a,ink,.86);
          });
          zoom+=dot(56,54,2.5,'ink')+label(51,120,'×6','muted');
        }
        const chart=ghosts+sections+markers.join('')+zoom+
          label(248,40,'t1','red','middle',18,true)+line(230,38,212,38,'red',1.8)+
          label(37,165,'t2','green','middle',18,true)+line(54,160,74,157,'green',1.8)+
          label(314,143,'t3','blue','middle',18,true)+line(296,139,276,135,'blue',1.8);
        const cmd=i?'step(t'+(j+1)+')':'for turn in range(60):';
        let note;
        if(!i) note='Все три стрелки в центре. Старт показан крупнее. Пунктир намечает следы. Один шаг — вызов step.';
        else if(i===180) note='Каждая прошла 60 отрезков и повернула на 300°. До полного оборота осталось 60°.';
        else if(i===3) note='Завершён первый проход цикла. У каждой стрелки направление изменилось на 5°. Разница по-прежнему 120°.';
        else if(i%3===0) note='Синяя t3 сделала свой шаг. Все три вызова этого прохода завершены.';
        else note=(j===0?'Красная t1':'Зелёная t2')+' прошла 5 шагов и повернулась на 5°. Следующая команда у t'+(j+2)+'.';
        const stats=angles.map((a,k)=>metric('t'+(k+1)+' '+a+'°',inks[k])).join('');
        return {cmd,chart,note,stats,slider:complete,delay:i<=3?1650:380};
      }
    };
  }

  // Final rounds recorded by the Python checks in the editorial package.
  const heats = [
    [198,197,3,6,'Раунд из текста'],
    [193,197,7,3,'Ничья'],
    [197,192,6,4,'Победа красной'],
    [174,197,4,6,'Победа синей']
  ];
  function race(variant=0) {
    const [r,b,rs,bs]=heats[variant], red=r+rs, blue=b+bs, best=Math.max(red,blue);
    const tie=red===blue, redWins=best===red, blueWins=best===blue;
    const winner=tie?'Ничья':redWins?'Победила красная':'Победила синяя';
    const start=Math.min(r,b), x=value => 104+210*(value-start)/(Math.max(red,blue,202)-start);
    const frames=[
      ['blue_step = randint(2, 7)','Последний раунд крупным планом. Уже выбраны шаги для красной (+'+rs+') и синей (+'+bs+').'],
      ['t1.forward(red_step)', 'Красная сделала шаг. '+r+' + '+rs+' = '+red+'. '+(red>=200?'Она уже на финише, но ход синей ещё впереди.':'Теперь ход синей.')],
      ['t2.forward(blue_step)', 'Синяя тоже сделала шаг. '+b+' + '+bs+' = '+blue+'. Теперь можно снова проверить условие цикла.'],
      ['while t1.xcor() < finish and t2.xcor() < finish:', (red>=200?'У красной уже '+red:'У синей уже '+blue)+'. Условие «обе левее 200» ложно. Нового раунда не будет.'],
      ['red_x = t1.xcor()', 'Сохраним '+red+' для красной. Это значение останется в red_x, даже если она уйдёт с дорожки.'],
      ['blue_x = t2.xcor()', 'У синей запомним '+blue+'. Координаты обеих участниц теперь можно сравнить.'],
      ['best = max(red_x, blue_x)', 'max('+red+', '+blue+') даёт '+best+'. '+(tie?'Обе достигли этого значения.':'Этого значения достигла только '+(redWins?'красная.':'синяя.'))],
      ['if red_x == best:', redWins?'У красной x = '+best+'. Ей предстоит танец в центре.':'У красной '+red+', меньше '+best+'. Её танец пропускаем.']
    ];
    if(redWins) frames.push(['dance(t1)', 'Красная перешла в центр и сделала полный оборот. Значение red_x осталось равным '+red+'.','red']);
    frames.push(['if blue_x == best:', blueWins ?
      (tie?'Второй if проверяется отдельно. У синей тоже '+best+'. Она тоже станцует.':'У синей '+best+'. Это лучший результат. Осталось вызвать её танец.') :
      'У синей '+blue+', меньше '+best+'. Второй танец пропускаем. Победила красная.']);
    if(blueWins) frames.push(['dance(t2)',tie?'Ничья. Обе станцевали по очереди. В центре синяя перекрыла красную.':'Победила синяя. Она перешла в центр и сделала полный оборот. На дорожке отмечен её результат.','blue']);
    return {options:heats.map(h=>h[4]),max:frames.length-1,at(i) {
      const [cmd,note,dances]=frames[i];
      const rd=redWins && i>=8, bd=dances==='blue', dance=bd||rd;
      const rx=i>=1 ? red : r, bx=i>=2 ? blue : b;
      const lane=(tone,name,y,v,gone)=>{
        const cx=x(v);
        return rect(65,y-25,280,50,12,tone+'Track')+
          label(34,y-4,name,tone,'middle',18,true)+label(34,y+16,v,tone,'middle',17,true)+
          line(x(200),y-25,x(200),y+25,'ink',2,'5 5')+
          (gone ? dot(cx,y,8,tone)+dot(cx,y,4,'paper') : racer(cx,y,tone));
      };
      const chart=label(x(200),26,'Финиш 200','ink','middle',17)+
        lane('blue','t2',65,bx,bd)+lane('red','t1',126,rx,rd)+
        (dance ? racer(74,190,bd?'blue':'red',!!dances)+label(119,196,'Танец в центре (0, 0)','ink','start') :
          label(176,193,i>=6?winner:'Смотрим на центр панциря','muted'));
      const stats=i>=6?metric('best = '+best,'accent')+metric(winner):
        metric('t1 · '+r+(i>=1?' → '+rx:''),'red')+metric('t2 · '+b+(i>=2?' → '+bx:''),'blue');
      return {cmd,chart,stats,note,delay:dances?2100:1850};
    }};
  }

  function hits() {
    const targets=[[0,0],[90,-13],[-55,-62]];
    const coords=point=>'('+point.map(minus).join(', ')+')';
    const draw=([x,y])=>[WIDTH/2+x,HEIGHT/2-y];
    return {events:true,max:3,at(i,click) {
      const old=targets[Math.max(i-1,0)], target=targets[i], miss=click?.miss;
      const where=click?.point;
      const cmd=miss?'target.onclick(hit)':['target.onclick(hit)','target.points += 1','target.clear()','target.hideturtle()'][i];
      const last=i===3;
      const msg= i>0 ? label(...draw(old),last?'Три попадания':i,'ink',last?'start':'middle',last?20:27) : '';
      const chart=label(176,31,target?'Центр цели '+coords(target):'Цель скрыта','muted')+msg;
      const stats=metric('Попаданий '+i,'accent')+metric('Щелчок '+(where?coords(where):'—'));
      let note;
      if(miss) note='Промах. Обработчик hit не вызван. Счёт и положение цели прежние.';
      else if(!i) note='Нажми на круг или рядом с ним. Обработчик hit сработает только при попадании в цель.';
      else if(last) note='Обработчик увеличил счёт до 3. Проверка 3 < 3 ложна. Вместо круга появилась надпись.';
      else if(i===2) note='Метод clear стёр цифру 1, но сохранил счёт. Цифра 2 появилась в прежнем центре '+coords(old)+'.';
      else note='Обработчик hit оставил цифру 1 в прежнем центре '+coords(old)+'. У круга теперь новый центр.';
      return {cmd,chart,note,stats,target:target&&draw(target)};
    }};
  }

  function distance() {
    const frames=[
      ['goal.goto(60, 0)','Цель на отметке 60. Расстояние считаем между центрами, даже если края значков уже близко.'],
      ['player.goto(30, 0)','Игрок остановился на отметке 30. Расстояние до цели равно 60 − 30, то есть 30.'],
      ['gap = self.distance(other.xcor(), other.ycor())','Метод distance вернул 30. Теперь это число хранится в gap.'],
      ['return gap < 30','Равно 30 — ещё не меньше 30. Метод возвращает False.'],
      [['print(player.is_collide(goal))',1],'В первой строке вывода появится False. По нашему правилу касания пока нет.'],
      ['player.goto(31, 0)','Центр игрока сдвинулся всего на один шаг. Теперь между центрами 60 − 31 = 29.'],
      ['gap = self.distance(other.xcor(), other.ycor())','Снова определяем расстояние. В этот раз gap равно 29.'],
      ['return gap < 30','Теперь 29 < 30. Метод возвращает True. По правилу игры это касание.'],
      [['print(player.is_collide(goal))',2],'На второй строке появится True. Для касания центрам не пришлось совпадать.']
    ];
    return {max:frames.length-1,at(i) {
      const val=i===0?0:i<5?30:31, gap=60-val, x=44+4.4*val;
      const checked=i===3||i===4||i>=7, answer=gap<30?'True':'False';
      const ink=checked&&gap<30?'teal':'accent';
      const chart=label(x,40,'Игрок')+label(308,40,'Цель','accent')+
        line(44,91,308,91,'guide',2)+dot(x,91,16,'ink')+dot(x,91,3,'paper')+
        pointer(308,91,0,'accent',1.55)+dot(308,91,3,'paper')+
        label(x,131,val,'ink','middle',18,true)+label(308,131,60,'accent','middle',18,true)+
        line(x,146,x,159,ink)+line(308,146,308,159,ink)+line(x,153,308,153,ink)+
        label((x+308)/2,183,'Расстояние '+gap,ink,'middle',17);
      return {cmd:frames[i][0],note:frames[i][1],chart,
        stats:metric('x = '+val)+metric(checked?gap+' < 30 → '+answer:'До цели '+gap,ink)};
    }};
  }

  function shuttle() {
    let from=-50,to=50,x=from;
    const stride=30, positions=[{x,from,to}];
    for(let k=0;k<6;k++) {
      const left=Math.abs(to-x);
      if(left<=stride) {
        x=to;
        [from,to]=[to,from];
      } else x+=Math.sign(to-x)*stride;
      positions.push({x,from,to,left});
    }
    const axis=value=>176+2.54*value;
    return {max:6,at(i) {
      const {x,from,to,left}=positions[i], remaining=Math.abs(to-x), backwards=to<from;
      const p=axis(x), turned=left<=stride;
      const cmd=!i?'block.set_move(-50, 0, 50, 0)':turned?'block.make_step()':'self.forward(self.step)';
      const chart=label(axis(from),40,'Старт','muted')+label(axis(to),40,'Конец','muted')+
        line(49,100,303,100,'guide',3)+
        line(axis(from),100,p,100,'red',3.5)+
        Array.from({length:11},(_,k)=>line(49+25.4*k,94,49+25.4*k,106,'muted',k%5?1.5:2.5)).join('')+
        [-50,0,50].map(value=>label(axis(value),142,minus(value),'muted','middle',17,true)).join('')+
        rect(p-15,85,30,30,3,'red')+
        group(p,100,backwards?180:0,stroke('M-7 0H7M1 -6L7 0L1 6','paper',2.5))+
        label(176,194,remaining<stride?'Осталось '+remaining+', обычный шаг '+stride:'До конца '+remaining,remaining<stride?'red':'muted');
      let note;
      if(!i) note='От старта до конца 100 шагов. За один вызов make_step квадрат пройдёт не больше 30.';
      else if(turned) note='Вместо полного шага прошли последние '+left+'. Метод set_move поменял концы местами и направил квадрат влево.';
      else if(remaining<stride) note='Полный шаг с 40 на 70 увёл бы квадрат за край. До конца пути осталось всего 10.';
      else if(i===6) note='Шестой вызов завершён. После разворота координата уменьшалась на 30 при каждом шаге.';
      else note='До конца было '+left+', больше 30. Квадрат сдвинулся '+(backwards?'влево':'вправо')+' на полный шаг.';
      return {cmd,chart,note,stats:metric('x = '+minus(x),'red')+metric(i?'Вызов '+i+' из 6':'Старт')};
    }};
  }

  const recipes = {
    '41-flag':     ['Повороты и след', flag],
    '42-petals':   ['Два цикла в одном узоре', petals],
    '51-pair':     ['Чья команда?', pair],
    '51-pattern':  ['Три линии по очереди', pattern],
    '51-race':     ['Последний раунд', race],
    '52-hits':     ['Щелчок и обработчик', hits],
    '56-distance': ['Расстояние между центрами', distance],
    '56-shuttle':  ['Короткий шаг и разворот', shuttle]
  };

  // Match the actual source rather than storing fragile line numbers.
  function lineFor(command,source) {
    if(command.variant) return 0;
    const [text,occurrence]=Array.isArray(command)?command:[command,1];
    let seen=0;
    return source.findIndex(line=>line===text && ++seen===occurrence)+1;
  }

  const icons={
    play:'M6 3L19 11L6 19Z',
    pause:'M6 4V18M16 4V18',
    next:'M4 4L15 11L4 18ZM18 4V18',
    reset:'M3 4V10H9M3 10A8 8 0 1 1 5 16'
  };
  const icon=key=>`<svg aria-hidden="true" focusable="false" viewBox="0 0 22 22" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`;
  const button=(action,key,text)=>`<button type="button" class="bd-btn bd-${action}">${icon(key)}<span>${text}</span></button>`;

  function mount(host,id,code,onLine=()=>{}) {
    const recipe=recipes[id];
    if (!recipe) return () => {};
    const [title,make]=recipe, source=code.split(/\r?\n/).map(s=>s.trim());
    const signals=new AbortController();
    const listen=(el,type,handler)=>el.addEventListener(type,handler,{signal:signals.signal});
    const find=cls=>host.querySelector('.bd-'+cls);
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let model=make(), index=0, timer=0, playing=false;
    const {options,ruler,events}=model;
    host.innerHTML=`<div class="bd-demo" data-model="${id}" role="group" aria-label="Демонстрация. ${title}">
      <div class="bd-head">
        <div class="bd-heading"><strong>${title}</strong><span class="bd-kind">Демонстрация</span></div>
        ${options ? `<select class="bd-select" aria-label="Вариант. ${title}">${options.map((opt,i)=>`<option value="${i}">${opt}</option>`).join('')}</select>` : ''}
      </div>
      <div class="bd-body">
        <div class="bd-visual">
          <div class="bd-stage">
            <div class="bd-scene">
              <div class="bd-plot"></div>
              ${events ? `<button type="button" class="bd-hit" aria-label="Нажать на цель"></button>
              <button type="button" class="bd-miss" aria-label="Нажать мимо цели"></button>` : ''}
            </div>
          </div>
          ${ruler ? `<label class="bd-range"><span>${ruler.label} <span class="bd-count"></span></span><input type="range" aria-label="${ruler.label}" min="0" max="${ruler.max}" value="0"></label>` : ''}
        </div>
        <div class="bd-info">
          <div class="bd-command"><span class="bd-num"></span><code class="bd-source bd-mono"></code></div>
          <div class="bd-stats"></div>
          <div class="bd-note"></div>
          <div class="bd-controls">
            ${events ? '' : button('step','next','Шаг')+button('run','play','Пуск')}
            ${button('reset','reset','Сначала')}
          </div>
        </div>
        <div class="bd-live" role="status" aria-atomic="true"></div>
      </div>
    </div>`;
    const plot=find('plot'), num=find('num'), sourceLine=find('source'), note=find('note');
    const stats=find('stats'), live=find('live'), run=find('run'), step=find('step'), reset=find('reset');
    const scene=find('scene'), hit=find('hit'), miss=find('miss'), slider=find('range')?.querySelector('input');
    const stop=()=>{
      playing=false;
      clearTimeout(timer);
    };
    const advance=()=>model.advance?model.advance(index):index+1;
    const render=(next,event,paused=false)=>{
      index=next;
      const frame=model.at(next,event), line=lineFor(frame.cmd,source);
      const atEnd=next===model.max;
      if(atEnd) stop();
      const command=line?source[line-1]:frame.cmd.variant||(Array.isArray(frame.cmd)?frame.cmd[0]:frame.cmd);
      num.textContent=event?.miss?'Обработчик не вызван':line ? 'Строка '+line : frame.cmd.variant?'Вариант из текста':'Команда модели';
      const colored=window.BookExamples?.highlight?.(command) ?? esc(command);
      // Prefer a natural break after an opening parenthesis on narrow phones.
      sourceLine.innerHTML=colored.replace(/\((?!\))/g,'(<wbr>');
      stats.innerHTML=frame.stats;
      note.textContent=frame.note;
      if(paused) {
        // A method call is a single step. Preserve the completed pose, never
        // start a second spin when the reader presses Pause during a dance.
        plot.querySelector('.bd-spin')?.classList.remove('bd-spin');
      } else plot.innerHTML=art(frame.chart);
      if(events) {
        if(atEnd && (hit===document.activeElement || miss===document.activeElement)) reset.focus({preventScroll:true});
        hit.hidden=miss.hidden=atEnd;
        if(!atEnd) {
          hit.style.left=(frame.target[0]*100/WIDTH)+'%';
          hit.style.top=(frame.target[1]*100/HEIGHT)+'%';
          hit.setAttribute('aria-label','Нажать на цель. '+plot.querySelector('text').textContent);
        }
      } else {
        const action=playing?'Пауза':atEnd?'Повтор':'Пуск';
        if(run.textContent!==action) run.innerHTML=icon(playing?'pause':'play')+'<span>'+action+'</span>';
        step.setAttribute('aria-disabled',String(atEnd));
        if(slider) {
          const count=frame.slider+' из '+ruler.max;
          find('count').textContent=count;
          slider.value=String(frame.slider);
          slider.setAttribute('aria-valuetext',count);
        }
      }
      if(!playing) {
        const values=Array.from(stats.children,n=>n.textContent).join('. ');
        const labels=['51-pair','52-hits','56-shuttle'].includes(id) ?
          Array.from(plot.querySelectorAll('text'),n=>n.textContent).join('. '):'';
        live.textContent=[num.textContent,sourceLine.textContent,values,labels,frame.note].filter(Boolean).join('. ');
      }
      onLine(next && !event?.miss ? line : 0);
      if(playing) {
        const delay=Math.max(frame.delay||1650,reduced.matches?550:0);
        timer=window.setTimeout(()=>{
          if(playing && host.isConnected) render(advance());
        },delay);
      }
    };
    listen(reset,'click',()=>{
      stop();
      render(0);
      if(events) hit.focus({preventScroll:true});
    });
    if(events) {
      const click=(evt,outside)=>{
        if(index===model.max) return;
        const bounds=scene.getBoundingClientRect();
        // Space/Enter has no pointer location. Use the target centre for
        // keyboard hits and leave a keyboard miss without a coordinate.
        const point=evt.detail ? [
          Math.round((evt.clientX-bounds.left)*WIDTH/bounds.width-WIDTH/2),
          Math.round(HEIGHT/2-(evt.clientY-bounds.top)*HEIGHT/bounds.height)
        ] : outside ? null : model.at(index).target.map((v,k)=>k?HEIGHT/2-v:v-WIDTH/2);
        render(index+(outside?0:1),{miss:outside,point});
      };
      listen(hit,'click',e=>click(e,false));
      listen(miss,'click',e=>click(e,true));
      listen(find('stage'),'click',e=>{
        if(e.target===e.currentTarget) click(e,true);
      });
    } else {
      listen(step,'click',()=>{
        if(index===model.max) return;
        stop();
        render(index+1);
      });
      listen(run,'click',()=>{
        if(playing) {
          stop();
          render(index,null,true);
        } else {
          playing=true;
          render(index===model.max?0:advance());
        }
      });
      if(slider) listen(slider,'input',()=>{
        stop();
        render(ruler.toFrame(Number(slider.value)));
      });
      if(options) listen(find('select'),'change',e=>{
        stop();
        model=make(Number(e.target.value));
        render(0);
      });
    }
    render(0);
    return ()=>{
      stop();
      signals.abort();
      onLine(0);
    };
  }

  window.BookDemos={ids:Object.keys(recipes),mount};
})();
