(() => {
  const checklist = 'https://docs.google.com/document/d/1Uh-L5f-Ur1laOaHjhOMr__gL5X6YeoYGY5GsUCwFOrg';
  const stages = [
    {
      name: 'Фон', image: 'sky', calls: ['city.draw_landscape()', 'city.draw_sky()'],
      alt: 'Снежная земля, тёмное небо, месяц и снежинки.',
      note: 'Сначала рисуем землю и небо. Если закрасить небо в конце, оно закроет верхние этажи дома.'
    },
    {
      name: 'Дом', image: 'house', calls: ['city.draw_house()'],
      alt: 'На фоне неба слева появился фиолетовый дом с девятью окнами.',
      note: 'На каждом этаже три окна. Чтобы подняться на этаж выше, повторяем тот же рисунок и увеличиваем y на 50.'
    },
    {
      name: 'Фонарь', image: 'lamp', calls: ['city.draw_lamp()'],
      alt: 'Рядом с домом стоит фонарь с бирюзовым колпаком.',
      note: 'Столб и основание — прямоугольники. Внутри оранжевого круга рисуем светлый круг поменьше. Так у лампы появляется ободок.'
    },
    {
      name: 'Магазин', image: 'shop', calls: ['city.draw_shop()'],
      alt: 'Справа появился магазин с красной крышей и гирляндой.',
      note: 'Уже есть три разных объекта. Посмотри на гирлянду у магазина. Сколько раз нужно повторить пару из жёлтой и голубой лампочек?'
    },
    {
      name: 'Вся улица', image: 'city', calls: ['city.draw_tree()', 'city.draw_gift(38, -145)'],
      alt: 'Новогодний город. На снегу стоят дом, фонарь, ёлка со звездой и магазин с гирляндой. Под ёлкой лежит подарок.',
      note: 'Улица готова. Ёлку и подарок добавили после дома, фонаря и магазина. Какую деталь ты добавишь в свой город?'
    }
  ];

  // Подсказки и полный пример используют одни и те же фрагменты.
  const parts = {
    start: `from turtle import *
from random import randint


# Переходим к новой фигуре, не оставляя следа
def move(x, y):
    penup()
    goto(x, y)
    pendown()


def rectangle(width, height):
    begin_fill()
    for i in range(2):
        forward(width)
        left(90)
        forward(height)
        left(90)
    end_fill()`,

    shapes: `def triangle(side, paint):
    color(paint)
    begin_fill()
    for i in range(3):
        forward(side)
        left(120)
    end_fill()


def ball(radius, paint):
    color(paint)
    begin_fill()
    circle(radius)
    end_fill()`,

    background: `# Заснеженная земля
def draw_landscape():
    move(-200, -200)
    color("lightcyan")
    rectangle(400, 100)


def draw_sky():
    move(-200, -100)
    color("midnightblue")
    rectangle(400, 300)`,

    snow: `    # Каждой снежинке выбираем случайные координаты
    for i in range(40):
        x = randint(-195, 195)
        y = randint(-95, 190)
        move(x, y)
        ball(2, "white")

    # Два круга образуют месяц
    move(135, 107)
    ball(28, "lemonchiffon")
    move(125, 119)
    ball(26, "midnightblue")`,

    house: `def draw_window():
    color("gold")
    rectangle(20, 20)


def draw_house():
    move(-184, -125)
    color("mediumpurple")
    rectangle(102, 170)

    # Снег на крыше
    move(-189, 45)
    color("aliceblue")
    rectangle(112, 10)

    # Три этажа, по три окна на каждом
    y = -100
    for i in range(3):
        move(-173, y)
        draw_window()
        move(-143, y)
        draw_window()
        move(-113, y)
        draw_window()
        y = y + 50`,

    lamp: `def draw_lamp():
    color("steelblue")
    move(-63, -135)
    rectangle(24, 6)
    move(-54, -130)
    rectangle(6, 125)

    move(-51, -5)
    ball(16, "orange")
    move(-51, -2)
    ball(13, "lemonchiffon")

    move(-71, 24)
    triangle(40, "lightseagreen")
    move(-73, 21)
    color("steelblue")
    rectangle(44, 4)`,

    shop: `def draw_shop():
    move(80, -125)
    color("coral")
    rectangle(108, 112)
    move(74, -13)
    triangle(120, "crimson")

    # Дверь и витрина
    move(90, -125)
    color("purple")
    rectangle(28, 80)
    move(128, -83)
    color("gold")
    rectangle(50, 38)

    # Чередуем жёлтые и голубые лампочки
    x = 92
    for i in range(4):
        move(x, -23)
        ball(4, "gold")
        move(x + 12, -23)
        ball(4, "cyan")
        x = x + 24`,

    tree: `def draw_tree():
    move(5, -141)
    color("brown")
    rectangle(14, 35)

    # Три треугольника разного размера
    move(-44, -115)
    triangle(112, "darkgreen")
    move(-32, -60)
    triangle(88, "green")
    move(-20, -5)
    triangle(64, "limegreen")

    # Ёлочные игрушки
    y = -105
    for i in range(3):
        move(-4, y)
        ball(4, "red")
        move(12, y + 7)
        ball(4, "gold")
        move(28, y)
        ball(4, "white")
        y = y + 55

    # Пятиконечная звезда
    move(-2, 54)
    color("gold")
    begin_fill()
    for i in range(5):
        forward(28)
        right(144)
    end_fill()
    move(12, 45)
    ball(6, "gold")`,

    gift: `def draw_gift(x, y):
    move(x, y)
    color("red")
    rectangle(24, 22)

    # Лента и бант
    color("gold")
    move(x, y + 15)
    rectangle(24, 4)
    move(x + 10, y)
    rectangle(4, 22)
    move(x + 8, y + 22)
    ball(4, "gold")
    move(x + 16, y + 22)
    ball(4, "gold")`
  };

  const objects = [
    {
      title: 'Как нарисовать фонарь с бирюзовым колпаком?',
      hint: 'Сделай основание и столб из двух прямоугольников. Нарисуй оранжевый круг, а внутри него светлый круг поменьше. Чтобы оба центра совпали, подними начало второго круга на три шага.',
      code: parts.lamp, call: stages[2].calls[0]
    },
    {
      title: 'Как нарисовать магазин с гирляндой?',
      hint: 'Стена, дверь и витрина — прямоугольники. Над ними поставь треугольную крышу. За один проход цикла загораются две лампочки. Четыре повтора дают восемь огней.',
      code: parts.shop, call: stages[3].calls[0]
    },
    {
      title: 'Как нарисовать ёлку с игрушками и звездой?',
      hint: 'Начни со ствола. Нарисуй три зелёных треугольника от большого к маленькому. В каждом ряду размести три шарика. Для звезды пять раз повтори шаг вперёд и поворот на 144 градуса.',
      code: parts.tree, call: stages[4].calls[0]
    },
    {
      title: 'Как спрятать подарок под ёлкой?',
      hint: 'Координаты x и y задают левый нижний угол коробки. Лента и бант смещаются вместе с ней. Попробуй изменить числа в вызове на уровне 3 и предложи напарнику найти подарок за 10 секунд.',
      code: parts.gift, call: stages[4].calls[1]
    }
  ];

  const fullModule = [
    parts.start, parts.shapes, parts.background + '\n\n' + parts.snow,
    parts.house, ...objects.map(object => object.code)
  ].join('\n\n\n');

  const firstRun = `from turtle import *
import city

speed(0)

# Зимний фон
city.draw_landscape()
city.draw_sky()

city.draw_house()`;

  // Для первого и полного запуска окно ждёт щелчка после всех вызовов.
  const finish = 'hideturtle()\nexitonclick()';
  const fullProgram = [
    firstRun,
    objects[0].call,
    objects[1].call,
    '',
    '# Ёлка и подарок',
    objects[2].call,
    objects[3].call,
    '',
    finish
  ].join('\n');

  function codeBlock(label, code) {
    return `<div class="cb"><div class="fname">${label}</div><pre>${code}</pre></div>`;
  }

  function objectHint(object) {
    return `<details class="city-object">
      <summary>${object.title}</summary>
      <p>${object.hint}</p>
      ${codeBlock('Уровень 2 · добавь в city', object.code)}
      <p>Сохрани <code>city</code>. На уровне 3 добавь этот вызов после дома, перед <code>hideturtle()</code>. Проверь, что каждый объект вызывается один раз.</p>
      ${codeBlock('Уровень 3 · вызов', object.call)}
    </details>`;
  }

  document.write(String.raw`
<section class="sec" id="ch17" data-c="17">
  <div class="sec-head" data-s>
    <div class="sec-num">17</div>
    <div><span class="code">Глава 17 · Модуль 4, урок 4</span>
      <h2>Новогодний город</h2>
      <p>Открой на платформе проект «Городская среда». С помощью <code>turtle</code> нарисуй фон и хотя бы три разных городских объекта. В примере мы украшаем улицу к Новому году. Для своего города можешь выбрать другую тему, сохранив требования задания.</p>
    </div>
  </div>
  <nav class="city-links nos" aria-label="Этапы проекта">
    <a href="#city-map">1. Карта</a>
    <a href="#city-module">2. Модуль city</a>
    <a href="#city-main">3. Программа</a>
    <a href="#city-run">Запуск на компьютере</a>
    <a href="#city-test">Проверка</a>
    <a href="#city-review">Чек-лист</a>
    <a href="#city-github">GitHub</a>
    <a href="#city-solution">Готовый код</a>
  </nav>

  <div class="grid">
    <div class="card wide city-example" data-s>
      <div class="city-intro">
        <h3>Пример готового проекта</h3>
        <p>Начни с фона. Выбирай этапы по порядку и следи, что добавляет каждый вызов функции.</p>
      </div>
      <img width="800" height="800" src="assets/winter-city/city.png" alt="${stages.at(-1).alt}">
      <div class="city-choices">
        <div class="city-buttons" role="group" aria-label="Этап рисунка">
          ${stages.map((stage, i) => `<button type="button" class="btn" aria-pressed="${i === stages.length - 1}">${stage.name}</button>`).join('')}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div class="city-calls"></div>
          <p class="city-note"></p>
        </div>
      </div>
    </div>

    <div class="card wide" id="city-map" data-s>
      <h3><span class="n">1</span>Уровень 1. Составь ментальную карту</h3>
      <p>Открой задание под цифрой 1. Переименуй «Новый элемент» в «Новогодний город». Проведи от центра ветку для фона и по одной для каждого объекта. На маленьких ветках укажи детали, цвета или координаты.</p>
      <div class="city-map" aria-label="Пример ментальной карты" role="group">
        <strong>Новогодний город</strong>
        <div class="city-branches">
          <div><b>Фон</b>Тёмное небо<br>Белый снег</div>
          <div><b>Дом</b>Три этажа<br>Жёлтые окна</div>
          <div><b>Фонарь</b>Синий столб<br>Круглая лампа</div>
          <div><b>Магазин</b>Витрина<br>Гирлянда</div>
        </div>
      </div>
      <p><b>Придумай свою улицу.</b> Например, замени магазин катком. Что понадобится нарисовать, чтобы его узнали?</p>
      <div class="note tip"><b class="t">Перед кнопкой «Далее»</b>Проверь, есть ли фон и хотя бы три разных городских объекта. Дом с девятью окнами считается одним объектом. Снег и небо относятся к фону.</div>
    </div>

    <div class="card wide" id="city-module" data-s>
      <h3><span class="n">2</span>Уровень 2. Подготовь модуль city</h3>
      <details><summary>Как придумать свой объект с нуля</summary>
        <ol><li>Набросай на бумаге, например, остановку. Отметь линию земли.</li><li>Разложи рисунок на два столба и крышу. Это три прямоугольника.</li><li>Наметь нижние левые углы столбов (−40, 0) и (30, 0). При высоте 60 крыша начинается на y = 60.</li><li>Собери команды в отдельную функцию <code>draw_stop()</code> в модуле. Между деталями поднимай перо.</li><li>Вызови функцию после фона. Проверь, касаются ли столбы земли и крыши. Если крыша висит в воздухе, сверь её y с высотой столбов.</li></ol>
      </details>
      <p>Открой редактор на уровне 2 проекта «Городская среда». Вставь код из первой подсказки, затем добавь фон и дом. Каждую новую функцию начинай с новой строки без отступа.</p>
      <p>Нажми <b>«Сохранить»</b> и назови модуль <code>city</code> латинскими буквами. На уровне 3 ты подключишь его командой <code>import city</code>.</p>
      <details>
        <summary>Как перейти к новой фигуре и нарисовать прямоугольник?</summary>
        <p>Функция <code>move</code> поднимает перо перед переходом, чтобы между фигурами не осталось линии. Точка <code>(0, 0)</code> находится в центре рисунка. Чем больше X, тем правее точка. Чем больше Y, тем она выше.</p>
        ${codeBlock('Уровень 2 · начало модуля city', parts.start)}
        <p>Черепашка смотрит вправо. За один проход она рисует две стороны. После двух проходов прямоугольник замыкается, а черепашка снова смотрит вправо.</p>
      </details>
      <details>
        <summary>Как раскрасить землю и небо?</summary>
        <p>В нашем примере ширина рисунка 400 шагов. Снег начинается в левом нижнем углу и занимает 100 шагов по высоте. Небо начинаем на верхней границе снега, где <code>y = -100</code>.</p>
        ${codeBlock('Уровень 2 · земля и небо', parts.background)}
        <p>Сначала попробуй эти два цвета. Хочешь нарисовать закат? Поменяй цвет неба на <code>"purple"</code> и сравни.</p>
      </details>
      <details>
        <summary>Как нарисовать дом и повторить окна?</summary>
        <p>Для одного окна хватит квадрата со стороной 20. На каждом этаже вызови одну и ту же функцию трижды. Меняй координату X, чтобы окна встали в ряд.</p>
        ${codeBlock('Уровень 2 · дом', parts.house)}
        <p>Нижний ряд начинается на высоте <code>-100</code>, средний на <code>-50</code>, верхний на <code>0</code>. Если убрать прибавление 50, все три ряда совпадут. Снег на крыше рисует команда <code>rectangle(112, 10)</code>. Попробуй изменить толщину снега.</p>
      </details>
      <div class="note tip"><b class="t">Первый запуск</b>Сохрани модуль и <a href="#city-main">проверь фон и дом на уровне 3</a>. Затем вернись сюда за остальными объектами.</div>
      <h3 id="city-objects">Фонарь, магазин, ёлка и подарок</h3>
      <p>Для этих объектов нужны <code>move</code> и <code>rectangle</code> из первой подсказки. Ещё две функции, <code>triangle</code> и <code>ball</code>, добавь в модуль один раз. Теперь можешь выбирать, что рисовать дальше.</p>
      <details>
        <summary>Общие функции для треугольника и круга</summary>
        <p>У треугольника укажи длину стороны и цвет, у круга — радиус и цвет. Обе функции рисуют оттуда, где стоит черепашка.</p>
        ${codeBlock('Уровень 2 · общие фигуры', parts.shapes)}
      </details>
      ${objects.map(objectHint).join('')}
      <details>
        <summary>Как добавить снегопад и месяц?</summary>
        <p>Проверь, что в начале модуля есть <code>from random import randint</code>, а ниже определена функция <code>ball</code>. Вставь фрагмент внутрь <code>draw_sky()</code> сразу после <code>rectangle(400, 300)</code>. Сохрани отступы.</p>
        ${codeBlock('Уровень 2 · внутри draw_sky()', parts.snow)}
        <p>На каждом повторе <code>randint</code> выбирает координаты снежинки. Для месяца нарисуй светлый круг и закрой его часть кругом цвета неба.</p>
      </details>
    </div>

    <div class="card wide" id="city-main" data-s>
      <h3><span class="n">3</span>Уровень 3. Собери улицу</h3>
      <p>Перейди на уровень 3. В редакторе основной программы подключи сохранённый модуль <code>city</code>. После точки напиши имя функции и добавь скобки.</p>
      ${codeBlock('Уровень 3 · первый запуск', firstRun + '\n\n' + finish)}
      <p><b>Первый запуск.</b> Нажми кнопку запуска. Если ты взял подсказки выше, на снегу появится фиолетовый дом с девятью окнами. Если выбрал другие имена функций, используй их в вызовах.</p>
      <p><b>Следующий шаг.</b> Вернись на уровень 2 и <a href="#city-objects">добавь функции для фонаря и магазина</a>. Сохрани модуль и проверь, что на уровне 3 между <code>city.draw_house()</code> и <code>hideturtle()</code> есть эти две строки. Каждый вызов нужен один раз.</p>
      ${codeBlock('Уровень 3 · после дома', objects.slice(0, 2).map(object => object.call).join('\n'))}
      <p>Запусти программу снова. Если все три объекта появились, можешь добавить ёлку и подарок по той же схеме. Вызови их после магазина, перед <code>hideturtle()</code>. Поиск подарка — игра по желанию, на оценку она не влияет.</p>
    </div>

<div class="card wide" id="city-run" data-s>
      <h3>Как запустить город на компьютере</h3>
      <p>На платформе достаточно сохранить модуль на уровне 2 и запустить программу на уровне 3. Для запуска на компьютере нужны два файла и Python 3 с графической библиотекой Tk.</p>
      <ol>
        <li>Создай отдельную папку для проекта. В <a href="#city-solution">готовом примере</a> скопируй первый блок в <code>city.py</code>, а второй в <code>main.py</code>. Сохрани оба файла в этой папке.</li>
        <li>Открой <code>main.py</code> в редакторе и запусти его. Или открой терминал в папке проекта и выполни <code>python main.py</code>. В Windows можно также использовать <code>py main.py</code>, если установлен запускатель Python.</li>
        <li>Проверь, что видны дом, фонарь, магазин, ёлка и подарок. Чтобы закрыть окно, щёлкни по рисунку.</li>
      </ol>
      <div class="note tip"><b class="t">Две последние строки</b>Команда <code>hideturtle()</code> прячет стрелку, а <code>exitonclick()</code> ждёт щелчка. Оставь их в конце <code>main.py</code>. Если поставить ожидание внутри <code>city.py</code>, программа может остановиться уже при импорте.</div>
      <details><summary>Почему окно закрывается или рисунок не появился?</summary>
        <p>Проверь, что запускаешь <code>main.py</code>. Файл <code>city.py</code> только определяет функции. Если окно мгновенно закрывается, запусти программу из терминала, прочитай сообщение об ошибке и проверь последнюю строку. Если Python сообщает, что нет <code>tkinter</code>, попроси преподавателя помочь с установкой Tk или запусти проект на платформе.</p>
      </details>
      <details><summary>Практика. Как зажечь окна на четырёх этажах?</summary>
        <p>Сначала найди в <code>draw_house()</code> цикл по этажам. При старте с −100 четвёртый ряд окажется на высоте 50. Сравни с высотой основания крыши. Что нужно поднять вместе с окнами?</p>
        <p><b>Проверь решение.</b> Замени число повторов на 4, увеличь высоту стены в <code>rectangle(102, 170)</code> до 220 и перенеси снег на крыше из <code>move(-189, 45)</code> в <code>move(-189, 95)</code>. Теперь в доме 12 окон. Если хочешь изменить только подсветку, поменяй цвет в <code>draw_window()</code>.</p>
      </details>
    </div>

    <div class="card wide" id="city-test" data-s>
      <h3>Проверь и опубликуй обе программы</h3>
      <p>Запусти основную программу. Найди на рисунке зимний фон и три разных объекта. Покажи, какая функция в <code>city</code> рисует каждый из них. Зажги окна или повесь гирлянду на витрину.</p>
      <details>
        <summary>Что делать, если Python не находит city или функцию?</summary>
        <ul>
          <li><code>ModuleNotFoundError</code>. Проверь, сохранил ли ты модуль на уровне 2 под именем <code>city</code>. В основной программе должно быть <code>import city</code>. После изменений на уровне 2 сохрани модуль и снова запусти уровень 3.</li>
          <li><code>AttributeError</code>. Сравни имя после <code>def</code> с именем после точки. Даже одна заглавная буква имеет значение. Сохрани модуль после правки.</li>
          <li><code>IndentationError</code>. Проверь отступы. Сдвинь команды внутри функции на четыре пробела, а команды внутри её цикла ещё на четыре.</li>
        </ul>
      </details>
      <details>
        <summary>Куда делся дом и откуда взялась лишняя линия?</summary>
        <p>Если весь экран пуст, проверь, что запустил основную программу и поставил скобки в вызовах. Если виден только фон, вызови функции фона первыми. Если между объектами появилась линия, подними перо перед <code>goto()</code> и опусти его после перехода.</p>
      </details>
      <p><b>В Лаборатории опубликуй обе работы</b> — модуль <code>city</code> и основную программу. Открой каждую из Лаборатории и убедись, что напарник видит их обе.</p>
    </div>

    <div class="card wide" id="city-review" data-s>
      <h3>Чек-лист взаимопроверки</h3>
      <p>Найди в Лаборатории обе работы напарника. Каждый из вас заполняет свой чек-лист о проекте другого.</p>
      <div class="city-actions">
        <a class="btn main" href="${checklist}/copy" target="_blank" rel="noopener noreferrer">Создать копию чек-листа ↗</a>
        <a href="${checklist}/preview" target="_blank" rel="noopener noreferrer">Посмотреть шаблон</a>
        <a href="${checklist}/export?format=docx" rel="noreferrer">Скачать .docx</a>
      </div>
      <ol>
        <li>Войди в свой аккаунт Google и подтверди создание копии. Если вход недоступен, скачай файл Word и заполни его. Попроси преподавателя помочь получить ссылку на заполненный файл.</li>
        <li>Запусти программу напарника. Отметь плюсом выполненные пункты. Проверь запуск, подключение <code>city</code>, зимний фон, три разных объекта и отдельные функции для рисования.</li>
        <li>Закончи три фразы в разделе «Тайная почта». Назови деталь, которая тебе понравилась, и предложи одно конкретное улучшение.</li>
        <li>В своей заполненной копии открой настройки доступа. Выбери «Все, у кого есть ссылка» и роль «Читатель». Скопируй ссылку на <b>свою копию</b>.</li>
        <li>Открой уровень 1 задания «Проект „Городская среда“. Оценивание». Вставь ссылку и нажми на самолётик. Оставь ту же ссылку и свой отзыв в комментарии к проекту напарника.</li>
      </ol>
      <div class="note tip"><b class="t">Пример отзыва</b>Мне особенно понравилось, как ты зажёг окна на разных этажах. Праздничное настроение на улице создаёт гирлянда у магазина. Предлагаю сдвинуть фонарь вправо, чтобы он не закрывал дверь.</div>
    </div>

    <div class="card wide" id="city-github" data-s>
      <h3>Сохрани город на GitHub</h3>
      <p>Если у тебя ещё нет аккаунта, посмотри <a href="#turtle-github">раздел о GitHub в главе 16</a>. Для работы на платформе достаточно опубликовать обе программы в Лаборатории.</p>
      <p>Когда аккаунт готов, перейди к заданию «Создание репозитория на GitHub». В репозитории будут храниться оба файла проекта и краткое описание.</p>
      <ol>
        <li>На GitHub открой «Репозитории» и нажми <b>New</b>. Придумай имя, например <code>winter-city</code>. В презентации показан открытый проект (<b>Public</b>) с README и лицензией CC0 1.0. Перед публикацией обсуди с преподавателем, кто сможет видеть и использовать твою работу.</li>
        <li>Создай репозиторий. Через <b>Add file → Upload files</b> загрузи <code>city.py</code> и <code>main.py</code> в одну папку. Подпиши изменения и нажми <b>Commit changes</b>.</li>
        <li>Открой README и нажми на карандаш. Опиши свой рисунок, язык программы и способ запуска. Сохрани изменения и проверь, что видны оба файла и README.</li>
      </ol>
      <div class="note tip"><b class="t">Пример для README</b>Моя программа рисует зимнюю улицу с фонарём и светящимися окнами. Я написал её на Python с помощью turtle. На компьютере с Python 3 и Tk открой папку с <code>city.py</code> и <code>main.py</code> в терминале и выполни <code>python main.py</code>. Щёлкни по рисунку, чтобы закрыть окно.</div>
      <p>В открытый репозиторий загружай только материалы проекта. Чек-лист и отзыв оставь на учебной платформе.</p>
    </div>

    <div class="wide" data-quizset data-s>
      <div class="card"><h3>Проверь себя</h3><div class="score"><span aria-live="polite"></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
        <div class="quiz" data-answer="b">
          <p class="q">Какой файл запустить на компьютере, чтобы увидеть всю улицу?</p>
          <div class="opts"><button data-k="a">city.py</button><button data-k="b">main.py</button><button data-k="c">README</button></div>
          <div class="why"><b></b>В main.py вызываются функции из city.py в нужном порядке.</div>
        </div>
        <div class="quiz" data-answer="c">
          <p class="q">Куда поставить <code>exitonclick()</code>?</p>
          <div class="opts"><button data-k="a">В начало city.py</button><button data-k="b">После каждого окна</button><button data-k="c">В конец main.py</button></div>
          <div class="why"><b></b>Ожидание щелчка должно начаться после того, как нарисована вся улица.</div>
        </div>
        <div class="quiz" data-answer="a">
          <p class="q">Снег, дом с девятью окнами и фонарь. Сколько здесь городских объектов?</p>
          <div class="opts"><button data-k="a">2</button><button data-k="b">3</button><button data-k="c">11</button></div>
          <div class="why"><b></b>Дом и фонарь — два объекта. Окна относятся к дому, снег к фону. Добавь ещё один объект, например магазин.</div>
        </div>
        <div class="quiz" data-answer="b">
          <p class="q">В программе уже есть <code>import city</code>. Как нарисовать фонарь?</p>
          <div class="opts"><button data-k="a">city.draw_lamp</button><button data-k="b">city.draw_lamp()</button><button data-k="c">draw_lamp()</button></div>
          <div class="why"><b></b>После имени модуля ставим точку, пишем имя функции и вызываем её со скобками.</div>
        </div>
        <div class="quiz" data-answer="c">
          <p class="q">После добавления неба дом пропал. Что стоит проверить первым?</p>
          <div class="opts"><button data-k="a">Цвет окна</button><button data-k="b">Высоту фонаря</button><button data-k="c">Порядок вызовов</button></div>
          <div class="why"><b></b>Небо может закрасить дом. Нарисуй фон до того, как вызовешь функцию дома.</div>
        </div>
        <div class="quiz" data-answer="b">
          <p class="q">Какую ссылку отправить в «Оценивание»?</p>
          <div class="opts"><button data-k="a">На пустой шаблон</button><button data-k="b">На заполненную копию</button><button data-k="c">На репозиторий</button></div>
          <div class="why"><b></b>Напарнику нужен твой отзыв. Проверь доступ на чтение к заполненной копии.</div>
        </div>
      </div>
    </div>
    <div class="card wide" data-s>
      <h3>Новогодняя выставка</h3>
      <p>Покажи деталь, по которой сразу видно, что на твоей улице праздник. Прочитай отзыв напарника и выбери одну вещь, которую хочется доработать. Придумай для его города добрую номинацию и объясни свой выбор.</p>
    </div>
    <div class="card wide" id="city-solution" data-s>
      <div class="city-result">
        <div>
          <h3>Готовый код «Новогоднего города»</h3>
          <p>Здесь весь пример с рисунка. Открой два блока по очереди. В первом собраны все функции, во втором — команды, которые рисуют улицу.</p>
          <p>Если ты уже написал свой код, сначала сохрани его. Для сравнения открой пример рядом со своей работой. Повторно добавлять те же функции не нужно.</p>
        </div>
        <img src="assets/winter-city/city.png" alt="${stages.at(-1).alt}" width="800" height="800" loading="lazy">
      </div>
      <details>
        <summary>Уровень 2. Полный код модуля city</summary>
        <p>Скопируй весь блок в пустой редактор уровня 2. Нажми «Сохранить» и введи имя <code>city</code>. Рисунок появится после запуска уровня 3.</p>
        ${codeBlock('Уровень 2 · весь модуль city', fullModule)}
      </details>
      <details>
        <summary>Уровень 3. Основная программа целиком</summary>
        <p>Открой уровень 3. Вставь этот блок в пустой редактор основной программы и запусти её.</p>
        ${codeBlock('Уровень 3 · вся программа', fullProgram)}
      </details>
      <p>Координаты снежинок выбираются случайно, поэтому рисунок может меняться. Попробуй поменять цвет огней или передвинуть подарок в вызове <code>city.draw_gift(38, -145)</code>.</p>
    </div>
  </div>
  <div class="end nos"><p>Город готов к Новому году?</p><button class="btn donebtn" data-ch="17" type="button"></button></div>
</section>
`);

  const example = document.querySelector('#ch17 .city-example');
  const buttons = example.querySelectorAll('.city-buttons button');
  const image = example.querySelector('img');
  function showStage(index) {
    const stage = stages[index];
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    image.src = 'assets/winter-city/' + stage.image + '.png';
    image.alt = stage.alt;
    example.querySelector('.city-calls').textContent = stage.calls.join('\n');
    example.querySelector('.city-note').textContent = stage.note;
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => showStage(i)));
  showStage(stages.length - 1);
})();
