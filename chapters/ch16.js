(() => {
  const {lesson, code, svg, trace} = turtleLesson;
  const check = `v = int(input("Скорость? "))
if v <= 60:
    color("green")
else:
    color("red")
begin_fill()
circle(40)
end_fill()`;
  const steps = [
    {line:1, set:{v:'60'}, note:'Ввели 60. Функция int превратила строку в число.'},
    {line:2, note:'Проверяем 60 ≤ 60. Равенство подходит, поэтому условие истинно.'},
    {line:3, note:'Выбираем зелёный цвет. Ветку else пропускаем.'},
    {line:6, note:'Начинаем заливку. Эта строка без отступа, до неё дойдут обе ветки.'},
    {line:7, note:'Готов контур. Центр окружности на 40 шагов выше начальной точки.'},
    {line:8, note:'Круг закрашен зелёным. При вводе 61 программа выбрала бы красный.'}
  ];
  const frames = Array.from({length:7}, (_,i) => svg(
    i<5 ? 'Рисунка пока нет' : i===5 ? 'Зелёная окружность' : 'Зелёный круг', `
    ${i>=5 ? `<circle cx="160" cy="90" r="40" stroke="green" stroke-width="2" fill="${i===6?'green':'none'}"/>` : ''}
    <path d="M172 130L152 122L156 130L152 138Z" fill="${i>=3?'green':'#222'}"/>`));

  lesson({
    number:16, title:'Условный оператор',
    intro:'На одной улице стоят табло скорости и светофор. Научим черепашку выбирать цвет по числу, а затем зажигать нужный сигнал по слову.',
    goals:['выбирать цвет с помощью if и else','проверять границу условия','вызывать функции по условию','объяснять своё решение','подготовиться к работе с GitHub'],
    body:`
      <div class="card" id="ch16-speed" data-old="ch16-part-1" data-s>
        <h3><span class="n">1</span>Табло скорости</h3><p>Когда меняется только цвет, можно выбрать его в условии, а саму фигуру нарисовать один раз. Так не придётся править размеры круга в двух местах.</p>
        <p>На табло скорость до 60 включительно обозначена зелёным, выше 60 — красным. В проверке <code>v &lt;= 60</code> знак равенства включает саму границу. Поэтому при 60 сработает первая ветка.</p>
        ${code(`from turtle import *

${check}

hideturtle()
exitonclick()`)}
        <p><code>input</code> возвращает строку. Превращаем её в число с помощью <code>int</code>. Введи целое число без единиц измерения.</p>
        <p>Здесь меняется только цвет. Команды рисования вынесены за пределы <code>if</code> и <code>else</code>, поэтому в программе один вызов <code>circle</code>.</p>
      </div>
      <div class="card" id="ch16-tests" data-old="ch16-part-2" data-s>
        <h3><span class="n">2</span>Три проверки вместо догадки</h3>
        <p>На уровнях с автопроверкой заверши рисунок командой <code>hideturtle()</code> перед <code>exitonclick()</code>. Если автопроверки нет, сравни изображение с заданием. Выбери число чуть меньше границы, саму границу и число чуть больше неё. Сначала предскажи результат, затем запусти программу для каждого значения.</p>
        <figure>${svg('При 59 и 60 табло зелёное, при 61 красное',`
          <g fill="green"><circle cx="60" cy="75" r="36"/><circle cx="160" cy="75" r="36"/></g>
          <circle cx="260" cy="75" r="36" fill="red"/>
          <g fill="#28344d" text-anchor="middle" font-size="17"><text x="60" y="142">59</text><text x="160" y="142">60</text><text x="260" y="142">61</text></g>`)}
          <figcaption>Под каждым результатом указано введённое число.</figcaption>
        </figure>
        <div class="note warn"><b class="t">Что изменит один знак?</b>При <code>v &lt; 60</code> тесты 59 и 61 по-прежнему пройдут. Только тест 60 обнаружит ошибку.</div>
        <p>Перепиши условие как <code>v &gt; 60</code>. Какие две строки придётся поменять местами, чтобы табло работало по-прежнему?</p>
      </div>
      ${trace(16, 'Почему после строки 3 идёт строка 6?',check,'Модуль уже подключён. Проследи за запуском с числом 60.',steps,frames)}
      <div class="card" id="ch16-night" data-old="ch16-part-4" data-s>
        <h3><span class="n">3</span>День или ночь</h3>
        <p>Иногда от ответа зависит вся фигура. Подготовим две функции. Одна рисует солнце с лучами, другая — луну. В определении <code>def</code> мы описываем рисунок. На экране он появится при вызове.</p>
        ${code(`from turtle import *

def day():
    color("orange")
    pensize(3)
    for i in range(12):
        forward(65)
        backward(65)
        left(30)
    dot(70, "gold")

def night():
    dot(90, "bisque")

answer = input("День или ночь? ")
answer = answer.lower()
if answer == "день":
    day()
elif answer == "ночь":
    night()
else:
    print("Нужно ввести день или ночь")

hideturtle()
exitonclick()`)}
        <p><code>backward(65)</code> возвращает стрелку назад без поворота, а <code>dot(70, "gold")</code> ставит точку диаметром 70 прямо под стрелкой. У <code>circle(70)</code> число означало бы радиус.</p>
        <p><code>lower()</code> переводит буквы в нижний регистр. Поэтому подойдут и «ДЕНЬ», и «День». Проверь, что до и после слова нет пробелов.</p>
      </div>
      <div class="card" id="ch16-light" data-old="ch16-part-5" data-s>
        <h3><span class="n">4</span>Как устроен светофор</h3>
        <p>Верхняя лампа находится в точке (0, 70), средняя в (0, 0), нижняя в (0, −70). Для каждой сравним её имя с введённым словом. Если они совпадают, выберем яркий цвет. Остальные лампы останутся серыми.</p>
        <figure>
          <div id="signal-preview"></div>
          <div class="experiment" role="group" aria-label="Сигнал светофора">
            <button class="btn" type="button" data-signal="красный">Красный</button>
            <button class="btn" type="button" data-signal="жёлтый">Жёлтый</button>
            <button class="btn" type="button" data-signal="зелёный">Зелёный</button>
          </div>
          <figcaption id="signal-caption" aria-live="polite"></figcaption>
        </figure>
        <p>В <code>lamp</code> передаём выбранный цвет через <code>signal</code>. Параметр <code>y</code> задаёт высоту, <code>name</code> хранит русское название сигнала, а <code>paint</code> — цвет для Turtle.</p>
        <div class="note tip"><b class="t">Предскажи результат</b>Попробуй ввести «желтый» через е. В программе ниже <code>replace("ё", "е")</code> приводит оба варианта к одинаковому написанию.</div>
      </div>
      <div class="card wide" id="ch16-lamp" data-old="ch16-part-6" data-s>
        <h3><span class="n">5</span>Три вызова одной функции</h3>
      <p>Метод <code>replace("ё", "е")</code> возвращает копию строки, в которой каждая «ё» заменена на «е». Первым указывают, что искать, вторым — на что заменить. Запиши результат обратно в <code>signal</code>, чтобы сравнение сработало для обоих написаний слова «жёлтый».</p>
        <div class="vs"><div>
        ${code(`from turtle import *

def lamp(y, name, paint, signal):
    penup()
    goto(0, y)
    if signal == name:
        dot(56, paint)
    else:
        dot(56, "lightgray")

signal = input("Цвет светофора? ")
signal = signal.lower()
signal = signal.replace("ё", "е")

if signal == "красный" or signal == "желтый" or signal == "зеленый":
    lamp(70, "красный", "red", signal)
    lamp(0, "желтый", "yellow", signal)
    lamp(-70, "зеленый", "green", signal)
else:
    print("Такого сигнала нет")

hideturtle()
exitonclick()`)}
        </div><div>
          <p><code>in</code> проверяет, встречается ли ответ среди трёх разрешённых слов. Попробуй ввести «синий». В консоли появится подсказка, лампы рисоваться не будут.</p>
          <p>Допустим, введено «зелёный». Проследи за тремя вызовами.</p>
          <ol>
            <li>Наверху сравниваем «зеленый» с «красный». Рисуем серую точку.</li>
            <li>В центре сравниваем «зеленый» с «желтый». Снова серая.</li>
            <li>Внизу слова совпадают. Рисуем зелёную точку.</li>
          </ol>
          <p>Перо поднято всё время. Команда <code>dot</code> ставит точку даже с поднятым пером, поэтому между лампами нет линий.</p>
          <div class="note tip"><b class="t">Измени и проверь</b>Сначала объясни, как программа выбирает цвет. Затем измени ограничение скорости на 40 и перенеси все лампы на 80 шагов вправо. Проверь скорости 39, 40 и 41, а затем каждый сигнал светофора.</div>
          <details><summary>Как перенести весь светофор одной правкой?</summary><p>Внутри <code>lamp</code> замени <code>goto(0, y)</code> на <code>goto(80, y)</code>. У всех трёх ламп изменится x.</p></details>
        </div></div>
      </div>
      <div class="card wide practice" id="turtle-town" data-s>
        <h3><span class="n">6</span>Практика. Окна городской администрации</h3>
        <div class="vs">
          <div>
            <p><b>1. Собери фасад.</b> Нарисуй прямоугольник шириной 160 и высотой 140. Его левый нижний угол в точке (−80, −70). На каждом из двух этажей размести три окна размером 30 × 40.</p>
            <p><b>2. Включи свет.</b> Пусть днём окна будут голубыми, а ночью золотыми. Введи время суток один раз до начала рисования. Что произойдёт, если поставить <code>input</code> внутри цикла по окнам?</p>
          </div>
          <figure>
            <div id="town-preview"></div>
            <div class="experiment" role="group" aria-label="Время суток">
              <button type="button" class="btn" data-town="день">День</button>
              <button type="button" class="btn" data-town="ночь">Ночь</button>
            </div>
            <figcaption id="town-caption" aria-live="polite"></figcaption>
          </figure>
        </div>
        <details><summary>Подсказка. Как построить ряды?</summary>
          <p>Координаты первых окон на этажах равны (−60, −50) и (−60, 10). В начале каждого этажа возвращай x к −60. После каждого окна увеличивай x на 45. Цвет удобно выбрать один раз для всего здания.</p>
        </details>
        <details><summary>Сверить решение для дня и ночи</summary>
          ${code(`from turtle import *

def box(x, y, w, h, paint):
    penup()
    goto(x, y)
    pendown()
    color("navy", paint)
    begin_fill()
    for i in range(2):
        forward(w)
        left(90)
        forward(h)
        left(90)
    end_fill()

part = input("День или ночь? ").lower()
if part == "день" or part == "ночь":
    if part == "день":
        glass = "skyblue"
    else:
        glass = "gold"

    speed(0)
    box(-80, -70, 160, 140, "slateblue")
    y = -50
    for floor in range(2):
        x = -60
        for window in range(3):
            box(x, y, 30, 40, glass)
            x += 45
        y += 60
else:
    print("Введи день или ночь")

hideturtle()
exitonclick()`)}
          <p>Для проверки введи «ДЕНЬ», « ночь » и «утро». В первых двух случаях будет шесть окон, в третьем появится подсказка в консоли. Вопрос внутри цикла по окнам прозвучал бы шесть раз.</p>
        </details>
        <p><b>3. Добавь дорожный знак.</b> Справа от здания поставь знак с числом 60. Используй <code>write</code> для надписи. Подумай, как нарисовать красный ободок с помощью двух точек.</p>
        <details><summary>Сверить решение для знака</summary>
          <p>Сначала запусти знак отдельно. Чтобы добавить его к зданию, перенеси команды от <code>penup()</code> до <code>write(...)</code> перед внешним <code>else</code> с отступом в четыре пробела на основном уровне этой ветки. Тогда знак появится только при правильном вводе.</p>
          ${code(`from turtle import *

penup()
goto(140, 0)
dot(80, "red")
dot(64, "white")
goto(140, -15)
color("black")
write("60", align="center", font=("Arial", 20, "bold"))

hideturtle()
exitonclick()`)}
          <p>Обе точки имеют общий центр. Ширина ободка равна (80 − 64) / 2 = 8. Текст начинается у нижнего края надписи, поэтому перед печатью уменьшаем y на 15.</p>
        </details>
      </div>
      <div class="card wide practice" id="turtle-github" data-s>
        <h3><span class="n">7</span>Что такое репозиторий и README</h3>
        <p>В проекте с городом есть модуль с рисунками и основная программа. На GitHub можно хранить их вместе и смотреть, какие строки менялись. Такое хранилище проекта называется <b>репозиторием</b>. Файл <b>README</b> объясняет, что делает программа и как её запустить.</p>
        <ol>
          <li>Прочитать код открытого проекта можно без регистрации. Для задания с личной учётной записью используй разрешённый способ доступа.</li>
          <li>Для личного аккаунта <a href="https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#b-account-terms">GitHub требует возраста от 13 лет</a>. В твоей стране минимальный возраст может быть выше. Если регистрироваться пока рано, пропусти этот шаг. Продолжай работать над городом в «Лаборатории».</li>
          <li>Если тебе уже можно создать аккаунт, открой <a href="https://github.com/signup">регистрацию GitHub</a>, следуй подсказкам и подтверди электронную почту. Выбери имя без фамилии, школы и даты рождения. Никому не передавай пароль или код подтверждения.</li>
          <li>Если страница регистрации не открывается, посмотри <a href="https://docs.github.com/ru/account-and-profile/how-tos/account-management/creating-an-account-on-github">инструкцию GitHub на русском языке</a> вместе с преподавателем.</li>
        </ol>
        <p><b>Попробуй сам.</b> Открой <a href="https://github.com/twzuka/python-posobie">репозиторий этого пособия</a>. Найди README и папку <code>chapters</code>. Как называется файл нынешней главы?</p>
        <details><summary>Проверить ответ</summary><p>Открой <a href="https://github.com/twzuka/python-posobie/blob/main/chapters/ch16.js">chapters/ch16.js</a>. Это исходный код страницы. В <a href="#chproject-module">проекте с городом</a> похожую роль играют модуль с функциями и основная программа на Python.</p></details>
      </div>`,
    errors:'compare equals speed lamp',
    quiz:[
      ['Какой цвет выберет табло при 60?',['красный','зелёный','никакой'],1,'В условии есть равенство.'],
      ['Как отличить v &lt; 60 от v &lt;= 60 одним тестом?',['60','59','61'],0,'Значения условий различаются только на границе.'],
      ['Как проверить название лампы?',['signal = name','signal != name','signal == name'],2,'Двойное равенство проверяет совпадение значений.'],
      ['Что рисует dot(56, "red")?',['окружность радиуса 56','точку диаметром 56','линию длиной 56'],1,'Центр точки совпадает с положением стрелки.'],
      ['Какой y у нижней лампы в примере?',['−70','0','70'],0,'Отрицательная координата y уводит вниз.'],
      ['Сколько раз вызовется lamp при вводе «синий»?',['3','1','0'],2,'Проверка допустимых слов не пройдёт. Выполнится только ветка с сообщением.'],
      ['Зачем перед каждым этажом снова присваивать x = −60?',['чтобы выровнять окна по вертикали','чтобы выбрать цвет','чтобы изменить высоту этажа'],0,'Тогда первое окно каждого ряда начинается на одной вертикали. Высоту задаёт y.']
    ],
    summary:['Для числового условия проверь значение на границе и по обе стороны от неё.','Общие действия ставь после ветвления без отступа.','Повторяющуюся часть рисунка удобно оформить как функцию. В <a href="#ch17">проекте города</a> так устроены окна домов.']
  });

  const buttons = document.querySelectorAll('#ch16 [data-signal]');
  function show(index) {
    const active = buttons[index].dataset.signal;
    const colors = ['red','yellow','green'];
    buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(i===index)));
    document.getElementById('signal-preview').innerHTML = svg(`Горит ${active} сигнал`,
      colors.map((color,i) => `<circle cx="100" cy="${40+70*i}" r="28" fill="${i===index?color:'lightgray'}"/>`).join(''),'0 0 200 220');
    document.getElementById('signal-caption').textContent = `Ввод «${active}». Активная лампа в точке (0, ${70-70*index}).`;
  }
  buttons.forEach((b,i) => b.onclick = () => show(i));
  show(0);

  const modes = document.querySelectorAll('#turtle-town [data-town]');
  function lightWindows(mode) {
    const paint = mode==='день' ? 'skyblue' : 'gold';
    document.getElementById('town-preview').innerHTML = svg(
      `Здание администрации, ${mode}. Шесть окон в два ряда.`, `
      <g stroke="navy">
        <rect x="80" y="20" width="160" height="140" fill="slateblue"/>
        ${Array.from({length:6},(_,i)=>`<rect x="${100+45*(i%3)}" y="${100-60*Math.floor(i/3)}" width="30" height="40" fill="${paint}"/>`).join('')}
      </g>`);
    document.getElementById('town-caption').textContent = `Ввод «${mode}». Цвет всех шести окон — ${paint}.`;
    modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.town===mode)));
  }
  modes.forEach(b=>b.onclick=()=>lightWindows(b.dataset.town));
  lightWindows('день');
})();
