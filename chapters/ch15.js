(() => {
  const {lesson, code, svg, trace} = turtleLesson;
  const square = `for i in range(4):
    forward(100)
    left(90)`;
  const corners = [[110,140],[210,140],[210,40],[110,40],[110,140]];
  const directions = ['вправо','вверх','влево','вниз','вправо'];
  function frame(n, turns) {
    const [x,y] = corners[n];
    return svg(`Нарисовано сторон — ${n}. Стрелка смотрит ${directions[turns]}`, `
      <rect x="110" y="40" width="100" height="100" fill="none" stroke="#b0a4ce" stroke-dasharray="4 4"/>
      <polyline points="${corners.slice(0,n+1).join(' ')}" stroke="#6740bd" stroke-width="4" fill="none"/>
      <path transform="translate(${x} ${y}) rotate(${-90*turns})" d="M13 0L-8 -8L-4 0L-8 8Z" fill="#bc480e"/>`);
  }
  const steps = [], frames = [frame(0,0)];
  for (let i=0; i<4; i++) {
    steps.push({line:1, set:{i:String(i)}, note:`Начинается повтор № ${i+1}. Стрелка смотрит ${directions[i]}.`},
      {line:2, note:i===3 ? 'Вернулись в начало. Квадрат замкнулся, но стрелка пока смотрит вниз.' : `Прочертили сторону № ${i+1}. Длина каждой стороны равна 100.`},
      {line:3, note:i===3 ? 'Четвёртый поворот вернул исходное направление. В range(4) больше нет чисел.' : `Повернули налево. Следующая сторона пойдёт ${directions[i+1]}.`});
    frames.push(frame(i,i),frame(i+1,i),frame(i+1,i+1));
  }

  lesson({
    number:15, title:'Циклы',
    intro:'Нарисуем эмблему из геометрических фигур. Начнём с квадрата, превратим его в звезду, а затем соберём узор из нескольких фигур.',
    goals:['находить повторяющиеся команды','вычислять угол поворота','вкладывать один цикл в другой','изменять размер фигуры','переносить фигуру в цикле'],
    body:`
      <div class="card" id="ch15-square" data-old="ch15-part-1" data-s>
        <h3><span class="n">1</span>Одна сторона за один повтор</h3>
        <p>У квадрата четыре равные стороны. После каждой стороны направление меняется на 90°. Повторяется пара команд — движение и поворот. Оба действия входят в <b>тело цикла</b> и пишутся с одинаковым отступом.</p>
        ${code(`from turtle import *

speed(3)
pensize(4)
color("indigo")
${square}

hideturtle()
exitonclick()`)}
        <p><code>range(4)</code> даёт числа 0, 1, 2, 3. Переменная <code>i</code> меняется, хотя в самих командах движения её нет.</p>
        <p>Если в образце нет стрелки, перед <code>exitonclick()</code> поставь <code>hideturtle()</code>. Эта команда скрывает только исполнителя, рисунок остаётся. Запусти сначала с <code>speed(3)</code>, чтобы уследить за стрелкой. Для большого узора поставь <code>speed(0)</code> — так рисунок появится сразу, без плавного движения.</p>
      </div>
      <div class="card" id="ch15-polygon" data-old="ch15-part-2" data-s>
        <h3><span class="n">2</span>От квадрата к пятиугольнику</h3>
        <p>Обойди границу правильного многоугольника и вернись в исходное направление. За весь путь ты повернёшься на 360°. Чтобы найти один поворот, раздели 360 на число сторон.</p>
        <figure>
          <div class="experiment" role="group" aria-label="Число сторон">
            ${[3,4,5,6,8].map(n => `<button class="btn" type="button" data-sides="${n}">${n}</button>`).join('')}
          </div>
          <div id="polygon-preview"></div>
          <figcaption id="polygon-caption" aria-live="polite"></figcaption>
        </figure>
        <p>Выбери число сторон. В программе квадрата замени число в <code>range</code> и угол в <code>left</code> по подсказке под рисунком. Длину стороны оставь прежней.</p>
        <div class="note tip"><b class="t">Проверь догадку</b>Если изменить только число повторов на 5, пятая линия ляжет поверх первой. После четырёх поворотов по 90° стрелка уже вернулась на старт.</div>
      </div>
      ${trace(15, 'Зачем четвёртый поворот?',square,'Пунктир показывает будущий квадрат. Проследи за стрелкой после последней стороны.',steps,frames)}
      <div class="card" id="ch15-star" data-old="ch15-part-4" data-s>
        <h3><span class="n">3</span>Звезда для афиши</h3>
        <p>Соедини вершины пятиугольника через одну. Теперь каждый поворот вдвое больше, 72° × 2 = 144°. За пять поворотов стрелка сделает два полных оборота.</p>
        <figure>${svg('Пятиконечная звезда, нарисованная пятью отрезками',`
          <path d="M85 67H235L113.65 155.17L160 12.51L206.35 155.17Z" stroke="indigo" stroke-width="4" fill="none" stroke-linejoin="round"/>
          <circle cx="85" cy="67" r="5" fill="#d45519"/>`)}
          <figcaption>Старт отмечен точкой. Первый отрезок идёт вправо.</figcaption>
        </figure>
        ${code(`from turtle import *

color("indigo")
pensize(4)
for i in range(5):
    forward(150)
    right(144)

hideturtle()
exitonclick()`)}
        <p>Попробуй заменить <code>right</code> на <code>left</code>. С какой стороны от первого отрезка теперь находится одиночная вершина?</p>
      </div>
      <div class="card" id="ch15-radius" data-old="ch15-part-5" data-s>
        <h3><span class="n">4</span>Круги разного размера</h3>
        <p><code>circle(30)</code> рисует окружность радиуса 30. При положительном радиусе центр находится слева от черепашки по ходу движения. Когда она смотрит вправо, центр выше точки старта.</p>
        <figure>${svg('Семь окружностей касаются в одной нижней точке',Array.from({length:7},(_,i) =>
          `<circle cx="160" cy="${150-i*10}" r="${10+i*10}" stroke="navy" stroke-width="2" fill="none"/>`).join(''))}
          <figcaption>Радиус растёт на 10 после каждого круга.</figcaption>
        </figure>
        ${code(`from turtle import *

color("navy")
pensize(2)
radius = 10
while radius <= 70:
    circle(radius)
    radius = radius + 10

hideturtle()
exitonclick()`)}
        <p>После седьмой окружности радиус станет равен 80. Условие ложно, и цикл закончится. Убери знак равенства из условия и предскажи, какой круг исчезнет.</p>
      </div>
      <div class="card wide" id="ch15-pattern" data-old="ch15-part-6" data-s>
        <h3><span class="n">5</span>Как повторить фигуру с поворотом</h3><p>Внутренний цикл рисует одну фигуру. Внешний повторяет готовую фигуру и меняет направление перед следующим повтором. Углы в этих циклах решают разные задачи.</p>
        <details><summary>Если узор состоит из треугольников</summary><p>Для одного равностороннего треугольника повтори три раза движение и поворот на <code>360 / 3 = 120°</code>. Между треугольниками поворачивай на 10°. Для полного оборота нужно 36 повторов, потому что 36 × 10° = 360°. При угле 20° хватит 18 повторов.</p></details>
        <div class="vs"><div>
          <p>Вынесем квадрат в функцию. Внутренний цикл проводит четыре стороны. Внешний вызывает функцию восемь раз и поворачивает каждый следующий квадрат на 45°.</p>
      <div class="route-map">4 стороны → поворот на 45° → следующий квадрат</div>
          <details><summary>Почему вместо восьми квадратов виден один?</summary>
            <p>Квадрат возвращает черепашку в начальную точку с прежним направлением. Если убрать поворот между вызовами, все линии совпадут. Для ряда квадратов со стороной 40 вместо поворота подними перо, пройди 50 шагов вперёд и опусти перо. Между соседями останется 10 шагов.</p>
          </details>
          ${code(`from turtle import *

def square(side):
    for i in range(4):
        forward(side)
        left(90)

speed(0)
color("indigo")
pensize(2)
for j in range(8):
    square(80)
    left(45)

hideturtle()
exitonclick()`)}
        </div><div>
          <figure>${svg('Восемь квадратов с общей вершиной повёрнуты с шагом 45 градусов',Array.from({length:8},(_,i) =>
            `<rect x="0" y="-80" width="80" height="80" transform="rotate(${i*45})" stroke="indigo" stroke-width="2" fill="none"/>`).join(''),'-160 -126 320 252')}
            <figcaption>Общая вершина всех квадратов находится в центре узора.</figcaption>
          </figure>
          <p>Сколько раз сработает <code>forward</code>? Восемь квадратов по четыре стороны дают 32 движения, даже если некоторые линии совпадут.</p>
          <details><summary>Задание. Сделай узор из 12 квадратов</summary>
            <p>Замени <code>range(8)</code> на <code>range(12)</code> и <code>left(45)</code> на <code>left(30)</code>. Поворот внутри функции оставь равным 90°.</p>
          </details>
        </div></div>
      </div>
      <div class="card wide practice" id="turtle-stars" data-s>
        <h3><span class="n">6</span>Практика. Звёздная дорожка</h3>
        <div class="vs">
          <div>
            <p><b>1. Отметь первую точку.</b> Начни в (−200, −100). Нарисуй звезду со стороной 60. За пять поворотов по 144° черепашка снова будет смотреть вправо.</p>
            <p><b>2. Расставь пять звёзд.</b> Каждая следующая звезда начинается на 80 шагов правее и на 50 выше предыдущей. Передвигайся с поднятым пером, иначе между звёздами останутся линии.</p>
            <p>Сначала вычисли координаты третьей и пятой звезды. Проверь свой ответ, переключая шаги на рисунке.</p>
          </div>
          <figure>
            <div id="stars-preview"></div>
            <div class="experiment" role="group" aria-label="Сколько звёзд нарисовано">
              ${[1,2,3,4,5].map(n=>`<button type="button" class="btn" data-stars="${n}">${n}</button>`).join('')}
            </div>
            <figcaption id="stars-caption" aria-live="polite"></figcaption>
          </figure>
        </div>
        <details><summary>Подсказка. Где менять x и y?</summary>
          <p>Пять сторон рисует внутренний цикл в функции <code>star()</code>. Координаты следующей звезды меняй во внешнем цикле, когда все пять сторон готовы.</p>
        </details>
        <details><summary>Сверить программу и проверить последнюю точку</summary>
          ${code(`from turtle import *

def star():
    for side in range(5):
        forward(60)
        right(144)

speed(0)
pensize(3)
color("indigo")
x = -200
y = -100
for i in range(5):
    penup()
    goto(x, y)
    pendown()
    star()
    x += 80
    y += 50

hideturtle()
exitonclick()`)}
          <p>Третья звезда начинается в (−40, 0), пятая в (120, 100). В конце цикла переменные уже равны 200 и 150. Шестой команды <code>goto</code> нет, поэтому в этой точке звезда не появится.</p>
        </details>
        <p><b>3. Сделай узор для кинотеатра.</b> Начни в (−50, −50). Нарисуй четыре квадрата один внутри другого. Каждый следующий квадрат на 20 шагов меньше. Сдвигай начало так, чтобы центр оставался в (0, 0).</p>
        <details><summary>Подсказка. Как сохранить центр?</summary>
          <p>Если сторона уменьшилась на 20, слева и снизу должно освободиться по 10. Значит, к обеим координатам левого нижнего угла прибавляем 10. Сначала рисуем самый большой квадрат.</p>
        </details>
        <details><summary>Сверить решение для четырёх квадратов</summary>
          <div class="vs"><div>
          ${code(`from turtle import *

def tile(side, paint):
    penup()
    goto(-side / 2, -side / 2)
    pendown()
    color(paint)
    begin_fill()
    for i in range(4):
        forward(side)
        left(90)
    end_fill()

tile(100, "black")
tile(80, "lavender")
tile(60, "white")
tile(40, "black")
hideturtle()
exitonclick()`)}
          </div><figure>
            ${svg('Четыре квадрата с общим центром. Чёрный, светло-сиреневый, белый и чёрный.', ['black','lavender','white','black'].map((fill,i)=>
              `<rect x="${110+i*10}" y="${40+i*10}" width="${100-i*20}" height="${100-i*20}" fill="${fill}"/>`).join(''))}
            <figcaption>С каждой стороны видна полоска шириной 10 шагов.</figcaption>
          </figure></div>
        </details>
        <div class="note tip"><b class="t">Найди ошибку</b>Если звёзды стоят в ряд на одной высоте, проверь отступ у <code>y += 50</code>. Когда эта строка стоит после цикла, высота меняется всего раз, уже после рисования.</div>
      </div>`,
    errors:'square overlap radius arrow',
    quiz:[
      ['Сколько повторов даёт range(5)?',['4','5','6'],1,'Числа от 0 до 4 дают пять повторов.'],
      ['Какой поворот нужен для правильного шестиугольника?',['60°','90°','120°'],0,'360° делим на 6.'],
      ['Какой поворот нужен для пятиконечной звезды из примера?',['72°','90°','144°'],2,'Соединяем вершины через одну. Поворот равен 72° × 2.'],
      ['Что делает speed(0)?',['останавливает цикл','убирает плавное движение','прячет стрелку'],1,'Черепашка рисует с максимальной скоростью.'],
      ['Какой радиус будет у третьей окружности из примера?',['20','40','30'],2,'Сначала 10, затем 20, затем 30.'],
      ['Функцию квадрата вызвали 6 раз. Сколько было движений вперёд?',['24','10','6'],0,'Каждый вызов выполняет четыре движения.'],
      ['Первая звезда начинается в (−200, −100). Каждый раз x растёт на 80, y на 50. Где начнётся третья?',['(−120, −50)','(40, 50)','(−40, 0)'],2,'До третьей звезды два перехода. Прибавляем к x дважды по 80, к y дважды по 50.']
    ],
    summary:['В тело цикла помещай весь повторяющийся фрагмент, включая поворот.','При переносе фигур поднимай перо перед <code>goto</code>. <a href="#turtle-help">Повторить команды Turtle</a>.','Для обхода границы правильного многоугольника дели 360° на число сторон.','В узоре один цикл строит фигуру, другой меняет её положение или направление.']
  });

  const buttons = document.querySelectorAll('#ch15 [data-sides]');
  function draw(n) {
    const angle = 360/n;
    const radius = 50/Math.sin(Math.PI/n);
    const points = Array.from({length:n},(_,i) => {
      const a = (2*i-1)*Math.PI/n;
      return [radius*Math.sin(a),radius*Math.cos(a)];
    });
    const r = radius + 18;
    document.getElementById('polygon-preview').innerHTML = svg(`Правильный многоугольник, сторон — ${n}`,
      `<polygon points="${points.join(' ')}" stroke="#6740bd" fill="#eee8ff" stroke-width="3"/>
       <circle cx="${points[0][0]}" cy="${points[0][1]}" r="5" fill="#d45519"/>`,
      `${-r*16/9} ${-r} ${r*32/9} ${2*r}`);
    document.getElementById('polygon-caption').textContent = `360° ÷ ${n} = ${angle}° · range(${n}) и left(${angle})`;
    buttons.forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.sides)===n)));
  }
  buttons.forEach(b => b.onclick = () => draw(Number(b.dataset.sides)));
  draw(5);

  const starButtons = document.querySelectorAll('#turtle-stars [data-stars]');
  function drawStars(count) {
    const last = count-1;
    const x = -200+80*last, y = -100+50*last;
    document.getElementById('stars-preview').innerHTML = svg(
      `Звёзд на рисунке — ${count}. Последняя начинается в точке (${x}, ${y})`, `
      <path d="M-214 0H205M0 -145V148" stroke="#9ba8be" stroke-dasharray="5 5"/>
      <g font-size="17" fill="#44536e"><text x="205" y="-7">x</text><text x="8" y="-132">y</text></g>
      ${Array.from({length:count},(_,i)=>`
        <g transform="translate(${-200+i*80} ${100-i*50})">
          <path d="M0 0H60L11.46 35.27L30 -21.8L48.54 35.27Z" fill="none" stroke="indigo" stroke-width="3" stroke-linejoin="round"/>
          <circle r="5" fill="${i===last?'#c44d0b':'indigo'}"/>
        </g>`).join('')}`, '-220 -150 440 300');
    document.getElementById('stars-caption').textContent =
      `Звезда № ${count} начинается в точке (${x}, ${y}).`;
    starButtons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.stars)===count)));
  }
  starButtons.forEach(b=>b.onclick=()=>drawStars(Number(b.dataset.stars)));
  drawStars(1);
})();
