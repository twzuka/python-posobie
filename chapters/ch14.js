(() => {
  const {lesson, code, svg, trace} = turtleLesson;
  const route = `side = 80
forward(side)
left(90)
forward(side)
right(90)
forward(side)`;
  const steps = [
    {line:1, set:{side:'80'}, note:'Запомнили длину отрезка. Стрелка смотрит вправо из точки (0, 0).'},
    {line:2, note:'Прошли 80 вправо. Теперь мы в точке (80, 0).'},
    {line:3, note:'Повернулись налево. Координаты те же, а нос стрелки смотрит вверх.'},
    {line:4, note:'Теперь вперёд означает вверх. Пришли в (80, 80).'},
    {line:5, note:'Правый поворот вернул прежнее направление. Снова смотрим вправо.'},
    {line:6, note:'Закончили ступеньку в точке (160, 80). Что поменяется, если взять side = 40?'}
  ];
  const frames = [[0,0,0],[0,0,0],[80,0,0],[80,0,-90],[80,80,-90],[80,80,0],[160,80,0]]
    .map(([x,y,angle], i) => svg(`Точка (${x}, ${y}), направление ${angle ? 'вверх' : 'вправо'}`, `
      <path d="M48 22V152M28 132H278" stroke="#a2afbf" fill="none"/>
      <g fill="#48546b" font-size="13"><text x="14" y="148">0</text><text x="280" y="136">x</text><text x="34" y="20">y</text>
      <text x="120" y="150">80</text><text x="195" y="150">160</text><text x="20" y="56">80</text></g>
      <path d="M48 132${i >= 2 ? 'H128' : ''}${i >= 4 ? 'V52' : ''}${i >= 6 ? 'H208' : ''}" stroke="#08766b" stroke-width="4" fill="none"/>
      <path transform="translate(${48+x} ${132-y}) rotate(${angle})" d="M13 0L-8 -8L-4 0L-8 8Z" fill="#bc480e"/>`));

  lesson({
    number:14, title:'Линейные алгоритмы',
    intro:'Нарисуем кораблик на плитке и разберёмся, как поставить парус точно над палубой.',
    goals:['управлять черепашкой','задавать длину и угол','находить точку по координатам','менять цвет и заливку','рисовать окружности'],
    body:`
      <div class="card wide nos"><a href="#turtle-help">Шпаргалка по Turtle</a> · <a href="#chproject">Проект «Городская среда» →</a></div>
      <div class="card" id="ch14-start" data-old="ch14-part-1" data-s>
        <h3><span class="n">1</span>Как начать рисунок в Turtle</h3><p>В Turtle команды двигают стрелку по экрану. Пока перо опущено, за стрелкой остаётся линия. Для простого узора достаточно задать длину каждой линии и угол поворота.</p>
        <p>Первая строка <code>from turtle import *</code> подключает команды рисования. В обычном окне один шаг соответствует одному пикселю — крошечной точке изображения.</p>
        <p><b>Исполнитель</b> — тот, кто выполняет команды. Наш исполнитель выглядит как стрелка. В начале она стоит в центре окна, смотрит вправо и держит перо на бумаге.</p>
        ${code(`from turtle import *

pensize(4)
color("teal")
forward(100)
left(90)
forward(60)
exitonclick()`)}
        <p>Получился уголок. Команда <code>pensize(4)</code> задаёт толщину линии, <code>color("teal")</code> выбирает бирюзовый цвет. Звёздочка в первой строке позволяет писать <code>forward</code> без приставки <code>turtle.</code></p>
        <div class="note tip"><b class="t">Как рассмотреть рисунок</b>На уровнях «Ваш уют» автопроверке нужен вызов <code>exitonclick()</code> в конце программы. Окно с рисунком закроется, когда ты щёлкнешь внутри него.</div>
      </div>
      <div class="card" id="ch14-turn" data-old="ch14-part-2" data-s>
        <h3><span class="n">2</span>Как повернуть за угол</h3>
      <p><code>left(90)</code> и <code>right(90)</code> поворачивают стрелку на месте. Число в скобках задаёт градусы. Чтобы увидеть новый отрезок, после поворота нужна команда движения.</p>
        <p>Если в начале стрелка смотрит вправо, то после <code>left(90)</code> она смотрит вверх. Команда <code>forward(100)</code> проведёт отрезок вверх на 100 шагов. Если вместо неё выполнить <code>backward(100)</code>, линия пойдёт вниз, а направление стрелки сохранится.</p>
        <figure>${svg('Прямой угол и поворот на 120 градусов у вершины треугольника',`
          <path d="M15 130H103V42M184 130H288L236 40Z" fill="none" stroke="teal" stroke-width="4"/>
          <path d="M103 130H151M288 130H317" stroke="#798697" stroke-dasharray="4 3"/>
          <path d="M128 130A25 25 0 0 0 103 105M311 130A23 23 0 0 0 276.5 110" stroke="#bc480e" fill="none" stroke-width="2"/>
          <path d="M66 123L78 130L66 137M96 61L103 49L110 61M228 123L240 130L228 137M265 104L265 90L277 97" stroke="teal" stroke-width="3" fill="none"/>
          <g fill="#943806" font-size="15"><text x="114" y="96">90°</text><text x="278" y="91">120°</text></g>`)}
          <figcaption>Поворот считаем от продолжения пути. Оно показано пунктиром.</figcaption>
        </figure>
        <p>В квадрате четыре одинаковых поворота по 90°. В равностороннем треугольнике три поворота по 120°. Внутри треугольника угол 60°, а черепашке нужно повернуть на 180° − 60°.</p>
        <p>Пока команды идут одна за другой. Такой алгоритм называют <b>линейным</b>. Даже если линия на рисунке ломаная!</p>
      </div>
      ${trace(14, 'Куда ведёт ступенька?',route,'Модуль уже подключён. Перед каждым шагом угадай, сдвинется ли стрелка.',steps,frames)}
      <div class="card" id="ch14-goto" data-old="ch14-part-4" data-s>
        <h3><span class="n">3</span>Как попасть в точку</h3>
        <p>Начало координат <code>(0, 0)</code> в центре окна. Первое число <b>x</b> растёт вправо, второе <b>y</b> растёт вверх. Отрицательные числа ведут влево от центра или ниже него.</p>
        <figure>${svg('Парус начинается в точке (0, 10), корпус в точке (−100, 0)',`
          <path d="M15 108H306M160 5V173" stroke="#9aa7b6"/>
          <path d="M60 108H260L225 148H95Z" fill="skyblue" stroke="navy" stroke-width="3"/>
          <path d="M160 98V18L240 98Z" fill="gold" stroke="navy" stroke-width="3"/>
          <circle cx="60" cy="108" r="4" fill="navy"/><circle cx="160" cy="98" r="4" fill="navy"/>
          <g font-size="13" fill="#33405b"><text x="23" y="98">(−100, 0)</text><text x="108" y="89">(0, 10)</text><text x="301" y="99">x</text><text x="144" y="16">y</text></g>`)}
          <figcaption>Корпус начинается слева от центра. Парус поднят над ним на 10 шагов.</figcaption>
        </figure>
        <p><code>goto(-100, 0)</code> отправляет стрелку прямо в заданную точку из любого места. Направление при этом сохраняется.</p>
        <p>Чтобы перейти от корпуса к парусу без следа, подними перо командой <code>penup()</code>. После перехода опусти его командой <code>pendown()</code>.</p>
        <div class="note tip"><b class="t">Как нарисовать второй парус?</b>Добавь второй парус слева. Начни в (−10, 10), поднимись в (−10, 70), затем иди в (−70, 10) и замкни контур. Вставь команды перед <code>hideturtle()</code>.</div>
      </div>
      <div class="card" id="ch14-boat" data-old="ch14-part-5" data-s>
        <h3><span class="n">4</span>Кораблик для плитки</h3>
        <p>В <code>color("navy", "gold")</code> первый аргумент задаёт цвет контура, второй — цвет заливки. При одном аргументе оба цвета одинаковы. Отметь начало фигуры командой <code>begin_fill()</code>, обведи контур и заверши заливку командой <code>end_fill()</code>.</p>
        ${code(`from turtle import *

pensize(3)
penup()
goto(-100, 0)
pendown()
color("navy", "skyblue")
begin_fill()
goto(100, 0)
goto(65, -40)
goto(-65, -40)
goto(-100, 0)
end_fill()

penup()
goto(0, 10)
pendown()
color("navy", "gold")
begin_fill()
goto(0, 90)
goto(80, 10)
goto(0, 10)
end_fill()

hideturtle()
exitonclick()`)}
        <p><code>hideturtle()</code> прячет стрелку. Рисунок остаётся на месте.</p>
      </div>
      <div class="card wide practice" id="turtle-circles" data-s>
        <h3><span class="n">5</span>Практика. Два иллюминатора</h3>
        <p>Нарисуй два круглых окна на одной высоте. Как перейти от первого окна ко второму, не оставив между ними линию?</p>
        <h4>Что помнит черепашка</h4>
        <p>Начни в (0, 0) лицом вправо с опущенным пером. Двигайся по таблице сверху вниз. Какой командой можно изменить место без линии?</p>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Команда</th><th scope="col">x, y</th><th scope="col">Куда смотрит</th><th scope="col">Перо</th><th scope="col">Цвет</th></tr></thead><tbody><tr><td>color("blue")</td><td>0, 0</td><td>→ вправо</td><td>внизу</td><td>синий</td></tr><tr><td>penup()</td><td>0, 0</td><td>→ вправо</td><td>вверху</td><td>синий</td></tr><tr><td>goto(0, -30)</td><td>0, −30</td><td>→ вправо</td><td>вверху</td><td>синий</td></tr><tr><td>pendown()</td><td>0, −30</td><td>→ вправо</td><td>внизу</td><td>синий</td></tr><tr><td>circle(30)</td><td>0, −30</td><td>→ вправо</td><td>внизу</td><td>синий</td></tr></tbody></table></div>
        <p>Центр круга на 30 шагов слева по ходу движения. При старте вправо он окажется в (0, 0). Если в той же точке старта смотреть вверх, центр сместится в (−30, −30).</p>
        <div class="vs">
          <div>
            <p>На новой плитке будут два круглых окна. У каждого радиус 30. Центры должны оказаться в точках (−60, 0) и (60, 0). Где поставить перо перед первым кругом?</p>
            <p>Команда <code>circle(30)</code> начинает окружность в точке, где стоит черепашка. Если стрелка смотрит вправо, центр окажется на 30 шагов выше. После полного круга стрелка вернётся к началу и снова будет смотреть вправо.</p>
            <p>Выбери высоту старта и попробуй совместить оба центра с горизонтальной осью.</p>
          </div>
          <figure>
            <div id="ports-preview"></div>
            <div class="experiment" role="group" aria-label="Координата y в обеих командах goto">
              ${[-30,0,30].map(y=>`<button type="button" class="btn" data-port-y="${y}">y = ${y}</button>`).join('')}
            </div>
            <figcaption id="ports-caption" aria-live="polite"></figcaption>
          </figure>
        </div>
        <p><b>1. Поставь перо.</b> Нарисуй левое окно с тёмно-синим ободком. Проверь, что его верхняя точка лежит на высоте 30.</p>
        <p><b>2. Добавь второе окно.</b> Перейди вправо без следа и закрась оба окна голубым. Сравни команды для первого и второго окна.</p>
        <details><summary>Подсказка. Как найти высоту старта?</summary>
          <p>Вычти радиус из высоты центра. Для обоих окон получается 0 − 30 = −30. При переходе между окружностями подними перо.</p>
        </details>
        <details><summary>Сверить решение для двух окон</summary>
          ${code(`from turtle import *

pensize(3)
color("navy", "skyblue")
penup()
goto(-60, -30)
pendown()
begin_fill()
circle(30)
end_fill()

penup()
goto(60, -30)
pendown()
begin_fill()
circle(30)
end_fill()

hideturtle()
exitonclick()`)}
        </details>
        <p><b>3. Перенеси окна на кораблик.</b> Уменьши радиус до 10. Расположи центры в точках (−35, −20) и (35, −20) внутри корпуса.</p>
        <details><summary>Проверить координаты и порядок команд</summary>
          <p>В программе кораблика после паруса, перед <code>hideturtle()</code>, вставь обе части с окнами от <code>pensize(3)</code> до второго <code>end_fill()</code>. Поставь <code>goto(-35, -30)</code> и <code>goto(35, -30)</code>, в обоих местах замени радиус на 10. Выбери для заливки белый цвет, чтобы окна выделялись на голубом корпусе.</p>
        </details>
      </div>
      <div class="card wide practice" id="turtle-help" data-s>
        <h3>Шпаргалка по командам Turtle</h3>
        <p>В примерах мы подключаем команды строкой <code>from turtle import *</code>. При записи <code>import turtle</code> добавляй имя модуля, например <code>turtle.forward(50)</code>.</p>
        <details open id="turtle-move"><summary>Движение, повороты и координаты</summary>
          <ul>
            <li><code>forward(50)</code> — пройти 50 шагов вперёд. <code>backward(50)</code> — отступить на 50 без разворота.</li>
            <li><code>left(90)</code> и <code>right(90)</code> — повернуться на 90° влево и вправо соответственно.</li>
            <li><code>goto(x, y)</code> — перейти в точку, сохранив направление. При опущенном пере останется линия.</li>
          </ul>
        </details>
        <details open id="turtle-paint"><summary>Перо, цвет, фигуры и надписи</summary>
          <ul>
            <li><code>penup()</code> поднимает перо, <code>pendown()</code> опускает. <code>pensize(3)</code> задаёт толщину линии.</li>
            <li><code>color("navy", "gold")</code> выбирает контур и заливку. Обведи фигуру между <code>begin_fill()</code> и <code>end_fill()</code>.</li>
            <li><code>circle(30)</code> рисует окружность радиуса 30. <code>dot(60, "red")</code> ставит красную точку диаметра 60 с центром в текущем положении.</li>
            <li><code>write("60", align="center")</code> пишет текст с выравниванием по центру относительно текущей координаты x.</li>
          </ul>
          <p><b>Точка с подписью.</b> Для рисунка на табло <code>dot(60, "gold")</code> ставит точку диаметром 60. Чтобы надпись оказалась внутри круга, опусти её чуть ниже центра. Переход делай с поднятым пером.</p>
        ${code(`from turtle import *
penup()
dot(60, "gold")
goto(0, -10)
write("60", align="center", font=("Arial", 14, "bold"))
hideturtle()
exitonclick()`)}
        <p>В <code>write</code> первым идёт текст. <code>align="center"</code> ставит его середину над текущей точкой. В <code>font</code> заданы шрифт, размер и начертание.</p>
        </details>
        <details open id="turtle-window"><summary>Скорость и завершение рисунка</summary>
          <p><code>speed(3)</code> помогает проследить за движением. <code>speed(0)</code> отключает плавное перемещение. <code>hideturtle()</code> скрывает стрелку. <code>exitonclick()</code> в конце основной программы оставляет окно открытым до щелчка.</p>
        </details>
      </div>`,
    errors:'offset trail triangle forward',
    quiz:[
      ['Куда смотрит стрелка при запуске?',['вверх','вправо','влево'],1,'Она начинает путь из центра вправо.'],
      ['Что изменит left(90)?',['направление','толщину','координаты'],0,'Поворот выполняется на месте.'],
      ['Где точка (−30, 40)?',['справа внизу','слева внизу','слева вверху'],2,'x отрицательный, y положительный.'],
      ['Как перейти к новой фигуре без следа?',['hideturtle()','penup() и goto()','pensize(1)'],1,'Перо поднимают перед перемещением.'],
      ['На сколько градусов повернуть у вершины равностороннего треугольника?',['60','90','120'],2,'Три одинаковых поворота дают полный оборот в 360°.'],
      ['Какая команда завершает заливку?',['end_fill()','exitonclick()','pendown()'],0,'Заливка появится после end_fill().'],
      ['Стрелка смотрит вправо из (0, −30). Где центр окружности после circle(30)?',['(0, −30)','(0, 0)','(30, −30)'],1,'При движении вправо центр на один радиус выше начала. Получается −30 + 30 = 0.']
    ],
    summary:['Сначала выбери направление и длину шага или укажи точку назначения через <code>goto(x, y)</code>.','Центр окружности <code>circle(30)</code> находится на 30 шагов слева по ходу движения. Управляй следом с помощью пера, толщиной линии через <code>pensize</code>, цветом через <code>color</code>.','Для следующей фигуры подними перо, перейди к её началу и опусти перо.']
  });

  const buttons = document.querySelectorAll('#turtle-circles [data-port-y]');
  function placePorts(y) {
    const cy = 100 - y;
    const level = y+30;
    document.getElementById('ports-preview').innerHTML = svg(
      `Центры на высоте ${level}, перо стартует на высоте ${y}`, `
      <g fill="skyblue" stroke="navy" stroke-width="3">
        <circle cx="100" cy="${cy}" r="30"/><circle cx="220" cy="${cy}" r="30"/>
      </g>
      <path d="M22 130H289M160 8V177" stroke="#52637b" stroke-dasharray="4 3"/>
      <g fill="#34425f" font-size="13"><text x="291" y="135">x</text><text x="169" y="18">y</text><text x="144" y="146">0</text></g>
      ${[100,220].map(x=>`<circle cx="${x}" cy="${cy}" r="3.5" fill="navy"/>
        <path d="M${x-3} ${cy+24}l12 6l-12 6Z" fill="#b33e06"/>`).join('')}`);
    document.getElementById('ports-caption').textContent =
      `Стрелки показывают старт. Центры на высоте ${level}. ` + (level===0 ? 'Оба на оси x!' : 'Попробуй начать ниже.');
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.portY)===y)));
  }
  buttons.forEach(b=>b.onclick=()=>placePorts(Number(b.dataset.portY)));
  placePorts(0);
})();
