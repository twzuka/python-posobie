document.write(String.raw`
<section class="sec" id="ch12" data-c="12">
  <div class="sec-head" id="ch12-part-0">
    <div class="sec-num">12</div>
    <div><span class="code">Глава 12</span><h2>Модули random и time</h2><p>Где лежат готовые инструменты Python, как их подключить и как работать со случайными числами и временем.</p></div>
  </div>
  <ul class="goals nos">
    <li>знать, что такое стандартная библиотека и модуль</li>
    <li>подключать модуль тремя способами</li>
    <li>получать случайные числа</li>
    <li>засекать время и делать паузы</li>
  </ul>

  <div class="grid">
    <div class="card" id="ch12-library" data-old="ch12-part-1" data-s>
      <h3><span class="n">1</span>Стандартная библиотека и модули</h3>
      <p><b>Модуль</b> объединяет готовые команды по теме. В <code>random</code> есть функции для случайного выбора, в <code>time</code> — для работы со временем. Оба модуля входят в стандартную библиотеку Python.</p>
      <ul>
        <li>Самые нужные команды (<code>print</code>, <code>input</code>, <code>len</code>, <code>round</code>) — <b>встроенные</b>, они работают сразу.</li>
        <li>Тематические наборы команд собраны в <b>модулях</b>. Сначала подключи нужный модуль. Тогда Python поймёт, где искать команду.</li>
      </ul>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Модуль</th><th>Для чего</th></tr>
        <tr><td><code>random</code></td><td>случайные числа</td></tr>
        <tr><td><code>time</code></td><td>время, паузы, секундомер</td></tr>
        <tr><td><code>turtle</code></td><td>рисование черепашкой</td></tr>
      </table></div>
      <div class="analogy"><span class="ico">🧰</span><div>Как ящик с инструментами: молоток всегда под рукой, а дрель лежит в отдельном чемоданчике — достаёшь, когда понадобится.</div></div>
    </div>

    <div class="card" id="ch12-import" data-old="ch12-part-2" data-s>
      <h3><span class="n">2</span>Как подключить модуль</h3>
      <p>Посмотри на первую строку кода в задании. От неё зависит, как записать вызов функции. В таблице три варианта одной команды.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Подключение</th><th>Вызов</th><th>Что значит</th></tr>
        <tr><td><code>import random</code></td><td><code>random.randint(1, 6)</code></td><td>весь модуль. Перед функцией пишем имя модуля и точку</td></tr>
        <tr><td><code>from random import randint</code></td><td><code>randint(1, 6)</code></td><td>одна функция. Вызываем по имени</td></tr>
        <tr><td><code>from random import *</code></td><td><code>randint(1, 6)</code></td><td>все открытые имена модуля сразу</td></tr>
      </table></div>
      <div class="note tip"><b class="t">Если Python не узнаёт имя</b>После <code>import random</code> знакомо имя <code>random</code>. После <code>from random import randint</code> знакомо имя <code>randint</code>. Выбери одну строку таблицы и проверь, совпадают ли у тебя обе её части.</div>
    </div>

    <div class="card" id="ch12-random" data-old="ch12-part-3" data-s>
      <h3><span class="n">3</span>Случайные числа: random</h3>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Функция</th><th>Что возвращает</th></tr>
        <tr><td><code>randint(a, b)</code></td><td>случайное целое число от a до b <b>включительно</b></td></tr>
        <tr><td><code>random()</code></td><td>случайную дробь от 0 до 1 (1 не входит)</td></tr>
      </table></div>
      <div class="cb"><pre>
from random import randint

dice = randint(1, 6)
print('На кубике выпало:', dice)
</pre><div class="out">На кубике выпало: 4</div></div>
      <p>Здесь 4 — один возможный результат. В следующий раз может выпасть любое целое число от 1 до 6. Две четвёрки подряд тоже возможны. Если число нужно и показать, и проверить, используй одну переменную <code>dice</code>. Каждый новый вызов <code>randint</code> делает новый выбор.</p>
      <div class="note warn"><b class="t">Входит ли правая граница?</b>В <code>randint(1, 6)</code> число 6 <b>может</b> выпасть. А в <code>range(1, 6)</code> последнее число не входит. Это разные функции с разными правилами.</div>
      <p><b>Если нужна дробь.</b> После <code>import random</code> вызов <code>random.random()</code> даст число от 0 включительно до 1 не включительно. Перед точкой стоит имя модуля, после неё — имя функции. Номер дорожки удобнее получать через <code>randint</code>, потому что он целый.</p>
    </div>

    <div class="card" id="ch12-teams" data-old="ch12-part-4" data-s>
      <h3><span class="n">4</span>Жеребьёвка и распределение участников</h3>
      <p>Если в первом заплыве 6 пловцов, а во втором 4, номера участников берутся из разных диапазонов. Номер 5 годится только для первого. Одинаковые номера в разных группах допустимы.</p>
      <p><b>Жеребьёвка</b> — случайная пара разных команд. Если второй номер совпал с первым, разыграем только его ещё раз. С одной командой такой цикл никогда бы не закончился.</p>
      <div class="cb"><pre>
from random import randint

total = int(input('Сколько команд? '))
if total < 2:
    print('Нужны хотя бы две команды')
else:
    team1 = randint(1, total)
    team2 = randint(1, total)
    while team2 == team1:
        team2 = randint(1, total)
    print('Играют команды', team1, 'и', team2)
</pre></div>
      <p><b>Распределение по командам</b> — каждому игроку случайная команда 1 или 2:</p>
      <div class="cb"><pre>
from random import randint

name = input('Имя игрока (off — стоп): ')
while name != 'off':
    print(name, '→ команда', randint(1, 2))
    name = input('Имя игрока (off — стоп): ')
</pre></div>
      <div class="note tip"><b class="t">Как проверить забеги</b>Если нужно ещё и посчитать участников, запомни выпавший номер. Используй его и для вывода, и для выбора счётчика. Два вызова <code>randint</code> могут дать разные результаты. В конце сложи оба счётчика и сравни с числом участников.</div>
    </div>

    <div class="card" id="ch12-time" data-old="ch12-part-5" data-s>
      <h3><span class="n">5</span>Время: time</h3>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Функция</th><th>Что делает</th></tr>
        <tr><td><code>time()</code></td><td>сколько секунд прошло с 1 января 1970 года — огромное дробное число</td></tr>
        <tr><td><code>sleep(сек)</code></td><td>ставит программу на паузу на указанное число секунд</td></tr>
        <tr><td><code>round(x, n)</code></td><td>округляет до n знаков после точки. Это встроенная функция. Она не дописывает нули для вывода</td></tr>
      </table></div>
      <p>Вычти время старта из времени финиша. Разница <code>end - start</code> покажет, сколько прошло секунд.</p>
      <div class="cb"><pre>
from time import time, sleep

start = time()
sleep(2)
end = time()
print('Прошло:', round(end - start, 2), 'с')
</pre><div class="out">Прошло: 2.0 с</div></div>
      <div class="note tip"><b class="t">Как подключить две функции сразу?</b>Подключить сразу несколько функций можно через запятую: <code>from time import time, sleep</code>.</div>
      <p>Если до действия часы показали <code>100.25</code>, а после <code>102.38</code>, разница составит около 2,13 секунды. В <code>round(end - start, 2)</code> число 2 задаёт количество знаков после точки. <code>sleep(2)</code> делает паузу. Фактическое время может быть немного больше двух секунд.</p>
    </div>

    <div class="card" id="ch12-stopwatch" data-old="ch12-part-6" data-s>
      <h3><span class="n">6</span>Секундомер и обратный отсчёт</h3>
      <p><b>Секундомер заплыва.</b> Тренер вводит <code>1</code> для старта и <code>0</code> для остановки. Функция <code>input</code> возвращает текст, поэтому сравнивай команду со строкой. Пока команда неверная, запрос повторяется.</p>
      <div class="cb"><pre>
from time import time

command = input('1 — старт: ')
while command != '1':
    command = input('Ошибка! Введи 1: ')
start = time()
command = input('0 — стоп: ')
while command != '0':
    command = input('Ошибка! Введи 0: ')
end = time()
print('Время:', round(end - start, 2), 'с')
</pre></div>
      <p><b>Обратный отсчёт</b> с паузой в секунду:</p>
      <div class="cb"><pre>
from time import sleep

for i in range(3):
    print(3 - i)
    sleep(1)
print('Старт!')
</pre><div class="out">3
2
1
Старт!</div></div>
      <div class="note tip"><b class="t">Шахматные часы</b>Часы дают секунды, а на все ходы выделены минуты. Для 90 секунд прошло 1,5 минуты. Из 30 минут останется 28,5. Округляй только при выводе, иначе с каждым ходом будет теряться часть времени. Уточни в условии, какое слово завершает игру.</div>
    </div>

    <div class="wide" id="ch12-trace" data-old="ch12-stepper" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Дополнительный разбор. Игра «Угадай число»</h3><span class="st-badge">Готовый разбор</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["from random import randint","","secret = randint(1, 10)","guess = int(input('Угадай число от 1 до 10: '))","while guess != secret:","    if guess < secret:","        print('Больше!')","    else:","        print('Меньше!')","    guess = int(input('Ещё раз: '))","print('Угадал!')"],
        "start":"Компьютер загадывает случайное число. Допустим, выпало 7. Игрок пробует 5, потом 8, потом 7.",
        "steps":[
          {"line":1,"note":"Подключаем функцию <code>randint</code> из модуля <code>random</code>."},
          {"line":3,"set":{"secret":"7"},"note":"<code>randint(1, 10)</code> вернула случайное число — в этот раз 7. При новом запуске может выпасть и 7, и другое число."},
          {"line":4,"set":{"guess":"5"},"out":"⌨ Угадай число от 1 до 10: 5","note":"Первая попытка — 5."},
          {"line":5,"note":"5 != 7? Да — в цикл."},
          {"line":6,"note":"5 &lt; 7? Да."},
          {"line":7,"out":"Больше!","note":"Подсказка: загаданное число больше."},
          {"line":10,"set":{"guess":"8"},"out":"⌨ Ещё раз: 8","note":"Новая попытка — 8."},
          {"line":5,"note":"8 != 7? Да — ещё шаг."},
          {"line":6,"note":"8 &lt; 7? Нет — идём в <code>else</code>."},
          {"line":9,"out":"Меньше!","note":"Подсказка: загаданное меньше."},
          {"line":10,"set":{"guess":"7"},"out":"⌨ Ещё раз: 7","note":"Третья попытка — 7."},
          {"line":5,"note":"7 != 7? Нет — выходим из цикла."},
          {"line":11,"out":"Угадал!","note":"Победа!"}
        ]}</script>
      </div>
    </div>

    <div class="wide" id="ch12-timer" data-old="ch12-part-8" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Секундомер с time()</h3><span class="st-badge">Готовый разбор</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["from time import time","","command = input('1 — старт: ')","while command != '1':","    command = input('Ошибка! Введи 1: ')","start = time()","command = input('0 — стоп: ')","while command != '0':","    command = input('Ошибка! Введи 0: ')","end = time()","print('Время:', round(end - start, 2), 'с')"],
        "start":"Пловец стартует, а через 12,5 секунды тренер останавливает секундомер. Числа из time() огромные — для примера возьмём короткие.",
        "steps":[
          {"line":1,"note":"Подключаем функцию <code>time</code> из модуля <code>time</code>."},
          {"line":3,"set":{"command":"'2'"},"out":"⌨ 1 — старт: 2","note":"Тренер случайно ввёл 2."},
          {"line":4,"note":"'2' != '1'? Да — просим ещё раз."},
          {"line":5,"set":{"command":"'1'"},"out":"⌨ Ошибка! Введи 1: 1","note":"Теперь правильно."},
          {"line":4,"note":"'1' != '1'? Нет — выходим из цикла."},
          {"line":6,"set":{"start":"1000.25"},"note":"Засекаем момент старта. На самом деле <code>time()</code> вернёт что-то вроде 1761650000.25, но важна только разница."},
          {"line":7,"set":{"command":"'0'"},"out":"⌨ 0 — стоп: 0","note":"Тренер ввёл 0 после финиша. Пока программа ждала команду, время шло."},
          {"line":8,"note":"Введена строка '0'. Условие цикла ложно, повторный запрос пропускаем."},
          {"line":10,"set":{"end":"1012.75"},"note":"Засекаем момент остановки — на 12,5 секунды позже."},
          {"line":11,"out":"Время: 12.5 с","note":"1012.75 − 1000.25 = 12.5 секунды. <code>round</code> округляет до сотых. Лишний ноль при печати не добавляется, поэтому видим 12.5."}
        ]}</script>
      </div>
    </div>

    <div class="card wide" id="ch12-errors" data-old="ch12-err-item" data-s>
      <h3>Частые ошибки</h3>
      <div class="errs" data-fixes="randint random spelling module shadow"></div>
    </div>

    <div class="card wide" id="ch12-practice" data-old="ch12-attempt" data-s>
      <h3>По желанию. Игра на скорость</h3>
      <p>Это тренировка в пособии. Предскажи диапазон возможных чисел и сверь ход решения. Для задач Go Ahead бери числа и команды из условия на платформе.</p>
      <div class="attempt">
        <h4>1. Заполни пропуск</h4><p>Сделай обычный кубик от 1 до 6. Предскажи диапазон, затем брось несколько раз. Почему два одинаковых числа подряд допустимы?</p><div class="cb"><pre>
from random import randint
number = randint(1, ___)
print(number)
</pre></div>
        <details><summary>Сверить решение шага 1</summary><div class="cb"><pre>
from random import randint
number = randint(1, 6)
print(number)
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>2. Измени пример</h4><p>Пусть кубик выдаёт от 1 до 3. Спроси догадку и сравни с броском. Временно поставь number = 2, проверь ввод 2 и 1. Потом верни случайный выбор.</p>
        <details><summary>Сверить решение шага 2</summary><div class="cb"><pre>
from random import randint
number = randint(1, 3)
guess = int(input('Твой вариант: '))
if guess == number:
    print('Угадал')
else:
    print('Выпало', number)
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>3. Напиши самостоятельно</h4><p>Покажи случайную цифру от 1 до 9. Игрок должен повторить её за 5 секунд или быстрее. Для цифры 4 проверь правильный ввод за 5 и 6 секунд и ошибочный за 1 секунду. Выигрыш только в первом случае. Для точной проверки временно задай elapsed вручную.</p>
        <details><summary>Сверить решение шага 3</summary><div class="cb"><pre>
from random import randint
from time import time

number = randint(1, 9)
print(number)
start = time()
answer = int(input('Повтори: '))
end = time()
elapsed = end - start
if answer == number and elapsed &lt;= 5:
    print('Успел!')
else:
    print('Попробуй ещё')
print(round(elapsed, 2))
</pre></div></details>
      </div>
    </div>

    <div class="wide" data-quizset id="ch12-quiz" data-old="ch12-data-quizset" data-s>
      <div class="card" style="margin-bottom:12px"><h3>Проверь себя</h3><div class="score"><span></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
        <div class="quiz" data-answer="c"><p class="q">Какие числа может вернуть <code>randint(1, 3)</code>?</p><div class="opts"><button data-k="a">1, 2</button><button data-k="b">0, 1, 2</button><button data-k="c">1, 2, 3</button></div><div class="why"><b></b>У <code>randint</code> обе границы входят.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Подключили <code>import random</code>. Как правильно вызвать randint?</p><div class="opts"><button data-k="a">randint(1, 6)</button><button data-k="b">random.randint(1, 6)</button><button data-k="c">random(randint(1, 6))</button></div><div class="why"><b></b>При подключении всего модуля перед функцией пишут имя модуля и точку.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
print(round(3.14159, 2))
</pre></div><div class="opts"><button data-k="a">3.14</button><button data-k="b">3.1</button><button data-k="c">3</button></div><div class="why"><b></b>Второй аргумент — число знаков после точки: два.</div></div>
        <div class="quiz" data-answer="c"><p class="q">Что делает <code>sleep(3)</code>?</p><div class="opts"><button data-k="a">возвращает 3</button><button data-k="b">выключает компьютер через 3 секунды</button><button data-k="c">ставит программу на паузу на 3 секунды</button></div><div class="why"><b></b>Программа «засыпает» на указанное число секунд, потом продолжает работу.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Как узнать, сколько секунд прошло между двумя моментами?</p><div class="opts"><button data-k="a">напечатать time()</button><button data-k="b">вычесть: end − start</button><button data-k="c">sleep(end)</button></div><div class="why"><b></b>Запомни время старта, затем вычти его из времени финиша.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Свой файл назвали <code>random.py</code>. Что будет?</p><div class="opts"><button data-k="a">import random подключит твой файл вместо настоящего модуля</button><button data-k="b">ничего страшного</button><button data-k="c">Python переименует файл сам</button></div><div class="why"><b></b>При обычном запуске файла Python может найти соседний random.py раньше стандартного random. Не называй файлы как модули стандартной библиотеки.</div></div>
      </div>
    </div>

    <div class="card sum wide" id="ch12-summary" data-old="ch12-sum" data-s>
      <h3>Коротко о главе</h3>
      <ul>
        <li>Встроенные функции доступны сразу. Для работы с модулями стандартной библиотеки, такими как random и time, нужен import.</li>
        <li><code>import random</code> → <code>random.randint(1, 6)</code>; <code>from random import randint</code> → <code>randint(1, 6)</code>.</li>
        <li><code>randint(a, b)</code> — случайное целое, обе границы включительно; <code>random()</code> — число от 0 включительно до 1 исключительно.</li>
        <li><code>time()</code> — текущее время в секундах; разница двух значений — сколько прошло. <code>sleep(сек)</code> — пауза.</li>
        <li><code>round(x, n)</code> округляет число. Например, <code>print(round(12.5, 2))</code> покажет 12.5.</li>
      </ul>
    </div>
  </div>
  <div class="end nos"><p>Разобрался со всем в этой главе?</p><button class="btn donebtn" data-ch="12" type="button"></button></div>
</section>
`);
