document.write(String.raw`
<section class="sec" id="ch2" data-c="2">
  <div class="sec-head" id="ch2-part-0">
    <div class="sec-num">02</div>
    <div><span class="code">Глава 02</span><h2>Переменные</h2><p>Как программа запоминает значения, какими бывают данные и как спросить что-то у пользователя.</p></div>
  </div>
  <ul class="goals nos">
    <li>создавать и менять переменные</li>
    <li>давать понятные имена</li>
    <li>различать int, float и str</li>
    <li>получать данные через input()</li>
    <li>переводить текст в число через int()</li>
  </ul>

  <div class="grid">
    <div class="card" id="ch2-variables" data-old="ch2-part-1" data-s>
      <h3><span class="n">1</span>Зачем нужны переменные</h3>
      <p>Для экскурсии нужно умножить стоимость билета на число туристов. Сначала посмотри на расчёт без переменных.</p>
      <div class="cb"><pre>
print(1990 * 18)
</pre><div class="out">35820</div></div>
      <p>Здесь <code>1990</code> — цена билета, а <code>18</code> — число туристов. Через неделю по такой записи трудно вспомнить, что нужно заменить. Имена помогут различить эти числа.</p>
      <p>Назовём цену билета <code>ticket_price</code>, а размер группы <code>people</code>. В формуле используем эти имена.</p>
      <div class="cb"><pre>
ticket_price = 1990
people = 18
total = ticket_price * people
print(total)
</pre><div class="out">35820</div></div>
      <p>Представь, что добавился один турист. Какая переменная изменится? Проверь себя. К общей сумме должна прибавиться стоимость одного билета.</p>
    </div>

    <div class="card" id="ch2-assign" data-old="ch2-part-2" data-s>
      <h3><span class="n">2</span>Как создать переменную</h3>
      <div class="analogy"><span class="ico">📦</span><div>Представь коробку с наклейкой. Наклейка — <b>имя</b> переменной, а то, что лежит внутри, — её <b>значение</b>.</div></div>
      <p>Переменная создаётся <b>присваиванием</b>. Слева от <code>=</code> запиши имя, справа — значение или выражение. Пробелы с двух сторон от знака помогают прочитать запись.</p>
      <div class="cb"><pre>
age = 14
name = 'Аня'
height = 1.62
</pre></div>
      <div class="note warn"><b class="t">Что означает знак =?</b>Знак <code>=</code> в Python — это <b>не</b> «равно» из математики. Он значит «положи значение справа в переменную слева». Поэтому <code>age = 14</code> — правильно, а <code>14 = age</code> — ошибка.</div>
      <p>Когда переменная создана, её имя можно использовать вместо значения: <code>print(age)</code> напечатает <code>14</code>.</p>
    </div>

    <div class="wide" id="ch2-trace" data-old="ch2-stepper" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Когда нужно пересчитать значение</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["price = 120","count = 3","total = price * count","price = 100","print(total)"],
        "start":"Как думаешь, что напечатает программа: 360 или 300? Проверь по шагам.",
        "steps":[
          {"line":1,"set":{"price":"120"},"note":"Создаём переменную <code>price</code> и кладём в неё 120."},
          {"line":2,"set":{"count":"3"},"note":"Создаём <code>count</code> со значением 3."},
          {"line":3,"set":{"total":"360"},"note":"Сначала Python считает правую часть: 120 · 3 = 360. В <code>total</code> кладётся готовое <b>число</b> 360, а не формула."},
          {"line":4,"set":{"price":"100"},"note":"В <code>price</code> кладём новое значение 100, старое 120 пропадает. А <code>total</code> не меняется — его уже посчитали."},
          {"line":5,"out":"360","note":"Печатаем <code>total</code> — там по-прежнему 360. Чтобы пересчитать, строку 3 нужно выполнить ещё раз."}
        ]}</script>
      </div>
    </div>

    <div class="card" id="ch2-update" data-old="ch2-part-4" data-s>
      <h3><span class="n">3</span>Новое значение из старого</h3>
      <p>Значение переменной можно менять сколько угодно раз. Часто новое значение считают из старого:</p>
      <div class="cb"><pre>
score = 10
score = score + 5
</pre></div>
      <p>Читается так: «возьми, что лежит в <code>score</code> (10), прибавь 5 и положи результат (15) обратно в <code>score</code>». Python <b>всегда сначала считает правую часть</b>, а потом кладёт результат в переменную слева.</p>
      <div class="note tip"><b class="t">Как это работает в турфирме</b>При списании бонусов цена уменьшается. В записи <code>price = price - bonus</code> справа используется прежняя цена. Когда вычитание закончится, слева сохранится новая.</div>
    </div>

    <div class="stepper" id="ch2-points" data-old="ch2-part-5" data-s>
      <div class="st-top"><h3>Считаем очки</h3><span class="st-badge">Разбор по шагам</span></div>
      <div class="st-body" style="grid-template-columns:minmax(0,1fr)">
        <div class="st-code" style="border-right:0;border-bottom:1px solid var(--code-line)"></div>
        <div class="st-side">
          <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
          <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
          <div><h4>Экран</h4><div class="st-out"></div></div>
        </div>
      </div>
      <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
      <script type="application/json">{"code":["score = 10","score = score + 5","score = score * 2","score = score + 1","print('Очки:', score)"],
      "start":"Попробуй сначала сам посчитать, сколько будет очков в конце.",
      "steps":[
        {"line":1,"set":{"score":"10"},"note":"В <code>score</code> кладём 10."},
        {"line":2,"set":{"score":"15"},"note":"Правая часть: 10 + 5 = 15. Кладём 15 обратно в <code>score</code>."},
        {"line":3,"set":{"score":"30"},"note":"Правая часть: 15 · 2 = 30."},
        {"line":4,"set":{"score":"31"},"note":"Снова берём последнее значение. Прибавляем единицу и сохраняем 31."},
        {"line":5,"out":"Очки: 31","note":"Печатаем текст и значение переменной."}
      ]}</script>
    </div>

    <div class="card" id="ch2-names" data-old="ch2-part-6" data-s>
      <h3><span class="n">4</span>Как назвать переменную</h3>
      <p><b>Правила</b> — без них будет ошибка:</p>
      <ul>
        <li>можно использовать буквы, цифры и знак <code>_</code>;</li>
        <li>начни с буквы или <code>_</code>. Имена <code>age</code> и <code>Age</code> разные. Ключевые слова Python, например <code>if</code> и <code>for</code>, заняты языком. Имя <code>print</code> допустимо, но тогда ты перекроешь команду печати;</li>
        <li>пробелы нельзя — вместо них <code>_</code>;</li>
        <li>большие и маленькие буквы различаются: <code>Age</code> и <code>age</code> — две разные переменные.</li>
      </ul>
      <p><b>Советы</b> — чтобы код был понятным:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Имя</th><th>Оценка</th></tr>
        <tr><td><code>a</code>, <code>x1</code>, <code>www</code></td><td><span class="bad">плохо</span> — непонятно, что внутри</td></tr>
        <tr><td><code>number_of_students_in_our_school</code></td><td><span class="bad">плохо</span> — слишком длинно</td></tr>
        <tr><td><code>2place</code>, <code>my age</code></td><td><span class="bad">ошибка</span> — нарушены правила</td></tr>
        <tr><td><code>ticket_price</code>, <code>username</code>, <code>total</code></td><td><span class="ok">хорошо</span> — сразу ясно, что хранится</td></tr>
      </table></div>
      <div class="note tip"><b class="t">Как назвать переменную из двух слов?</b>Пиши имена английскими словами маленькими буквами через <code>_</code>: <code>book_title</code>, <code>max_score</code>. Так принято у программистов на Python.</div>
    </div>

    <div class="card" id="ch2-types" data-old="ch2-part-7" data-s>
      <h3><span class="n">5</span>Типы данных</h3>
      <p>Данные бывают разных видов — <b>типов</b>. Пока нам нужны три:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Тип</th><th>Что это</th><th>Примеры</th></tr>
        <tr><td><code>int</code></td><td>целое число</td><td><code>14</code>, <code>-3</code>, <code>0</code></td></tr>
        <tr><td><code>float</code></td><td>дробное число</td><td><code>3.5</code>, <code>0.1</code>, <code>5.0</code></td></tr>
        <tr><td><code>str</code></td><td>строка, текст</td><td><code>'Аня'</code>, <code>'42'</code>, <code>''</code></td></tr>
      </table></div>
      <p>В <code>'42'</code> кавычки обозначают текст из двух символов. Так можно записать номер автобуса. А для расчёта стоимости 42 билетов нужно число <code>42</code>.</p>
      <div class="note warn"><b class="t">Как записать дробное число?</b>Дробь пишется через <b>точку</b>. <code>print(3,5)</code> напечатает <code>3 5</code> — для Python это два разных числа через запятую.</div>
      <p>У значения <code>5</code> тип <code>int</code>, у <code>5.0</code> — <code>float</code>, а у <code>'5'</code> — <code>str</code>. На экране число и текст могут выглядеть одинаково. Для проверки в примере используй <code>print(type('5'))</code>. В ответе <code>&lt;class 'str'&gt;</code> ищи слово <code>str</code>.</p>
      <p><b>Как получить текст.</b> <code>str(5)</code> даёт строку <code>'5'</code>. Так можно соединить подпись и номер, например <code>'Тур ' + str(5)</code>.</p>
      <p><b>Как получить дробное число.</b> <code>float('2.5')</code> даёт число <code>2.5</code>. Десятичную часть отделяй точкой. Если в условии целое количество дней, достаточно <code>int()</code>.</p>
    </div>

    <div class="card" id="ch2-operations" data-old="ch2-part-8" data-s>
      <h3><span class="n">6</span>Что умеют числа и строки</h3>
      <p>Одни и те же знаки работают по-разному в зависимости от типа:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Код</th><th>Результат</th><th>Почему</th></tr>
        <tr><td><code>3 + 4</code></td><td>7</td><td>числа складываются</td></tr>
        <tr><td><code>'3' + '4'</code></td><td>'34'</td><td>строки склеиваются</td></tr>
        <tr><td><code>'ха' * 3</code></td><td>'хахаха'</td><td>строка повторяется</td></tr>
        <tr><td><code>'3' + 4</code></td><td class="bad">ошибка</td><td>текст и число сложить нельзя</td></tr>
      </table></div>
      <p>Проверь тип каждого значения до расчёта. Если ответ состоит из повторяющихся цифр, один из множителей мог оказаться строкой.</p>
    </div>

    <div class="card" id="ch2-input" data-old="ch2-part-9" data-s>
      <h3><span class="n">7</span>input() · как задать вопрос и запомнить ответ</h3>
      <div class="cb" data-label="При вводе имени Аня"><pre>name = input('Как тебя зовут? ')
print('Привет,', name)</pre><div class="out">Привет, Аня</div></div>
      <p>Такой ответ получится, если на вопрос <code>Как тебя зовут?</code> ввести <code>Аня</code> и нажать <kbd>Enter</kbd>.</p>
      <ol>
        <li><code>input('Как тебя зовут? ')</code> показывает текст из скобок и ждёт. Пока ответ не введён, следующая строка не выполняется.</li>
        <li><code>name =</code> сохраняет введённую строку под именем <code>name</code>. В неё попадает только ответ. Кавычки при вводе имени не нужны.</li>
        <li><code>print('Привет,', name)</code> выводит приветствие и значение переменной через пробел. Если написать <code>'name'</code> в кавычках, появится само слово <code>name</code>.</li>
      </ol>
      <div class="note tip"><b class="t">Если в образце нет вопроса</b>Напиши <code>name = input()</code> с пустыми скобками. Программа по-прежнему ждёт ответ. Каждый вызов <code>input()</code> читает одну строку. Два ответа на разных строках требуют двух вызовов.</div>
      <p><b>Почему получается текст?</b> Программа заранее не знает, что означает ввод. <code>007</code> может быть номером билета, где важны оба нуля. Для вычислений преврати строку в число с помощью <a href="#ch2-convert">int()</a>.</p>
      <details><summary>Как отличить input() от print() на экране</summary>
      <p>Текст вопроса программа показывает сама. Ответ вводишь ты. Если заменить имя на <code>Ира</code>, вопрос останется прежним, а строка приветствия изменится.</p>
      <dl class="dialog-example"><dt>Вопрос программы</dt><dd>Как тебя зовут?</dd><dt>Твой ввод</dt><dd>Ира</dd><dt>Результат print()</dt><dd>Привет, Ира</dd></dl>
      <p>Код пиши в поле программы на платформе. После запуска вводи ответы в поле ввода по порядку. Точный текст вопроса и пробелы бери из задания.</p></details>
    </div>

    <div class="card" id="ch2-convert" data-old="ch2-part-10" data-s>
      <h3><span class="n">8</span>Как получить целое число через int()</h3>
      <p>К цене тура нужно прибавить стоимость дополнительных услуг. Если ввести 300, <code>input()</code> вернёт строку <code>'300'</code>. Python не сможет прибавить её к числу 2500. Сначала получи из строки целое число.</p>
      <div class="cb"><pre>
extra = input('Стоимость услуг: ')
extra = int(extra)
total = 2500 + extra
print('Итого:', total)
</pre><div class="out">Стоимость услуг: 300
Итого: 2800</div></div>
      <p>На второй строке <code>int()</code> получает текст из <code>extra</code> и возвращает целое число. Теперь под тем же именем хранится число. Введи только цифры суммы, без слова «рублей».</p>
      <div class="note tip"><b class="t">Те же действия короче</b>В записи <code>extra = int(input('Стоимость услуг: '))</code> сначала выполняется ввод, затем преобразование. Фамилию и страну оставь строками. Обратное преобразование числа в текст с помощью <code>str()</code> понадобится при работе со строками.</div>
      <p>В <code>int('12')</code> кавычки показывают, что на входе текст. Результат — число <code>12</code>. Если ввести <code>12 руб</code> или <code>3.5</code>, строка не обозначает целое число. Возникнет <a href="#fix-value">ValueError</a>.</p>
      <details><summary>Когда оставить текст, а когда получить число?</summary>
        <p>С именем, городом или номером билета вычислений обычно нет. Их можно оставить как есть. Чтобы прибавлять цены или вычитать бонусы, преобразуй каждый числовой ввод отдельно.</p>
        <div class="cb"><pre>a = int(input())
b = int(input())
print(a + b)</pre><div class="out">7</div></div>
        <p>Для этого примера введены <code>3</code> и <code>4</code> на разных строках. Убери оба вызова <code>int</code>, и получится <code>34</code>. Между строками знак <code>+</code> соединяет символы.</p>
      </details>
    </div>

    <div class="wide" id="ch2-addition" data-old="ch2-part-11" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Почему вместо 7 получается 34</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["a = input('Первое число: ')","b = input('Второе число: ')","print(a + b)","a = int(a)","b = int(b)","print(a + b)"],
        "start":"Пользователь введёт 3 и 4. Следи за столбиком «тип» у переменных.",
        "steps":[
          {"line":1,"set":{"a":"'3'"},"out":"⌨ Первое число: 3","note":"Пользователь ввёл 3. <code>input</code> вернул <b>строку</b> <code>'3'</code> — смотри, тип <code>str</code>."},
          {"line":2,"set":{"b":"'4'"},"out":"⌨ Второе число: 4","note":"В <code>b</code> тоже строка <code>'4'</code>."},
          {"line":3,"out":"34","note":"<code>+</code> между строками их <b>склеивает</b>: <code>'3' + '4'</code> = <code>'34'</code>. Ошибки нет, но ответ неправильный!"},
          {"line":4,"set":{"a":"3"},"note":"<code>int(a)</code> превращает строку <code>'3'</code> в число 3. Тип стал <code>int</code>."},
          {"line":5,"set":{"b":"4"},"note":"То же с <code>b</code>: теперь там число 4."},
          {"line":6,"out":"7","note":"Теперь <code>+</code> между числами складывает: 3 + 4 = 7. Вот так правильно."}
        ]}</script>
      </div>
    </div>

    <div class="card wide" id="ch2-errors" data-old="ch2-err-item" data-s>
      <h3>Частые ошибки</h3>
      <div class="errs" data-fixes="name text type value digit"></div>
    </div>

    <div class="card wide" id="ch2-practice" data-old="ch2-attempt" data-s>
      <h3>Практика. Билеты на экскурсию</h3>
      <p><b>Тренировка по желанию.</b> Предскажи, какие значения получатся после ввода. Сверь расчёт с разбором. Эти упражнения можно разобрать прямо в пособии.</p>
      <div class="attempt">
        <h4>1. Заполни пропуск</h4><p>Введи 3. Получиться должно 270. Если видишь много троек, какой тип остался у ввода?</p><div class="cb"><pre>
count = ___(input('Билетов? '))
print(count * 90)
</pre></div>
        <details><summary>Сверить решение шага 1</summary><div class="cb"><pre>
count = int(input('Билетов? '))
print(count * 90)
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>2. Измени пример</h4><p>Спроси ещё и цену билета в целых рублях. Для двух билетов по 80 рублей должно получиться 160.</p>
        <details><summary>Сверить решение шага 2</summary><div class="cb"><pre>
count = int(input('Билетов? '))
price = int(input('Цена? '))
print(count * price)
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>3. Напиши самостоятельно</h4><p>Узнай у туриста имя и целое число дней. Выведи имя и число дней на одной строке. Для Ани и 3 дней выведи «Аня, дней в пути: 3».</p>
        <details><summary>Сверить решение шага 3</summary><div class="cb"><pre>
name = input('Имя? ')
days = int(input('Дней? '))
print(name + ',', 'дней в пути:', days)
</pre></div></details>
      </div>
    </div>

    <div class="wide" data-quizset id="ch2-quiz" data-old="ch2-data-quizset" data-s>
      <div class="card" style="margin-bottom:12px"><h3>Самопроверка в пособии</h3><div class="score"><span></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
        <div class="quiz" data-answer="c"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
a = 5
a = a * 2
a = a + 1
print(a)
</pre></div><div class="opts"><button data-k="a">5</button><button data-k="b">10</button><button data-k="c">11</button></div><div class="why"><b></b>5 · 2 = 10, потом 10 + 1 = 11. Каждый раз новое значение считается из старого.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
a = 3
b = a
a = 10
print(b)
</pre></div><div class="opts"><button data-k="a">3</button><button data-k="b">10</button><button data-k="c">ошибка</button></div><div class="why"><b></b>В строке 2 в <code>b</code> положили значение 3. Потом <code>a</code> поменяли, но <code>b</code> от этого не меняется.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
x = '7'
print(x * 2)
</pre></div><div class="opts"><button data-k="a">14</button><button data-k="b">77</button><button data-k="c">ошибка</button></div><div class="why"><b></b><code>'7'</code> — строка, а строку <code>* 2</code> повторяет два раза.</div></div>
        <div class="quiz" data-answer="c"><p class="q">Пользователь ввёл 4. Что будет?</p><div class="cb"><pre>
n = input('Число: ')
print(n + 1)
</pre></div><div class="opts"><button data-k="a">5</button><button data-k="b">41</button><button data-k="c">ошибка</button></div><div class="why"><b></b>В <code>n</code> лежит строка <code>'4'</code>, а к строке нельзя прибавить число — будет <code>TypeError</code>. Нужно <code>int(input(...))</code>.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print(int('12') + 3)
</pre></div><div class="opts"><button data-k="a">123</button><button data-k="b">15</button><button data-k="c">ошибка</button></div><div class="why"><b></b><code>int('12')</code> превращает строку в число 12, а 12 + 3 = 15.</div></div>
        <div class="quiz" data-answer="c"><p class="q">Какое имя переменной допустимо?</p><div class="opts"><button data-k="a">2place</button><button data-k="b">my age</button><button data-k="c">my_age</button></div><div class="why"><b></b>Имя не может начинаться с цифры и не может содержать пробел. Вместо пробела — <code>_</code>.</div></div>
      </div>
    </div>

    <div class="card sum wide" id="ch2-summary" data-old="ch2-sum" data-s>
      <h3>Коротко о главе</h3>
      <ul>
        <li>Переменная — имя, за которым хранится значение. Создаётся присваиванием: <code>имя = значение</code>.</li>
        <li>Python сначала считает правую часть, потом кладёт результат в переменную. В переменной хранится значение, а не формула.</li>
        <li>При повторном присваивании имя получит новое значение. Ранее выполненные вычисления сами не повторятся.</li>
        <li>Имя: буквы, цифры, <code>_</code>, не с цифры, без пробелов. Не используй ключевые слова. Лучше выбрать понятное английское имя.</li>
        <li>Типы: <code>int</code> — целое, <code>float</code> — дробь, <code>str</code> — текст.</li>
        <li><code>input()</code> всегда возвращает строку. Для расчётов с целыми числами преобразуй введённые цифры с помощью <code>int()</code>.</li>
      </ul>
    </div>
  </div>
  <div class="end nos"><p>Разобрался со всем в этой главе?</p><button class="btn donebtn" data-ch="2" type="button"></button></div>
</section>
`);
