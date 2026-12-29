document.write(String.raw`
<section class="sec" id="ch1" data-c="1">
  <div class="sec-head" id="ch1-part-0">
    <div class="sec-num">01</div>
    <div><span class="code">Глава 01</span><h2>Введение в язык Python</h2><p>Разберись, как составлять точные команды и выводить результат через print().</p></div>
  </div>
  <ul class="goals nos">
    <li>понимать, что такое алгоритм и программа</li>
    <li>знать три правила записи кода</li>
    <li>печатать текст и числа через print()</li>
    <li>считать с + − * / // % **</li>
  </ul>

  <div class="grid">
    <div class="card wide" id="ch1-run" data-old="ch1-part-1" data-s>
      <h3>Как прочитать программу</h3>
      <p>Допустим, надо узнать, сколько дней в двух неделях. Вот алгоритм для этой задачи.</p>
      <ol><li>Возьми число дней в неделе — <b>7</b>.</li>
      <li>Умножь его на <b>2</b>. В Python знак умножения — <code>*</code>.</li>
      <li>Покажи ответ с помощью <code>print()</code>.</li></ol>
      <div class="py-sample">
        <div class="cb py-example" data-label="Программа"><pre>print(7 * 2)</pre><div class="out">14</div></div>
        <p>Сначала Python вычисляет <code>7 * 2</code>, потом выводит число.</p>
        <a href="#ch1-print">Как работает print() →</a>
      </div>
    </div>
    <div class="card" id="ch1-algorithm" data-old="ch1-part-2" data-s>
      <h3><span class="n">1</span>Как отличить алгоритм от программы</h3>
      <p><b>Алгоритм</b> описывает, какие действия и в каком порядке приведут к результату. Его можно записать словами или нарисовать в виде схемы.</p>
      <p><b>Язык программирования</b> задаёт правила записи команд. Python — один из таких языков. <b>Программа</b> — запись команд, которую компьютер может выполнить.</p>
      <p>Например, алгоритм покупки такой. Сначала посчитай стоимость двух билетов по 30 рублей, потом вычти стоимость из 100 рублей. Если поменять шаги местами, на первом шаге ещё неизвестно, сколько вычесть.</p>
      <div class="cb"><pre>print(2 * 30)
print(100 - 2 * 30)</pre><div class="out">60
40</div></div>
      <p>В первой строке видна стоимость, во второй — сдача. Вторая команда вычисляет стоимость заново. На следующем уроке <a href="#ch2-variables">переменная</a> поможет сохранить её для дальнейших расчётов.</p>
    </div>

    <div class="card" id="ch1-rules" data-old="ch1-part-3" data-s>
      <h3><span class="n">2</span>Три правила Python</h3>
      <p>Найти ошибку в короткой программе помогают три проверки. Их удобно делать по очереди, сверху вниз.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Правило</th><th>Что значит</th></tr>
        <tr><td><b>Правило порядка</b></td><td>Команды выполняются по очереди, строка за строкой.</td></tr>
        <tr><td><b>Правило начала</b></td><td>В первых программах начинай команду с левого края строки. Пробелы для рисунка или надписи ставь внутри кавычек.</td></tr>
        <tr><td><b>Правило оформления</b></td><td><code>print</code> и <code>Print</code> — разные слова. Проверяй пары скобок и кавычек, а также запятые между аргументами.</td></tr>
      </table></div>
      <div class="cb"><pre>print('Начало')
print('  *')
print('Конец')</pre><div class="out">Начало
  *
Конец</div></div>
      <p>У всех трёх команд буква <code>p</code> стоит у левого края. Два пробела перед звёздочкой находятся внутри текста. Поэтому они появятся в выводе.</p>
    </div>

    <div class="card" id="ch1-print" data-old="ch1-part-4" data-s>
      <h3><span class="n">3</span>Функция print()</h3>
      <p><b>Функция</b> выполняет действие по имени. Запись <code>print('Привет!')</code> вызывает функцию <code>print</code>. Скобки показывают, что её нужно выполнить. Кавычки обозначают, где начинается и заканчивается текст.</p>
      <p>Значение, которое передают функции, называют <b>аргументом</b>. В этом примере аргумент — строка <code>'Привет!'</code>. В вывод попадает сам текст без кавычек.</p>
      <div class="cb"><pre>
print('Привет, мир!')
print('Я учу Python')
</pre><div class="out">Привет, мир!
Я учу Python</div></div>
      <p>По умолчанию после каждого вызова <code>print</code> курсор переходит на новую строку. Пустой <code>print()</code> печатает пустую строку — удобно, чтобы сделать отступ.</p>
    </div>

    <div class="card" id="ch1-quotes" data-old="ch1-part-5" data-s>
      <h3><span class="n">4</span>Текст в кавычках, числа — без</h3>
      <p>Текст (его называют <b>строкой</b>) пишется в кавычках. Числа и вычисления — без кавычек. Сравни:</p>
      <div class="cb"><pre>
print('2 + 3')
print(2 + 3)
</pre><div class="out">2 + 3
5</div></div>
      <p>В кавычках Python ничего не считает, а просто печатает символы как есть. Без кавычек — вычисляет.</p>
      <p>Кавычки можно ставить одинарные <code>'…'</code> или двойные <code>"…"</code> — главное, одинаковые с обеих сторон.</p>
      <div class="note tip"><b class="t">Где найти кавычки на клавиатуре?</b>Одинарная кавычка <code>'</code> находится на клавише <b>Э</b> в английской раскладке. Переключай раскладку перед тем, как писать код.</div>
    </div>

    <div class="card" id="ch1-arguments" data-old="ch1-part-6" data-s>
      <h3><span class="n">5</span>Несколько аргументов через запятую</h3>
      <p>В <code>print</code> можно передать несколько аргументов через запятую. Python напечатает их в одну строку и сам поставит между ними <b>пробел</b>.</p>
      <div class="cb"><pre>
print('Мне', 14, 'лет')
print('Итого:', 150 * 3, 'рублей')
</pre><div class="out">Мне 14 лет
Итого: 450 рублей</div></div>
      <div class="note warn"><b class="t">Откуда взялись два пробела?</b>Пробел внутри кавычек тоже печатается. <code>print('Мне ', 14)</code> даст два пробела подряд: <code>Мне  14</code>.</div>
    </div>

    <div class="card" id="ch1-math" data-old="ch1-part-7" data-s>
      <h3><span class="n">6</span>Арифметика</h3>
      <p>Выражение в скобках <code>print()</code> даёт один результат. В таблице показано, как его получить.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Знак</th><th>Действие</th><th>Пример</th><th>Ответ</th></tr>
        <tr><td><code>+</code></td><td>сложение</td><td><code>7 + 2</code></td><td>9</td></tr>
        <tr><td><code>-</code></td><td>вычитание</td><td><code>7 - 2</code></td><td>5</td></tr>
        <tr><td><code>*</code></td><td>умножение</td><td><code>7 * 2</code></td><td>14</td></tr>
        <tr><td><code>/</code></td><td>деление</td><td><code>7 / 2</code></td><td>3.5</td></tr>
        <tr><td><code>//</code></td><td>деление с округлением вниз</td><td><code>7 // 2</code></td><td>3</td></tr>
        <tr><td><code>%</code></td><td>остаток от деления</td><td><code>7 % 2</code></td><td>1</td></tr>
        <tr><td><code>**</code></td><td>степень</td><td><code>2 ** 10</code></td><td>1024</td></tr>
      </table></div>
      <div class="note warn"><b class="t">Почему получилось 5.0?</b>При делении целых чисел <code>/</code> даёт число типа <code>float</code> даже при делении нацело. <code>10 / 2</code> → <code>5.0</code>, а не <code>5</code>. Дробная часть в Python отделяется <b>точкой</b>, а не запятой.</div>
    </div>

    <div class="card" id="ch1-division" data-old="ch1-part-8" data-s>
      <h3><span class="n">7</span>// и % — как это понять</h3>
      <p>Для целых чисел <code>//</code> округляет частное вниз, к меньшему целому или оставляет точный целый ответ. Так, <code>-7 // 2</code> даёт <b>−4</b>, потому что −3,5 лежит между −4 и −3.</p>
      <p>Вспомни деление с остатком из младшей школы. Разделим 17 конфет на 5 друзей:</p>
      <div class="analogy"><span class="ico">🍬</span><div>Каждому достанется по <b>3</b> конфеты — это <code>17 // 5</code>. И <b>2</b> конфеты останутся лишними — это <code>17 % 5</code>.</div></div>
      <p>Эти два знака очень часто пригождаются:</p>
      <ul>
        <li><code>n % 2</code> равно 0 — число <b>чётное</b>, равно 1 — <b>нечётное</b>;</li>
        <li><code>n % 10</code> — <b>последняя цифра</b> числа: <code>1234 % 10</code> → 4;</li>
        <li><code>n // 10</code> для положительного целого — число <b>без последней цифры</b>: <code>1234 // 10</code> → 123;</li>
        <li>минуты в часы: <code>135 // 60</code> → 2 часа, <code>135 % 60</code> → 15 минут.</li>
      </ul>
    </div>

    <div class="card" id="ch1-priority" data-old="ch1-part-9" data-s>
      <h3><span class="n">8</span>Порядок действий</h3>
      <p>Python считает по правилам математики: сначала <code>**</code>, потом <code>* / // %</code>, потом <code>+ -</code>. Скобки меняют порядок.</p>
      <div class="cb"><pre>
print(2 + 3 * 4)
print((2 + 3) * 4)
</pre><div class="out">14
20</div></div>
      <div class="note tip"><b class="t">Как изменить порядок действий?</b>Скобками выдели то, что нужно посчитать первым. В <code>2 + 3 * 4</code> сначала умножаются 3 и 4, получается 14. В <code>(2 + 3) * 4</code> сначала складываются 2 и 3, получается 20.</div>
    </div>

    <div class="wide" id="ch1-trace" data-old="ch1-stepper" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Как Python выполняет программу</h3><span class="st-badge">Готовый разбор</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
            <div hidden class="st-vars-box"></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["print('Считаем покупку')","print('Тетради:', 4 * 35)","print('Ручки:', 3 * 20)","print('Всего:', 4 * 35 + 3 * 20)"],
        "start":"Какой текст появится первым? Нажми «Шаг» и сравни ответ с прогнозом.",
        "steps":[
          {"line":1,"out":"Считаем покупку","note":"Строка 1. Аргумент в кавычках — это текст, Python печатает его как есть."},
          {"line":2,"out":"Тетради: 140","note":"Строка 2. Два аргумента через запятую. Сначала Python считает <code>4 * 35</code> = 140, потом печатает текст и число через пробел."},
          {"line":3,"out":"Ручки: 60","note":"Строка 3. Так же: <code>3 * 20</code> = 60."},
          {"line":4,"out":"Всего: 200","note":"Строка 4. Сначала умножения (140 и 60), потом сложение: 200. Строки кончились — программа завершена."}
        ]}</script>
      </div>
    </div>

    <div class="card wide" id="ch1-errors" data-old="ch1-err-item" data-s>
      <h3>Частые ошибки</h3>
      <p>Опечатка может вызвать <b>исключение</b>. Это событие останавливает обычный ход программы. Сообщение объясняет, что случилось. Если видишь <code>Traceback</code>, выше сообщения показан путь к месту сбоя. Начни с того, что прочитай <b>последнюю строку</b> сообщения — там написано, что не так. А <code>line 3</code> подскажет номер строки. В разных версиях Python текст сообщения может немного отличаться.</p>
      <div class="errs" data-fixes="print quotes string space zero"></div>
    </div>

    <div class="card wide" id="ch1-practice" data-old="ch1-attempt" data-s>
      <h3>По желанию. Три задачи на вычисления</h3>
      <p>Эти три упражнения можно разобрать в пособии по желанию. Предскажи ответ и открой решение, чтобы сравнить ход вычислений.</p>
      <div class="attempt">
        <h4>1. Заполни пропуск</h4><p>Три билета по 40 рублей и один сок за 15. Замени ___ знаком действия. Проверь сумму 135.</p><div class="cb"><pre>
print(3 ___ 40 + 15)
</pre></div>
        <details><summary>Сверить решение шага 1</summary><div class="cb"><pre>
print(3 * 40 + 15)
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>2. Измени пример</h4><p>Теперь сок нужен каждому из троих. Куда поставишь скобки, чтобы получить 165 рублей?</p>
        <details><summary>Сверить решение шага 2</summary><div class="cb"><pre>
print(3 * (40 + 15))
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>3. Напиши самостоятельно</h4><p>Сделай калькулятор для похода в кино. Два билета по 90, два стакана сока по 30, у тебя 300 рублей. Выведи стоимость и сдачу на разных строках. Проверь 240 и 60.</p>
        <details><summary>Сверить решение шага 3</summary><div class="cb"><pre>
print(2 * (90 + 30))
print(300 - 2 * (90 + 30))
</pre></div></details>
      </div>
    </div>

    <div class="wide" data-quizset id="ch1-quiz" data-old="ch1-data-quizset" data-s>
      <div class="card"><h3>Как предсказать вывод</h3>
        <p>Смотри на содержимое скобок. Текст в кавычках попадает в ответ как есть. Выражение без кавычек Python сначала вычисляет.</p>
        <details class="theory"><summary>Чем отличаются print('2 * 7') и print(2 * 7)?</summary><p>Первая команда покажет <code>2 * 7</code> вместе со знаком умножения. Вторая напечатает число <code>14</code>.</p></details>
      </div>
      <div class="card" style="margin-bottom:12px"><h3>Проверь себя</h3><div class="score"><span></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print(7 // 2)
</pre></div><div class="opts"><button data-k="a">3.5</button><button data-k="b">3</button><button data-k="c">1</button></div><div class="why"><b></b><code>//</code> — деление с округлением вниз. 7 = 2 · 3 + 1, целая часть — 3. Дробь 3.5 дал бы знак <code>/</code>, а 1 — это остаток <code>%</code>.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print('5 * 2', 5 * 2)
</pre></div><div class="opts"><button data-k="a">10 10</button><button data-k="b">5 * 2 10</button><button data-k="c">5 * 25 * 2</button></div><div class="why"><b></b>Первый аргумент в кавычках — это текст, он печатается как есть. Второй — вычисление, получается 10. Между ними пробел.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print(2 + 2 * 2)
</pre></div><div class="opts"><button data-k="a">6</button><button data-k="b">8</button><button data-k="c">2 + 2 * 2</button></div><div class="why"><b></b>Сначала умножение: 2 · 2 = 4, потом сложение: 2 + 4 = 6.</div></div>
        <div class="quiz" data-answer="c"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print(10 / 5)
</pre></div><div class="opts"><button data-k="a">2</button><button data-k="b">0</button><button data-k="c">2.0</button></div><div class="why"><b></b>При делении этих целых чисел через <code>/</code> результат имеет тип <code>float</code>. Поэтому Python показывает <code>2.0</code>.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print(17 % 5)
</pre></div><div class="opts"><button data-k="a">2</button><button data-k="b">3</button><button data-k="c">3.4</button></div><div class="why"><b></b><code>%</code> — остаток. 17 = 5 · 3 + 2, остаток 2.</div></div>
        <div class="quiz" data-answer="b"><p class="q">В какой строке ошибка?</p><div class="opts"><button data-k="a">print("Привет")</button><button data-k="b">Print("Привет")</button><button data-k="c">print('Привет', 'мир')</button></div><div class="why"><b></b><code>Print</code> с большой буквы Python не знает — будет <code>NameError</code>. Двойные кавычки и несколько аргументов — это нормально.</div></div>
      </div>
    </div>

    <div class="card sum wide" id="ch1-summary" data-old="ch1-sum" data-s>
      <h3>Коротко о главе</h3>
      <ul>
        <li>Программа — это алгоритм на языке программирования. Компьютер делает только то, что написано.</li>
        <li>Код выполняется сверху вниз, пишется с начала строки, буква в букву.</li>
        <li><code>print()</code> печатает аргументы; несколько аргументов разделяются запятой и печатаются через пробел.</li>
        <li>Текст — в кавычках, числа и вычисления — без.</li>
        <li><code>/</code> для целых даёт <code>float</code>, <code>//</code> округляет частное вниз, <code>%</code> — остаток, <code>**</code> — степень.</li>
      </ul>
    </div>
  </div>
  <div class="end nos"><p>Разобрался со всем в этой главе?</p><button class="btn donebtn" data-ch="1" type="button"></button></div>
</section>
`);
