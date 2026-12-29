document.write(String.raw`
<section class="sec" id="ch10" data-c="10">
  <div class="sec-head" id="ch10-part-0">
    <div class="sec-num">10</div>
    <div><span class="code">Глава 10</span><h2>Функции</h2><p>Как «упаковать» кусок программы под своим именем, передать ему данные и получить обратно результат.</p></div>
  </div>
  <ul class="goals nos">
    <li>объявлять функцию через def</li>
    <li>различать параметры и аргументы</li>
    <li>возвращать результат через return</li>
    <li>понимать, где «живут» переменные</li>
    <li>выбирать между print и return</li>
  </ul>

  <div class="grid">
    <div class="card" id="ch10-functions" data-old="ch10-part-1" data-s>
      <h3><span class="n">1</span>Зачем нужны свои функции</h3>
      <p><b>Функция</b> объединяет несколько команд под одним именем. Встроенные функции <code>print()</code>, <code>input()</code> и <code>len()</code> уже есть в Python. С помощью <code>def</code> можно создать собственную функцию.</p>
      <p>Например, на каждом бейдже одинаковые заголовок и линии для имени и класса. Если скопировать их сто раз, при смене заголовка придётся исправить сто мест.</p>
      <p>Вынесем печать в <code>print_card()</code>. Заголовок хранится в одном месте, а напечатать его можно сколько угодно раз.</p>
      <div class="cb"><pre>
def print_card():
    print('=== ЦЕНТР «УСПЕХ» ===')
    print('Участник: ____________')
    print('Класс: ____________')

for i in range(2):
    print_card()
</pre><div class="out">=== ЦЕНТР «УСПЕХ» ===
Участник: ____________
Класс: ____________
=== ЦЕНТР «УСПЕХ» ===
Участник: ____________
Класс: ____________</div></div>
      <div class="analogy"><span class="ico">📖</span><div>Функция — как рецепт в кулинарной книге. Написал его один раз, а потом просто говоришь «приготовь блины» — и не пересказываешь рецепт заново.</div></div>
    </div>

    <div class="card" id="ch10-def" data-old="ch10-part-2" data-s>
      <h3><span class="n">2</span>Как объявить функцию</h3>
      <p>Создание функции называется <b>объявлением</b>. Для этого нужно:</p>
      <ol>
        <li>написать слово <code>def</code> (от англ. define — «определить»);</li>
        <li>придумать имя, поставить скобки и двоеточие;</li>
        <li>с отступом (обычно четыре пробела) написать <b>тело функции</b> — команды, которые она выполняет.</li>
      </ol>
      <div class="cb"><pre>
def say_hello():
    print('Привет!')
    print('Рад тебя видеть')

say_hello()
</pre><div class="out">Привет!
Рад тебя видеть</div></div>
      <div class="note warn"><b class="t">Почему после def ничего не появилось?</b>Когда Python встречает <code>def</code>, он запоминает функцию под её именем. Чтобы выполнить команды внутри, вызови функцию на отдельной строке без отступа — <code>say_hello()</code>. Если написать только <code>say_hello</code>, вызова не будет.</div>
      <div class="note tip"><b class="t">Где объявить функцию?</b>Объявляй функции в начале программы. Python читает код сверху вниз и должен узнать о функции до того, как её вызовут.</div>
      <p><b>Почему экран пустой?</b> Если оставить только строки с <code>def</code> и отступами, Python запомнит функцию, но пока не напечатает приветствие. Последняя строка <code>say_hello()</code> без отступа — вызов. Пустые скобки означают, что передавать данные не нужно.</p>
    </div>

    <div class="card" id="ch10-parameters" data-old="ch10-part-3" data-s>
      <h3><span class="n">3</span>Параметры и аргументы</h3><p>Вспомни бейдж. Название центра одинаково для всех, а имя участника меняется. Оставь постоянную надпись внутри функции. Для имени отведи место в скобках после названия функции. При каждом вызове передавай туда нужное имя.</p>
      <p>Чаще всего функции нужны данные: кого поприветствовать, что посчитать. Для этого в скобках пишут <b>параметры</b> — переменные, которые получат значения при вызове.</p>
      <div class="cb"><pre>
def hello(name):
    print('Привет, ' + name + '!')

hello('Аня')
hello('Максим')
</pre><div class="out">Привет, Аня!
Привет, Максим!</div></div>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Слово</th><th>Где</th><th>Что это</th></tr>
        <tr><td><b>Параметр</b></td><td><code>def hello(name):</code></td><td>«пустая ячейка» с именем</td></tr>
        <tr><td><b>Аргумент</b></td><td><code>hello('Аня')</code></td><td>конкретное значение, которое кладут в ячейку</td></tr>
      </table></div>
      <p>Параметров может быть несколько — через запятую. Аргументы передаются <b>в том же порядке</b>:</p>
      <div class="cb"><pre>
def print_card(name, grade):
    print('Участник:', name, '| Класс:', grade)

print_card('Аня', '7Б')
</pre><div class="out">Участник: Аня | Класс: 7Б</div></div>
      <p><b>Параметр или аргумент?</b> В строке <code>def hello(name):</code> слово <code>name</code> обозначает место для будущего значения. Вызов <code>hello('Аня')</code> заполняет это место строкой <code>'Аня'</code>. У следующего вызова будет своё значение.</p>
    </div>

    <div class="card" id="ch10-return" data-old="ch10-part-4" data-s>
      <h3><span class="n">4</span>return — вернуть результат</h3><p>Если основная программа должна решить, допускать ли участника, ей нужен результат проверки. Покажи его на экране через <code>print</code>, когда нужен только показ. Передай через <code>return</code>, когда дальше с ним работает условие.</p>
      <p>Вспомни: <code>len('кот')</code> <b>возвращает</b> число 3, и его можно положить в переменную. Своя функция тоже так умеет — с помощью <code>return</code>.</p>
      <div class="cb"><pre>
def square(n):
    return n * n

area = square(5)
print('Площадь:', area)
print(square(3) + 1)
</pre><div class="out">Площадь: 25
10</div></div>
      <p>Вызов <code>square(5)</code> как будто превращается в значение 25. Его можно сохранить, напечатать, сложить, сравнить в <code>if</code>.</p>
      <div class="note tip"><b class="t">Откуда взялось None?</b>Когда функция доходит до конца без <code>return</code>, результат вызова — <code>None</code>. В записи <code>print(print('a'))</code> внутренний <code>print</code> печатает <code>a</code> и возвращает <code>None</code>. Внешний <code>print</code> печатает этот результат. <a href="#ch10-none">Как вернуть число вместо None?</a></div>
      <p>Строку <code>area = square(5)</code> удобно читать справа налево. При вызове <code>n</code> получает 5. Функция вычисляет <code>5 * 5</code> и возвращает 25 на место вызова. Получается <code>area = 25</code>. Только следующая команда <code>print</code> покажет это число на экране.</p>
    </div>

    <div class="card" id="ch10-exit" data-old="ch10-part-5" data-s>
      <h3><span class="n">5</span>return сразу завершает функцию</h3>
      <p>Как только Python доходит до <code>return</code>, функция заканчивается, а строки ниже не выполняются. Поэтому <code>return</code> удобно ставить в разных ветках <code>if</code>:</p>
      <div class="cb"><pre>
def get_prize(score):
    if score >= 200:
        return 'диплом I степени'
    elif score >= 100:
        return 'диплом II степени'
    return 'грамота участника'

print(get_prize(250))
print(get_prize(150))
print(get_prize(40))
</pre><div class="out">диплом I степени
диплом II степени
грамота участника</div></div>
      <p>Последняя строка сработает, только если ни одно условие не подошло, — <code>else</code> здесь не нужен.</p>
    </div>

    <div class="card" id="ch10-local" data-old="ch10-part-6" data-s>
      <h3><span class="n">6</span>Локальные переменные</h3>
      <p>Переменные, которые созданы <b>внутри</b> функции (и её параметры), — <b>локальные</b>. Они существуют, только пока функция работает, а снаружи их не видно.</p>
      <div class="cb" data-label="Пример с ошибкой"><pre>
def get_average(a, b):
    result = (a + b) / 2
    return result

avg = get_average(4, 5)
print(avg)
print(result)
</pre><div class="out">4.5</div><div class="out err">NameError: name 'result' is not defined</div></div>
      <div class="analogy"><span class="ico">📝</span><div>Функция решает задачу на своём черновике. Наружу она отдаёт только ответ через <code>return</code>, а черновик с переменными выбрасывает.</div></div>
      <p>Нужен результат снаружи — верни его через <code>return</code> и сохрани в переменную при вызове.</p>
    </div>

    <div class="card" id="ch10-none" data-old="ch10-part-7" data-s>
      <h3><span class="n">7</span>print или return?</h3>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th></th><th><code>print</code> в функции</th><th><code>return</code></th></tr>
        <tr><td>Что делает</td><td>показывает на экране</td><td>отдаёт значение программе</td></tr>
        <tr><td>Что сохранит переменная при вызове</td><td>None, если только печатать</td><td>значение после return</td></tr>
        <tr><td>Можно прибавить 1 к результату?</td><td>К None нельзя</td><td>Да, если вернули число</td></tr>
      </table></div>
      <p>Частая ошибка — функция печатает результат и возвращает <code>None</code> вместо числа.</p>
      <div class="cb"><pre>
def double(n):
    print(n * 2)

x = double(3)
print(x)
</pre><div class="out">6
None</div></div>
      <div class="note tip"><b class="t">Когда нужен return?</b>Если результат функции нужен дальше в программе — используй <code>return</code>. Печатай его уже снаружи.</div>
    </div>

    <div class="card" id="ch10-names" data-old="ch10-part-8" data-s>
      <h3><span class="n">8</span>Как назвать функцию</h3>
      <p>Правила те же, что для переменных: латинские буквы, цифры, <code>_</code>, не с цифры. А чтобы код читался легко:</p>
      <ul>
        <li>называй по действию, глаголом: <code>print_card</code>, <code>get_average</code>, <code>check_password</code>;</li>
        <li><code>get_…</code> — обычно для функций, которые что-то возвращают, <code>print_…</code> — для тех, что печатают;</li>
        <li>не называй функции как встроенные: <code>print</code>, <code>input</code>, <code>len</code> — иначе сломаешь оригинал.</li>
      </ul>
    </div>

    <div class="wide" id="ch10-trace" data-old="ch10-stepper" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Как Python выполняет вызов функции</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["def get_prize(score):","    if score >= 200:","        return 'диплом I степени'","    elif score >= 100:","        return 'диплом II степени'","    return 'грамота участника'","","name = input('Имя: ')","points = int(input('Баллы: '))","prize = get_prize(points)","print(name, '—', prize)"],
        "start":"Пользователь введёт «Аня» и 150. Следи, как Python «прыгает» в функцию и обратно, а переменная score появляется и исчезает.",
        "steps":[
          {"line":1,"note":"Python видит <code>def</code> и <b>запоминает</b> функцию <code>get_prize</code>. Строки 2–6 сейчас не выполняются!"},
          {"line":8,"set":{"name":"'Аня'"},"out":"⌨ Имя: Аня","note":"Первая команда основной программы."},
          {"line":9,"set":{"points":"150"},"out":"⌨ Баллы: 150","note":"Баллы — число 150."},
          {"line":10,"note":"Вызов <code>get_prize(points)</code>. Python <b>ставит основную программу на паузу</b> и прыгает в функцию."},
          {"line":1,"set":{"score":"150"},"note":"Значение аргумента <code>points</code> (150) кладётся в параметр <code>score</code>. Это локальная переменная функции."},
          {"line":2,"note":"150 &gt;= 200? Нет."},
          {"line":4,"note":"150 &gt;= 100? Да!"},
          {"line":5,"set":{"score":null},"note":"<code>return</code> отдаёт строку <code>'диплом II степени'</code> и завершает функцию. Локальная <code>score</code> исчезла — черновик выброшен."},
          {"line":10,"set":{"prize":"'диплом II степени'"},"note":"Вернулись в основную программу ровно туда, откуда ушли. Результат вызова сохраняется в <code>prize</code>."},
          {"line":11,"out":"Аня — диплом II степени","note":"Печатаем итог. Готово!"}
        ]}</script>
      </div>
    </div>

    <div class="wide" id="ch10-scope" data-old="ch10-part-10" data-s>
      <div class="stepper">
        <div class="st-top"><h3>Почему имя недоступно за пределами функции</h3><span class="st-badge">Разбор по шагам</span></div>
        <div class="st-body">
          <div class="st-code"></div>
          <div class="st-side">
            <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
            <div><h4>Что сейчас происходит</h4><p class="st-note"></p></div>
            <div><h4>Экран</h4><div class="st-out"></div></div>
          </div>
        </div>
        <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
        <script type="application/json">{"code":["def get_average(a, b):","    result = (a + b) / 2","    return result","","avg = get_average(4, 5)","print(avg)","print(result)"],
        "start":"Почему последняя строка выдаст ошибку, хотя переменная result в программе есть? Проверь по шагам.",
        "steps":[
          {"line":1,"note":"Запоминаем функцию, тело пока не выполняем."},
          {"line":5,"note":"Вызов <code>get_average(4, 5)</code> — прыгаем в функцию."},
          {"line":1,"set":{"a":"4","b":"5"},"note":"Параметры получили значения аргументов: <code>a</code> = 4, <code>b</code> = 5."},
          {"line":2,"set":{"result":"4.5"},"note":"Внутри функции создаётся локальная переменная <code>result</code>."},
          {"line":3,"set":{"a":null,"b":null,"result":null},"note":"<code>return</code> отдаёт 4.5. Функция закончилась — <code>a</code>, <code>b</code> и <code>result</code> исчезли вместе с ней."},
          {"line":5,"set":{"avg":"4.5"},"note":"Ответ сохранили в <code>avg</code> — она живёт в основной программе."},
          {"line":6,"out":"4.5","note":"Печатаем <code>avg</code> — всё хорошо."},
          {"line":7,"out":"NameError: name 'result' is not defined","note":"Ошибка! В основной программе переменной <code>result</code> нет — посмотри в таблицу. Нужно пользоваться тем, что вернул <code>return</code>, то есть <code>avg</code>."}
        ]}</script>
      </div>
    </div>

    <div class="card wide" id="ch10-errors" data-old="ch10-err-item" data-s>
      <h3>Частые ошибки</h3>
      <div class="errs" data-fixes="function missing extra local none body"></div>
    </div>

    <div class="card wide" id="ch10-source" data-old="ch10-part-12" data-s>
      <h3>Откуда берётся число?</h3>
      <p>Угадай две цены. В первой функции <code>price</code> читается снаружи. Во второй цена передаётся явно, поэтому её легко поменять для одного заказа.</p>
      <div class="cb"><pre>
price = 20

def cost(count):
    return count * price

def total(count, unit_price):
    return count * unit_price

print(cost(3))
print(total(3, 25))
</pre></div>
      <p>Ответы 60 и 75. Поменяй внешнюю цену на 10. Изменится только первый ответ. При вызове <code>total(3)</code> возникнет <code>TypeError</code>. Сравни число аргументов в вызове с двумя параметрами в определении.</p>
    </div>

    <div class="card wide" id="ch10-practice" data-old="ch10-attempt" data-s>
      <h3>Практика. Результат функции</h3>
      <p>Это дополнительная тренировка по теме урока. Сначала предскажи результат, затем раскрой решение и сравни со своим. На платформе следуй условию своего уровня.</p>
      <div class="attempt">
        <h4>1. Заполни пропуск</h4><p>Верни по два балла за победу. Ожидаются 6 и 10. Если после числа видишь None, проверь, где стоит print.</p><div class="cb"><pre>
def points(wins):
    ___ wins * 2

print(points(3))
print(points(5))
</pre></div>
        <details><summary>Сверить решение шага 1</summary><div class="cb"><pre>
def points(wins):
    return wins * 2

print(points(3))
print(points(5))
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>2. Измени пример</h4><p>Передавай цену победы вторым аргументом. За 3 победы по 5 баллов нужно получить 15, а по 0 баллов — 0.</p>
        <details><summary>Сверить решение шага 2</summary><div class="cb"><pre>
def points(wins, value):
    return wins * value

print(points(3, 5))
print(points(3, 0))
</pre></div></details>
      </div>
      <div class="attempt">
        <h4>3. Напиши самостоятельно</h4><p>Напиши функцию, которая возвращает стоимость занятий с разовой доплатой 50 за материалы. Количество занятий и цену одного передай параметрами. Проверь пары (2, 100) → 250 и (1, 80) → 130.</p>
        <details><summary>Сверить решение шага 3</summary><div class="cb"><pre>
def cost(count, price):
    return count * price + 50

print(cost(2, 100))
print(cost(1, 80))
</pre></div></details>
      </div>
    </div>

    <div class="wide" data-quizset id="ch10-quiz" data-old="ch10-data-quizset" data-s>
      <div class="card" style="margin-bottom:12px"><h3>Проверь себя</h3><div class="score"><span></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
      <div class="grid">
        <div class="quiz" data-answer="c"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
def greet():
    print('Привет!')
</pre></div><div class="opts"><button data-k="a">Привет!</button><button data-k="b">greet</button><button data-k="c">ничего</button></div><div class="why"><b></b>Функцию объявили, но ни разу не вызвали. Нужна строка <code>greet()</code>.</div></div>
        <div class="quiz" data-answer="b"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
def triple(n):
    return n * 3

print(triple(4) + 1)
</pre></div><div class="opts"><button data-k="a">12</button><button data-k="b">13</button><button data-k="c">4 + 1</button></div><div class="why"><b></b><code>triple(4)</code> возвращает 12, а 12 + 1 = 13.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
def double(n):
    print(n * 2)

x = double(5)
print(x)
</pre></div><div class="opts"><button data-k="a">10, потом None</button><button data-k="b">10, потом 10</button><button data-k="c">ошибка</button></div><div class="why"><b></b>Функция печатает 10, и возвращает <code>None</code>, поэтому в <code>x</code> попадает <code>None</code>.</div></div>
        <div class="quiz" data-answer="c"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
def check(age):
    if age >= 12:
        return 'можно'
    return 'нельзя'
    print('конец')

print(check(14))
</pre></div><div class="opts"><button data-k="a">можно, потом конец</button><button data-k="b">нельзя</button><button data-k="c">можно</button></div><div class="why"><b></b>14 &gt;= 12, срабатывает первый <code>return</code> и сразу завершает функцию. До <code>print('конец')</code> дело не доходит никогда.</div></div>
        <div class="quiz" data-answer="b"><p class="q">В строке <code>def hello(name):</code> слово <code>name</code> — это…</p><div class="opts"><button data-k="a">аргумент</button><button data-k="b">параметр</button><button data-k="c">возвращаемое значение</button></div><div class="why"><b></b>В <code>def</code> пишут параметры, а значения, которые передают при вызове, — аргументы.</div></div>
        <div class="quiz" data-answer="a"><p class="q">Что напечатает программа?</p><div class="cb"><pre>
def add(a, b):
    total = a + b
    return total

add(2, 3)
print(total)
</pre></div><div class="opts"><button data-k="a">ошибка NameError</button><button data-k="b">5</button><button data-k="c">None</button></div><div class="why"><b></b><code>total</code> — локальная переменная функции, снаружи её нет. К тому же результат вызова никуда не сохранили. Правильно: <code>total = add(2, 3)</code>.</div></div>
      </div>
    </div>

    <div class="card sum wide" id="ch10-summary" data-old="ch10-sum" data-s>
      <h3>Коротко о главе</h3>
      <ul>
        <li><code>def имя(параметры):</code> — объявление функции, тело пишется с отступом. Выполняется только при вызове: <code>имя(аргументы)</code>.</li>
        <li>Параметры — «ячейки» в <code>def</code>, аргументы — значения при вызове, в том же порядке.</li>
        <li><code>return</code> возвращает результат и сразу завершает функцию. Без него функция возвращает <code>None</code>.</li>
        <li>Переменные внутри функции локальные — снаружи их не видно.</li>
        <li>Нужен результат дальше — <code>return</code>; просто показать — <code>print</code>.</li>
      </ul>
    </div>
  </div>
  <div class="end nos"><p>Разобрался со всем в этой главе?</p><button class="btn donebtn" data-ch="10" type="button"></button></div>
</section>
`);
