document.write(String.raw`
<section class="sec" id="ch3" data-c="3">
  <div class="sec-head" id="ch3-part-0">
    <div class="sec-num">03</div>
    <div><span class="code">Глава 03</span><h2>Строки</h2><p>Как узнать длину текста, достать из него нужный символ или кусок и найти в нём слово.</p></div>
  </div>
  <ul class="goals nos">
    <li>находить длину строки через len()</li>
    <li>брать символ по номеру</li>
    <li>вырезать часть строки срезом</li>
    <li>искать слово через find()</li>
    <li>приводить буквы к одному регистру с помощью lower()</li>
  </ul>

  <div class="grid">
    <div class="card" id="ch3-len" data-old="ch3-part-1" data-s>
      <h3><span class="n">1</span>Длина строки: len()</h3>
      <p>Строка — это цепочка символов. Символ — это любая буква, цифра, знак препинания и даже <b>пробел</b>.</p>
      <p>Функция <code>len()</code> считает, сколько символов в строке, и возвращает число.</p>
      <div class="cb"><pre>
review = 'Привет, мир!'
length = len(review)
print(length)
</pre><div class="out">12</div></div>
      <p>Посчитай сам: 6 букв «Привет» + запятая + пробел + 3 буквы «мир» + «!» = 12.</p>
      <div class="note tip"><b class="t">Где пригодится</b>Сравни длину отзыва с требованием задания. В <code>len('суп')</code> три символа, в <code>len('суп ')</code> четыре. Кавычки обозначают границы текста, поэтому их в длине нет.</div>
    </div>

    <div class="card" id="ch3-index" data-old="ch3-part-2" data-s>
      <h3><span class="n">2</span>Номера символов</h3>
      <p>У каждого символа в строке есть номер — <b>индекс</b>. Python считает <b>с нуля</b>:</p>
      <div class="idx" aria-label="Индексы строки Python">
        <div><b>P</b><span>0</span></div><div><b>y</b><span>1</span></div><div><b>t</b><span>2</span></div><div><b>h</b><span>3</span></div><div><b>o</b><span>4</span></div><div><b>n</b><span>5</span></div>
      </div>
      <p>Чтобы достать один символ, напиши его номер в квадратных скобках:</p>
      <div class="cb"><pre>
word = 'Python'
print(word[0])
print(word[3])
</pre><div class="out">P
h</div></div>
      <div class="note warn"><b class="t">Почему последний индекс меньше длины?</b>В слове из 6 букв последний номер — <b>5</b>, а не 6. <code>word[6]</code> даст ошибку <code>IndexError</code>.</div>
      <div class="note tip"><b class="t">Как взять последнюю букву?</b>Номера можно считать с конца: <code>word[-1]</code> — последний символ, <code>word[-2]</code> — предпоследний.</div>
      <p><b>Нужны длина или номер?</b> Если в слове шесть букв, его длина равна 6, а последняя буква имеет индекс 5. У пустой строки длина 0. В ней нет даже первого символа. Попытка взять его вызывает <a href="#fix-index">IndexError</a>.</p>
    </div>

    <div class="card" id="ch3-slice" data-old="ch3-part-3" data-s>
      <h3><span class="n">3</span>Часть строки: срез</h3>
      <p>Чтобы вырезать кусок, укажи в скобках два номера через двоеточие: <b>откуда</b> и <b>докуда</b>.</p>
      <div class="cb"><pre>
word = 'Python'
print(word[0:3])
print(word[2:6])
</pre><div class="out">Pyt
thon</div></div>
      <div class="note warn"><b class="t">Главное правило среза</b>Первый номер <b>входит</b>, второй — <b>нет</b>. <code>word[0:3]</code> — это символы 0, 1 и 2. Удобно: длина куска = второй номер − первый (3 − 0 = 3).</div>
      <div class="note tip"><b class="t">Можно ли пропустить границу среза?</b>Пустое место слева означает «с начала», справа — «до конца». Если <code>word = "кошка"</code>, то <code>word[:2]</code> даст <code>"ко"</code>, а <code>word[2:]</code> даст <code>"шка"</code>.</div>
      <p><b>Если известна длина фрагмента.</b> Допустим, в отзыве <code>'Был суп'</code> нужно взять три буквы начиная с индекса 4. Прибавь 3 к началу. Срез <code>[4:7]</code> берёт позиции 4, 5 и 6. Если начало неизвестно, его можно <a href="#ch3-find">найти методом find()</a>.</p>
    </div>

    <div class="card" id="ch3-find" data-old="ch3-part-4" data-s>
      <h3><span class="n">4</span>Поиск: find()</h3>
      <p><code>find()</code> возвращает индекс <b>первого совпадения</b>, даже внутри слова. У <code>'котик и кот'.find('кот')</code> ответ 0. Если совпадения нет, ответ <b>−1</b>.</p>
      <p>Сначала выведи индекс и проверь его. При −1 остановись и уточни запрос. Индекс −1 сам по себе означает последний символ непустой строки. В следующем модуле научимся проверять результат в программе.</p>
      <p>Для <code>text = 'кот'</code> индекс <code>text[8]</code> вызовет <code>IndexError</code>, а срез <code>text[1:8]</code> спокойно вернёт <code>'от'</code>.</p>
      <div class="cb"><pre>
review = 'Понравилась окрошка от шефа'
print(review.find('окрошка'))
print(review.find('пицца'))
</pre><div class="out">12
-1</div></div>
      <p>Обрати внимание на запись: <code>find</code> пишется <b>через точку</b> после строки. Такие функции «прикреплены» к строке, их называют <b>методами</b>.</p>
      <div class="note tip"><b class="t">Как узнать, есть ли слово в отзыве?</b>Если нужен просто ответ «есть или нет», проверь: <code>review.find('окрошка') != -1</code>. В <a href="#ch8-in">уроке про перебор</a> есть более короткая запись <code>'окрошка' in review</code>.</div>
      <p>У <code>len(text)</code> сам текст находится в скобках. У <code>text.find('чай')</code> текст стоит слева от точки, а в скобках записано, что в нём искать. Если ответ <code>0</code>, слово нашлось в самом начале. Если <code>-1</code>, брать срез с этого номера нельзя — получится часть с конца строки.</p>
    </div>

    <div class="card" id="ch3-lower" data-old="ch3-part-5" data-s>
      <h3><span class="n">5</span>Большие и маленькие буквы: lower()</h3>
      <p>Для Python <code>'У'</code> и <code>'у'</code> — разные символы. Поэтому <code>'Уютно'.find('уют')</code> вернёт -1: слово с маленькой буквы не найдено.</p>
      <p><code>lower()</code> делает все буквы маленькими, <code>upper()</code> — большими:</p>
      <div class="cb"><pre>
text = 'Уютно!'
text = text.lower()
print(text)
print(text.find('уют'))
</pre><div class="out">уютно!
0</div></div>
      <div class="note warn"><b class="t">Почему буквы остались большими?</b>Метод <code>lower()</code> создаёт новую строку. Если написать только <code>text.lower()</code>, в переменной останется исходный текст. Чтобы сохранить результат, напиши <code>text = text.lower()</code>. <a href="#ch3-trace">Посмотри это в разборе по шагам</a>.</div>
      <div class="note tip"><b class="t">Если слово есть, а ответ −1</b>Проверь обе части поиска. В строке <code>'СУП'.lower()</code> буквы станут маленькими. Искать в ней нужно <code>'суп'</code>. Если результат <code>lower()</code> нигде не сохранили, в исходной переменной останется прежний текст.</div>
      <details id="ch3-strip"><summary>strip() · как убрать пробелы по краям</summary>
        <p>Если ответ <code>' да '</code> выглядит правильным, сравнение с <code>'да'</code> всё равно даст ложь. По краям стоят ещё два символа. Метод <code>strip()</code> возвращает строку без пробелов по краям. Между словами пробел остаётся.</p>
        <div class="cb"><pre>answer = '  мой ответ  '
answer = answer.strip()
print(answer)</pre><div class="out">мой ответ</div></div></details>
    </div>

    <div class="card" id="ch3-methods" data-old="ch3-part-6" data-s>
      <h3><span class="n">6</span>Как соединять и повторять строки</h3>
      <p>Чтобы собрать ответ из двух частей, запиши между ними <code>+</code>. Знак <code>*</code> между строкой и целым числом повторяет строку. Как Python выбирает действие?</p>
      <p>Код выполняет <b>интерпретатор</b> — программа, которая читает твой код на Python, проверяет его запись и выполняет инструкции программы. Если в коде забыта закрывающая скобка, выполнение может даже не начаться.</p>
      <p>Интерпретатор смотрит на <b>типы данных</b>. Видит <code>+</code> между числами — складывает. Видит <code>+</code> между строками — склеивает:</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Код</th><th>Результат</th></tr>
        <tr><td><code>4 + 5</code></td><td>9</td></tr>
        <tr><td><code>'4' + '5'</code></td><td>'45'</td></tr>
        <tr><td><code>'Ура! ' * 3</code></td><td>'Ура! Ура! Ура! '</td></tr>
        <tr><td><code>len(12345)</code></td><td class="bad">ошибка: у числа нет длины</td></tr>
      </table></div>
      <p>В задании про отзывы «Подсолнухов» сначала определи, из каких частей состоит ответ. Если нужно склеить слова, пробел между ними тоже часть строки. Например, <code>'Очень' + ' ' + 'вкусно'</code> даст <code>'Очень вкусно'</code>. Без средней части слова слипнутся.</p>
      <div class="note tip"><b class="t">Число и текст</b>Нужна длина числа (сколько в нём цифр)? Сначала сделай его строкой: <code>len(str(12345))</code> → 5.</div>
    </div>

    <div class="wide" id="ch3-trace" data-old="ch3-stepper" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Ищем слово «уют» в отзыве</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["review = 'Уютно и вкусно!'","print(len(review))","pos = review.find('уют')","print(pos)","review.lower()","pos = review.find('уют')","print(pos)","review = review.lower()","pos = review.find('уют')","print(pos)"],
        "start":"Отзыв начинается со слова «Уютно» с большой буквы. Найдёт ли программа «уют»?",
        "steps":[
          {"line":1,"set":{"review":"'Уютно и вкусно!'"},"note":"Сохраняем отзыв в переменную."},
          {"line":2,"out":"15","note":"<code>len</code> считает все символы, включая пробелы и «!»: 15."},
          {"line":3,"set":{"pos":"-1"},"note":"Ищем <code>'уют'</code> с маленькой буквы, а в отзыве <code>'Уют'</code> с большой. Не нашли — получаем -1."},
          {"line":4,"out":"-1","note":"Печатаем -1."},
          {"line":5,"note":"<code>lower()</code> создал строку <code>'уютно и вкусно!'</code>, но мы её никуда не сохранили. Смотри: <code>review</code> не изменился!"},
          {"line":6,"set":{"pos":"-1"},"note":"Поэтому поиск снова не находит слово: -1."},
          {"line":7,"out":"-1","note":"Опять -1. Вот частая ошибка: забыть <code>review =</code>."},
          {"line":8,"set":{"review":"'уютно и вкусно!'"},"note":"Теперь сохраняем результат <code>lower()</code> обратно в <code>review</code>. Все буквы маленькие."},
          {"line":9,"set":{"pos":"0"},"note":"«уют» найден в самом начале строки — номер 0."},
          {"line":10,"out":"0","note":"Печатаем 0. Ноль — это не «не нашли», а «нашли на нулевом месте»! «Не нашли» — это только -1."}
        ]}</script>
      </div>
    </div>

    <div class="wide" id="ch3-extract" data-old="ch3-part-8" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Вырезаем кусок отзыва</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["text = 'Ходили на бокс. Отличный пляж'","sport = text[0:14]","start = text.find('пляж')","beach = text[start:start + 4]","print(sport)","print(beach)"],
        "start":"Задача: достать из отзыва фразу про бокс и слово «пляж».",
        "steps":[
          {"line":1,"set":{"text":"'Ходили на бокс. Отличный пляж'"},"note":"В строке 29 символов, номера от 0 до 28."},
          {"line":2,"set":{"sport":"'Ходили на бокс'"},"note":"Срез с 0 по 14, причём 14-й символ (точка) <b>не входит</b>. Получаем 14 символов."},
          {"line":3,"set":{"start":"25"},"note":"Ищем, где начинается «пляж»: на месте 25."},
          {"line":4,"set":{"beach":"'пляж'"},"note":"Срез <code>text[25:29]</code>: 4 символа, ровно длина слова «пляж»."},
          {"line":5,"out":"Ходили на бокс","note":"Печатаем первый кусок."},
          {"line":6,"out":"пляж","note":"Печатаем второй. Здесь слово точно есть. Для другого отзыва сначала проверь, что индекс не равен −1."}
        ]}</script>
      </div>
    </div>

    <div class="card wide" id="ch3-errors" data-old="ch3-err-item" data-s>
      <h3>Частые ошибки</h3>
      <div class="errs" data-fixes="index length attribute find"></div>
    </div>

    <div class="card wide" id="ch3-practice" data-old="ch3-attempt" data-s>
      <h3>Практика. Разбор отзыва</h3>
      <p><b>Тренировка по желанию.</b> Укажи номера символов и сравни свой ответ с разбором. Эти упражнения можно разобрать прямо в пособии.</p>
      <div class="attempt">
        <h4>1. Заполни пропуск</h4><p>Приведи буквы к нижнему регистру. Почему ответ 0, хотя ещё один «чай» начинается с позиции 6?</p><div class="cb"><pre>
text = 'Чай и чай'
text = text.___()
print(text.find('чай'))
</pre></div>
        <details><summary>Сверить решение шага 1</summary><div class="cb"><pre>
text = 'Чай и чай'
text = text.lower()
print(text.find('чай'))
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>2. Измени пример</h4><p>Замени слово поиска на «сок». Убедись, что ответ −1. Верни «чай» и выведи первые три символа отдельным срезом.</p>
        <details><summary>Сверить решение шага 2</summary><div class="cb"><pre>
text = 'Чай и чай'.lower()
print(text.find('сок'))
print(text.find('чай'))
print(text[:3])
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>3. Напиши самостоятельно</h4><p>Запроси отзыв и найди первое «суп» при любом регистре. Для «Был СУП» жди 4, для «Хлеб» жди −1. Объясни, почему во втором случае нельзя брать найденное число как начало слова.</p>
        <details><summary>Сверить решение шага 3</summary><div class="cb"><pre>
review = input('Отзыв: ')
review = review.lower()
print(review.find('суп'))
</pre></div></details>
      </div>
    </div>

    <div class="wide" data-quizset id="ch3-quiz" data-old="ch3-data-quizset" data-s>
      <div class="card" style="margin-bottom:12px"><h3>Самопроверка в пособии</h3><div class="score"><span></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
        <div class="quiz" data-answer="c"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print(len('Кот и пёс'))
</pre></div><div class="opts"><button data-k="a">7</button><button data-k="b">3</button><button data-k="c">9</button></div><div class="why"><b></b>Пробелы тоже символы: 3 + 1 + 1 + 1 + 3 = 9.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
word = 'Python'
print(word[1])
</pre></div><div class="opts"><button data-k="a">P</button><button data-k="b">y</button><button data-k="c">t</button></div><div class="why"><b></b>Счёт с нуля: P — 0, y — 1.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
word = 'Python'
print(word[0:3])
</pre></div><div class="opts"><button data-k="a">Pyt</button><button data-k="b">Pyth</button><button data-k="c">yth</button></div><div class="why"><b></b>Берутся номера 0, 1, 2. Номер 3 в срез не входит.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print('Привет'.find('в'))
</pre></div><div class="opts"><button data-k="a">4</button><button data-k="b">3</button><button data-k="c">-1</button></div><div class="why"><b></b>П — 0, р — 1, и — 2, в — 3.</div></div>
        <div class="quiz" data-answer="c"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print('Мир'.find('мир'))
</pre></div><div class="opts"><button data-k="a">0</button><button data-k="b">1</button><button data-k="c">-1</button></div><div class="why"><b></b><code>'М'</code> и <code>'м'</code> — разные символы, поэтому не найдено.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
s = 'ABC'
s.lower()
print(s)
</pre></div><div class="opts"><button data-k="a">ABC</button><button data-k="b">abc</button><button data-k="c">ошибка</button></div><div class="why"><b></b>Результат <code>lower()</code> не сохранили, поэтому в <code>s</code> осталась старая строка. Нужно <code>s = s.lower()</code>.</div></div>
      </div>
    </div>

    <div class="card sum wide" id="ch3-summary" data-old="ch3-sum" data-s>
      <h3>Коротко о главе</h3>
      <ul>
        <li><code>len(s)</code> — сколько символов в строке, пробелы тоже считаются.</li>
        <li>Символы нумеруются с нуля: <code>s[0]</code> — первый, <code>s[-1]</code> — последний.</li>
        <li>Срез <code>s[a:b]</code> — с номера a до b, сам b не входит.</li>
        <li><code>s.find('слово')</code> — индекс первого совпадения или -1, если его нет.</li>
        <li><code>s = s.lower()</code> — все буквы маленькие. Не забывай сохранить результат.</li>
        <li>Интерпретатор выполняет инструкции программы. Результат операции зависит от типов данных.</li>
      </ul>
    </div>
  </div>
  <div class="end nos"><p>Разобрался со всем в этой главе?</p><button class="btn donebtn" data-ch="3" type="button"></button></div>
</section>
`);
