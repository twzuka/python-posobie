document.write(String.raw`
<section class="sec" id="ch8" data-c="8">
  <div class="sec-head" id="ch8-part-0">
    <div class="sec-num">08</div>
    <div><span class="code">Глава 08</span><h2>Циклы. Продолжение</h2><p>Как перебрать все символы строки, повторить действие нужное число раз с range() и досрочно выйти из цикла через break.</p></div>
  </div>
  <ul class="goals nos">
    <li>перебирать строку через for</li>
    <li>проверять символ через in</li>
    <li>повторять n раз с range()</li>
    <li>выбирать между for и while</li>
    <li>прерывать цикл через break</li>
  </ul>

  <div class="grid">
    <div class="card" id="ch8-letters" data-old="ch8-part-1" data-s>
      <h3><span class="n">1</span>Перебор строки</h3>
      <p><code>for</code> подходит, когда надо проверить каждый символ строки. Например, при проверке логина важно заметить даже последнюю букву или цифру.</p>
      <p>Строка — это <b>последовательность</b> символов. Цикл <code>for</code> берёт их по одному, с первого до последнего. Посмотри, что случится с двумя одинаковыми буквами подряд.</p>
      <div class="cb"><pre>
login = 'kitty'
for symbol in login:
    print(symbol)
</pre><div class="out">k
i
t
t
y</div></div>
      <p>На каждом шаге в <code>symbol</code> попадает следующий символ из <code>login</code>. Две буквы <code>t</code> стоят на разных местах. Цикл увидит обе.</p>
      <div class="note tip"><b class="t">Почему это удобно</b>Не нужен счётчик и не нужно знать длину строки: Python сам знает, где начало и где конец. Сколько символов — столько и шагов.</div>
    </div>

    <div class="card" id="ch8-for" data-old="ch8-part-2" data-s>
      <h3><span class="n">2</span>Как записать for</h3>
      <div class="cb"><pre>
for letter in 'кот':
    print(letter)
</pre></div>
      <ul>
        <li>после <code>for</code> — имя новой переменной (придумай понятное: <code>letter</code>, <code>symbol</code>);</li>
        <li>слово <code>in</code> («в»);</li>
        <li>что перебираем — строку или <code>range()</code>;</li>
        <li>двоеточие и тело с отступом, как в <code>while</code> и <code>if</code>.</li>
      </ul>
      <p>При каждом повторе переменная <code>letter</code> получает новое значение. Для строки <code>'кот'</code> это сначала <code>'к'</code>, затем <code>'о'</code>, затем <code>'т'</code>. Вручную увеличивать номер буквы не нужно. Если строка пустая, тело цикла не выполнится ни разу.</p>
    </div>

    <div class="card" id="ch8-in" data-old="ch8-part-3" data-s>
      <h3><span class="n">3</span>Оператор in</h3>
      <p><code>in</code> работает и без цикла: проверяет, есть ли символ или слово в строке. Ответ — <code>True</code> или <code>False</code>.</p>
      <div class="cb"><pre>
print('а' in 'мама')
print('x' in 'Python')
print('кот' in 'котлета')
</pre><div class="out">True
False
True</div></div>
      <p>В заголовке <code>for</code> слово <code>in</code> указывает, что перебираем. Внутри <code>if</code> оно проверяет, есть ли текущий символ в списке запретов. Набор знаков возьми из своего условия.</p>
      <div class="cb"><pre>
login = input('Логин: ')
bad = '=?*^$№@_,;:#%&amp;.'
for symbol in login:
    if symbol in bad:
        print('Нельзя использовать:', symbol)
</pre></div>
    </div>

    <div class="card" id="ch8-range" data-old="ch8-part-4" data-s>
      <h3><span class="n">4</span>Повторить n раз: range()</h3>
      <p><code>range()</code> создаёт последовательность чисел, а <code>for</code> перебирает её. Так удобно повторить действие нужное число раз:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Запись</th><th>Числа</th></tr>
        <tr><td><code>range(5)</code></td><td>0, 1, 2, 3, 4</td></tr>
        <tr><td><code>range(2, 6)</code></td><td>2, 3, 4, 5</td></tr>
        <tr><td><code>range(0, 10, 2)</code></td><td>0, 2, 4, 6, 8 — шаг 2</td></tr>
      </table></div>
      <div class="note warn"><b class="t">Как со срезами</b>Последнее число в <code>range</code> <b>не входит</b>. <code>range(5)</code> — это пять чисел, от 0 до 4.</div>
      <div class="cb"><pre>
for i in range(3):
    wish = input('Твоё желание: ')
    print('Желание', i + 1, 'записано')
print('Все желания учтены!')
</pre></div>
      <div class="note tip"><b class="t">Номер попытки</b>В <code>range(3)</code> первый номер равен нулю. Для вывода номеров 1, 2 и 3 подойдёт <code>i + 1</code>. В <code>range(1, 4)</code> номера уже начинаются с единицы.</div>
      <p>Когда создаёшь групповой чат, приветствие нужно каждому участнику, а сообщение о готовности чата — один раз. Какая команда получит отступ под <code>for</code>?</p>
      <p><b>Если нужны номера от 1 до 5.</b> Начни с 1 и укажи правую границу 6. Вызов <code>range(1, 6)</code> даёт 1, 2, 3, 4, 5. Вызов <code>range(5)</code> даёт 0, 1, 2, 3, 4. Повторов поровну, значения разные.</p>
    </div>

    <div class="card" id="ch8-choose" data-old="ch8-part-5" data-s>
      <h3><span class="n">5</span>for или while?</h3>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Ситуация</th><th>Цикл</th></tr>
        <tr><td>Перебрать все символы строки</td><td><code>for</code></td></tr>
        <tr><td>Повторить известное число раз (5, n)</td><td><code>for … in range()</code></td></tr>
        <tr><td>Повторять, пока не введут «off» / правильный пароль</td><td><code>while</code></td></tr>
        <tr><td>Сколько будет шагов — заранее неизвестно</td><td><code>while</code></td></tr>
      </table></div>
      <p>Сравни два способа сделать одно и то же:</p>
      <div class="vs">
        <div class="cb"><pre>
i = 0
while i < 5:
    print(i)
    i += 1
</pre></div>
        <div class="cb"><pre>
for i in range(5):
    print(i)
</pre></div>
      </div>
      <p>С <code>for</code> короче, и нельзя забыть <code>i += 1</code>.</p>
    </div>

    <div class="card" id="ch8-break" data-old="ch8-part-6" data-s>
      <h3><span class="n">6</span>break — выйти досрочно</h3>
      <p>В учебной задаче «Друзья Рядом» есть три попытки. Если ответ подошёл сразу, игру пора закончить. Команда <code>break</code> <b>прерывает цикл</b>. Возьми для проверки только выдуманные данные.</p>
      <div class="cb"><pre>
for attempt in range(3):
    guess = input('Какое слово загадано? ')
    if guess == 'kitty':
        print('Угадано с попытки', attempt + 1)
        break
    print('Неверно')
</pre></div>
      <p>После <code>break</code> Python сразу переходит к первой строке <b>после</b> цикла. <code>break</code> работает и в <code>while</code>.</p>
      <div class="note warn"><b class="t">Где можно поставить break?</b><code>break</code> можно писать только внутри цикла. Обычно он стоит внутри <code>if</code>: «если случилось то-то — хватит».</div>
      <p>При проверке логина можно прекратить перебор сразу после первого запрещённого знака. Если нужно посчитать <b>все</b> такие знаки, <code>break</code> помешает — остальные символы останутся непроверенными.</p>
    </div>

    <div class="card wide" id="ch8-nested" data-old="ch8-part-7" data-s>
      <h3><span class="n">7</span>Конструкции внутри друг друга</h3>
      <p>В личном кабинете можно начинать игру несколько раз. У каждой игры свои попытки. Посмотри на короткий пример с двумя раундами. Как меняется номер попытки <code>j</code>, когда начинается следующий раунд <code>i</code>?</p>
      <div class="cb"><pre>
for i in range(2):
    for j in range(3):
        print(i, j)
</pre></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Ряд i</th><th scope="col">Столбец 0</th><th scope="col">Столбец 1</th><th scope="col">Столбец 2</th></tr></thead><tbody><tr><td>0</td><td>0 0</td><td>0 1</td><td>0 2</td></tr><tr><td>1</td><td>1 0</td><td>1 1</td><td>1 2</td></tr></tbody></table></div>
      <p>Каждый ряд таблицы — раунд, каждый столбец — попытка. Если один раз сыграть все три попытки, а потом начать заново, номера попыток повторятся. Всего программа выведет шесть пар чисел.</p>
      <p>Циклы и условия можно вкладывать как угодно: <code>if</code> в <code>for</code>, <code>for</code> в <code>while</code>. Пример — меню с игрой «Угадай число»:</p>
      <div class="cb"><pre>
action = input('game — играть, off — выход: ')
while action != 'off':
    if action == 'game':
        for i in range(3):
            if input('Твоё число: ') == '5':
                print('Угадал! Ты выиграл билет на концерт!')
                break
    action = input('game — играть, off — выход: ')
</pre></div>
      <p>Читаем по отступам: <code>while</code> крутит меню, пока не введут «off». Внутри него <code>if</code> запускает игру, а в игре <code>for</code> даёт 3 попытки. <code>break</code> выходит только из <b>ближайшего</b> цикла — из <code>for</code>, а меню продолжает работать.</p>
    </div>

    <div class="wide" id="ch8-trace" data-old="ch8-stepper" data-s>
      <div class="stepper">
        <div class="st-top"><h3>for перебирает строку</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["login = 'ax@b#'","bad = '@#$%'","count = 0","for symbol in login:","    if symbol in bad:","        count += 1","print('Запрещённых:', count)"],
        "start":"Считаем запрещённые символы в логине <code>'ax@b#'</code>. Следи за переменной <code>symbol</code> — она меняется сама.",
        "steps":[
          {"line":1,"set":{"login":"'ax@b#'"},"note":"Логин из 5 символов — значит, будет 5 шагов цикла."},
          {"line":2,"set":{"bad":"'@#$%'"},"note":"Строка с запрещёнными символами."},
          {"line":3,"set":{"count":"0"},"note":"Счётчик запрещённых."},
          {"line":4,"set":{"symbol":"'a'"},"note":"Шаг 1: <code>symbol</code> = первый символ <code>'a'</code>."},
          {"line":5,"note":"<code>'a' in '@#$%'</code>? Нет. Счётчик не трогаем."},
          {"line":4,"set":{"symbol":"'x'"},"note":"Шаг 2: следующий символ <code>'x'</code>."},
          {"line":5,"note":"<code>'x'</code> не запрещён."},
          {"line":4,"set":{"symbol":"'@'"},"note":"Шаг 3: <code>'@'</code>."},
          {"line":5,"note":"<code>'@' in '@#$%'</code>? Да!"},
          {"line":6,"set":{"count":"1"},"note":"Счётчик: 1."},
          {"line":4,"set":{"symbol":"'b'"},"note":"Шаг 4: <code>'b'</code>."},
          {"line":5,"note":"Не запрещён."},
          {"line":4,"set":{"symbol":"'#'"},"note":"Шаг 5: <code>'#'</code>."},
          {"line":5,"note":"Запрещён!"},
          {"line":6,"set":{"count":"2"},"note":"Счётчик: 2. Символы закончились — цикл завершён."},
          {"line":7,"out":"Запрещённых: 2","note":"Печатаем результат. Заметь: мы нигде не писали, сколько шагов делать, — <code>for</code> понял это сам по длине строки."}
        ]}</script>
      </div>
    </div>

    <div class="wide" id="ch8-stop" data-old="ch8-part-9" data-s>
      <div class="stepper">
        <div class="st-top"><h3>range() и break</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["for attempt in range(3):","    password = input('Пароль: ')","    if password == 'kitty':","        print('Вход с попытки', attempt + 1)","        break","    print('Неверно')","print('Конец программы')"],
        "start":"Три попытки ввести пароль. Пользователь введёт «cat», а потом «kitty».",
        "steps":[
          {"line":1,"set":{"attempt":"0"},"note":"<code>range(3)</code> — это 0, 1, 2. Первый шаг: <code>attempt</code> = 0."},
          {"line":2,"set":{"password":"'cat'"},"out":"⌨ Пароль: cat","note":"Первая попытка."},
          {"line":3,"note":"<code>'cat' == 'kitty'</code>? Нет — пропускаем строки 4 и 5."},
          {"line":6,"out":"Неверно","note":"Шаг цикла закончен."},
          {"line":1,"set":{"attempt":"1"},"note":"Второй шаг: <code>attempt</code> = 1."},
          {"line":2,"set":{"password":"'kitty'"},"out":"⌨ Пароль: kitty","note":"Вторая попытка."},
          {"line":3,"note":"<code>'kitty' == 'kitty'</code>? Да!"},
          {"line":4,"out":"Вход с попытки 2","note":"<code>attempt + 1</code> = 2 — «человеческий» номер попытки."},
          {"line":5,"note":"<code>break</code> — немедленно выходим из цикла. Третьей попытки (<code>attempt</code> = 2) не будет, строка 6 тоже пропускается."},
          {"line":7,"out":"Конец программы","note":"Первая строка после цикла."}
        ]}</script>
      </div>
    </div>

    <div class="card wide" id="ch8-errors" data-old="ch8-err-item" data-s>
      <h3>Частые ошибки</h3>
      <div class="errs" data-fixes="iterable break range stop"></div>
    </div>

    <div class="card wide" id="ch8-practice" data-old="ch8-attempt" data-s>
      <h3>Практика. Проверка логина</h3>
      <p>Это дополнительная тренировка по теме урока. Сначала предскажи результат, затем раскрой решение и сравни со своим. На платформе следуй условию своего уровня.</p>
      <div class="attempt">
        <h4>1. Заполни пропуск</h4><p>Найди, сколько в логине цифр. Ожидается 2.</p><div class="cb"><pre>
count = 0
for letter in 'a2b3':
    if letter ___ '0123456789':
        count += 1
print(count)
</pre></div>
        <details><summary>Сверить решение шага 1</summary><div class="cb"><pre>
count = 0
for letter in 'a2b3':
    if letter in '0123456789':
        count += 1
print(count)
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>2. Измени пример</h4><p>Вместо цифр считай запрещённые символы @ и #. Для @cat# жди 2, для cat жди 0.</p>
        <details><summary>Сверить решение шага 2</summary><div class="cb"><pre>
count = 0
for letter in input('Логин: '):
    if letter in '@#':
        count += 1
print(count)
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>3. Напиши самостоятельно</h4><p>Выведи номера мест в кинозале. В нём три ряда по два кресла. Нумерация с 1. Проверь шесть строк от «1 1» до «3 2».</p>
        <details><summary>Сверить решение шага 3</summary><div class="cb"><pre>
for row in range(3):
    for seat in range(2):
        print(row + 1, seat + 1)
</pre></div></details>
      </div>
    </div>

    <div class="wide" data-quizset id="ch8-quiz" data-old="ch8-data-quizset" data-s>
      <div class="card" style="margin-bottom:12px"><h3>Проверь себя</h3><div class="score"><span></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
for i in range(3):
    print(i)
</pre></div><div class="opts"><button data-k="a">0 1 2</button><button data-k="b">1 2 3</button><button data-k="c">0 1 2 3</button></div><div class="why"><b></b><code>range(3)</code> — это 0, 1, 2. Число 3 не входит.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Сколько раз выполнится тело цикла?</p><div class="cb"><pre>
for i in range(2, 5):
    print('шаг')
</pre></div><div class="opts"><button data-k="a">5</button><button data-k="b">3</button><button data-k="c">2</button></div><div class="why"><b></b>Числа 2, 3, 4 — три шага.</div></div>
        <div class="quiz" data-answer="c"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
for ch in 'abc':
    print(ch * 2)
</pre></div><div class="opts"><button data-k="a">abcabc</button><button data-k="b">a b c a b c</button><button data-k="c">aa bb cc</button></div><div class="why"><b></b>На каждом шаге берём один символ и повторяем его дважды.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
count = 0
for ch in 'banana':
    if ch == 'a':
        count += 1
print(count)
</pre></div><div class="opts"><button data-k="a">1</button><button data-k="b">3</button><button data-k="c">6</button></div><div class="why"><b></b>В «banana» три буквы <code>a</code>.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
for i in range(10):
    if i == 3:
        break
    print(i)
</pre></div><div class="opts"><button data-k="a">0 1 2</button><button data-k="b">0 1 2 3</button><button data-k="c">0 … 9</button></div><div class="why"><b></b>Когда <code>i</code> = 3, срабатывает <code>break</code> — ещё до <code>print</code>.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print('x' in 'Python')
</pre></div><div class="opts"><button data-k="a">True</button><button data-k="b">False</button><button data-k="c">-1</button></div><div class="why"><b></b>Буквы <code>x</code> в слове нет. <code>in</code> отвечает True/False, а -1 возвращает <code>find</code>.</div></div>
      </div>
    </div>

    <div class="card sum wide" id="ch8-summary" data-old="ch8-sum" data-s>
      <h3>Коротко о главе</h3>
      <ul>
        <li><code>for x in строка:</code> — перебирает символы по одному, счётчик не нужен.</li>
        <li><code>'a' in s</code> — есть ли символ или слово в строке (True/False).</li>
        <li><code>range(n)</code> — числа 0…n-1, <code>range(a, b)</code> — a…b-1. Для повтора n раз: <code>for i in range(n):</code>.</li>
        <li>Число шагов известно — <code>for</code>; повторять, пока что-то не случится, — <code>while</code>.</li>
        <li><code>break</code> сразу выходит из ближайшего цикла.</li>
      </ul>
    </div>
  </div>
  <div class="end nos"><p>Разобрался со всем в этой главе?</p><button class="btn donebtn" data-ch="8" type="button"></button></div>
</section>
`);
