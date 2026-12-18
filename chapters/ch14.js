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

  document.write(String.raw`
<section class="sec" id="ch14" data-c="14">
  <div class="sec-head" data-s>
    <div class="sec-num">14</div>
    <div><span class="code">Глава 14 · Модуль 4, урок 4</span>
      <h2>Новогодний город</h2>
      <p>Открой на платформе проект «Городская среда». С помощью <code>turtle</code> нарисуй зимний фон и хотя бы три разных городских объекта. Укрась улицу к Новому году.</p>
    </div>
  </div>
  <nav class="city-links nos" aria-label="Этапы проекта">
    <a href="#city-map">1. Карта</a>
    <a href="#city-module">2. Модуль city</a>
    <a href="#city-main">3. Программа</a>
    <a href="#city-test">Проверка</a>
    <a href="#city-review">Чек-лист</a>
    <a href="#city-github">GitHub</a>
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
      <p>Сохрани модуль под именем <code>city</code> латинскими буквами. В него помести команды подключения и функции рисования. Можно взять свои функции с прошлых занятий.</p>
      <p>Начни с фона и одного объекта. Открой подсказки по очереди, если нужна помощь. Все три фрагмента идут друг за другом в одном модуле.</p>
      <details>
        <summary>Как перейти к новой фигуре и нарисовать прямоугольник?</summary>
        <p>Функция <code>move</code> поднимает перо перед переходом, чтобы между фигурами не осталось линии. Точка <code>(0, 0)</code> находится в центре рисунка. Чем больше X, тем правее точка. Чем больше Y, тем она выше.</p>
        <div class="cb"><div class="fname">city.py · начало</div><pre>
from turtle import *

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
    end_fill()
</pre></div>
        <p>Черепашка смотрит вправо. За один проход она рисует две стороны. После двух проходов прямоугольник замыкается, а черепашка снова смотрит вправо.</p>
      </details>
      <details>
        <summary>Как раскрасить землю и небо?</summary>
        <p>В нашем примере ширина рисунка 400 шагов. Снег начинается в левом нижнем углу и занимает 100 шагов по высоте. Небо начинаем на верхней границе снега, где <code>y = -100</code>.</p>
        <div class="cb"><div class="fname">city.py · фон</div><pre>
def draw_landscape():
    move(-200, -200)
    color("lightcyan")
    rectangle(400, 100)

def draw_sky():
    move(-200, -100)
    color("midnightblue")
    rectangle(400, 300)
</pre></div>
        <p>Сначала попробуй эти два цвета. Хочешь нарисовать закат? Поменяй цвет неба на <code>"purple"</code> и сравни.</p>
      </details>
      <details>
        <summary>Как нарисовать дом и повторить окна?</summary>
        <p>Для одного окна хватит квадрата со стороной 20. На каждом этаже вызови одну и ту же функцию трижды. Меняй координату X, чтобы окна встали в ряд.</p>
        <div class="cb"><div class="fname">city.py · дом</div><pre>
def draw_window():
    color("gold")
    rectangle(20, 20)

def draw_house():
    move(-184, -125)
    color("mediumpurple")
    rectangle(102, 170)

    y = -100
    for i in range(3):
        move(-173, y)
        draw_window()
        move(-143, y)
        draw_window()
        move(-113, y)
        draw_window()
        y = y + 50
</pre></div>
        <p>Нижний ряд начинается на высоте <code>-100</code>, средний на <code>-50</code>, верхний на <code>0</code>. Если убрать прибавление 50, все три ряда совпадут. Попробуй добавить на крышу тонкий прямоугольник из снега.</p>
      </details>
      <div class="note tip"><b class="t">Сохрани модуль</b>Строка <code>def draw_house():</code> учит Python рисовать дом. Сам дом появится, когда ты вызовешь функцию в основной программе.</div>
    </div>

    <div class="card wide" id="city-main" data-s>
      <h3><span class="n">3</span>Уровень 3. Собери улицу</h3>
      <p>Открой основную программу. Подключи модуль по имени без <code>.py</code>. После точки напиши имя функции из своего модуля и добавь скобки.</p>
      <div class="cb"><div class="fname">main.py · первый запуск</div><pre>
import city

city.draw_landscape()
city.draw_sky()
city.draw_house()
</pre></div>
      <p><b>До перерыва</b> запусти программу. Если ты взял подсказки выше, на снегу появится фиолетовый дом с девятью окнами. Если выбрал другие имена, используй их в вызовах.</p>
      <p><b>После перерыва</b> вернись на уровень 2 и напиши ещё две функции. Подумай, из каких простых фигур состоит каждый объект.</p>
      <ul>
        <li><code>draw_lamp()</code> — начни с узкого столба возле точки <code>(-54, -130)</code>. Над ним нарисуй лампу командой <code>circle(16)</code> и добавь колпак.</li>
        <li><code>draw_shop()</code> — начни справа в точке <code>(80, -125)</code>. Нарисуй стену, дверь и витрину. Для крыши трижды повтори шаг вперёд и поворот на 120 градусов.</li>
      </ul>
      <p>Сохрани изменения в <code>city</code>. Когда обе функции будут готовы, допиши внизу программы на уровне 3 две строки и запусти её снова.</p>
      <div class="cb"><div class="fname">main.py · продолжение</div><pre>
city.draw_lamp()
city.draw_shop()
</pre></div>
      <details>
        <summary>Как добавить снегопад с помощью randint()?</summary>
        <p>В начале <code>city</code> рядом с подключением <code>turtle</code> напиши <code>from random import randint</code>. Следующий фрагмент вставь в конец функции <code>draw_sky()</code>. Сохрани отступы внутри функции и цикла.</p>
        <div class="cb"><div class="fname">Внутри draw_sky()</div><pre>
    color("white")
    for i in range(40):
        x = randint(-195, 195)
        y = randint(-95, 190)
        move(x, y)
        begin_fill()
        circle(2)
        end_fill()
</pre></div>
        <p>При каждом повторе <code>randint</code> выбирает две координаты. Нижняя граница по Y чуть выше земли. Запусти программу дважды и сравни, где выпал снег.</p>
      </details>
      <details>
        <summary>Игра по желанию. Спрячь подарок</summary>
        <p>Выбери окно или место под ёлкой. Нарисуй коробку из квадрата, добавь ленту и бант. Дай напарнику 10 секунд на поиски. Если он затрудняется, подскажи координаты. Сначала назови X, потом Y. Подарок на оценку не влияет.</p>
      </details>
    </div>

    <div class="card wide" id="city-test" data-s>
      <h3>Проверь и опубликуй обе программы</h3>
      <p>Запусти основную программу. Найди на рисунке зимний фон и три разных объекта. Покажи, какая функция в <code>city</code> рисует каждый из них. Зажги окна или повесь гирлянду на витрину.</p>
      <details>
        <summary>Что делать, если Python не находит city или функцию?</summary>
        <ul>
          <li><code>ModuleNotFoundError</code>. Проверь, сохранил ли ты модуль на уровне 2 под именем <code>city</code>. В основной программе должно быть <code>import city</code>. Если работаешь на компьютере, положи <code>city.py</code> рядом с <code>main.py</code>.</li>
          <li><code>AttributeError</code>. Сравни имя после <code>def</code> с именем после точки. Даже одна заглавная буква имеет значение. Сохрани модуль после правки.</li>
          <li><code>IndentationError</code>. Проверь отступы. Сдвинь команды внутри функции на четыре пробела, а команды внутри её цикла ещё на четыре.</li>
        </ul>
      </details>
      <details>
        <summary>Куда делся дом и откуда взялась лишняя линия?</summary>
        <p>Если весь экран пуст, проверь, что запустил основную программу и поставил скобки в вызовах. Если виден только фон, вызови функции фона первыми. Если между объектами появилась линия, подними перо перед <code>goto()</code> и опусти его после перехода.</p>
        <p>При запуске на компьютере окно сразу закрывается? Добавь в начало <code>main.py</code> строку <code>from turtle import *</code>, а в самый конец — <code>exitonclick()</code>. Теперь окно закроется по щелчку.</p>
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
      <p>Перейди к заданию «Создание репозитория на GitHub». В репозитории будут храниться оба файла проекта и краткое описание.</p>
      <ol>
        <li>На GitHub открой «Репозитории» и нажми <b>New</b>. Придумай имя, например <code>winter-city</code>. Выбери <b>Public</b>, включи README и выбери лицензию CC0 1.0, как в презентации.</li>
        <li>Создай репозиторий. Через <b>Add file → Upload files</b> загрузи <code>city.py</code> и <code>main.py</code> в одну папку. Подпиши изменения и нажми <b>Commit changes</b>.</li>
        <li>Открой README и нажми на карандаш. Опиши свой рисунок, язык программы и способ запуска. Сохрани изменения и проверь, что видны оба файла и README.</li>
      </ol>
      <div class="note tip"><b class="t">Пример для README</b>Моя программа рисует зимнюю улицу с фонарём и светящимися окнами. Я написал её на Python с помощью turtle. Скачай оба файла в одну папку и запусти main.py.</div>
      <p>В открытый репозиторий загружай только материалы проекта. Чек-лист и отзыв оставь на учебной платформе.</p>
    </div>

    <div class="wide" data-quizset data-s>
      <div class="card"><h3>Проверь себя</h3><div class="score"><span aria-live="polite"></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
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
  </div>
  <div class="end nos"><p>Город готов к Новому году?</p><button class="btn donebtn" data-ch="14" type="button"></button></div>
</section>
`);

  const example = document.querySelector('#ch14 .city-example');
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
