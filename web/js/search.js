/* Offline index. Load data/terms.js before BookSearch.create(records). */
(function (global) {
  'use strict';

  const signs = {
    '=': 'ch2-variables', '==': 'ch5-bool', '!=': 'ch5-bool', '<': 'ch5-bool', '>': 'ch5-bool',
    '<=': 'ch5-bool', '>=': 'ch5-bool', '+=': 'ch7-counter', '-=': 'ch7-counter',
    '+': 'ch1-math', '-': 'ch1-math', '/': 'ch1-math', '*': 'ch1-math', '**': 'ch1-math',
    '//': 'ch1-math', '%': 'ch1-math', '#': 'ch4-comment', ':': 'ch5-if',
    '[]': 'ch3-len', '[:]': 'ch3-slice', ',': 'ch1-quotes'
  };
  const plain = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[−–]/g, '-').trim();
  const split = s => s.match(/[а-я]+|[a-z_][a-z_0-9]*|\d+/g) || [];
  const clean = s => split(plain(s)).join(' ');
  const unique = items => [...new Set(items)];
  const stop = new Set((
    'я мне меня мы нам мой мою моим моя мои моих моего мое своем для ты свой свою своего свои собственный собственную на с к из в во при от до за по у об о ' +
    'эта эту это эти этот той он его ее их тот том же ли и а то что вот как чего чем такой такая такие такое таком какой какая какое какие ' +
    'который кому где почему зачем отчего куда кто бы когда можно может помогите подскажите подскажи пожалуйста напомни напомните ' +
    'расскажи расскажите покажи покажите объясни объясните забыл забыла хочу надо нужно нужен нужна нужны можешь можете ' +
    'значит означает обозначает делают делает знать узнать называют называется работает использовать используется ' +
    'пишется пишут писать написано сделать правильно есть чтобы еще так уже вообще тут совсем тоже только ' +
    'просто урок урока уроке каких каком или после между про например пример языке всегда термин программе программой коде ' +
    'питон питоне пайтон пайтоне python'
  ).split(' '));
  const prefixes = {
    цикл: 'цикл while вайл уайл', остановка: 'останов прекрат закончи заканчива заверши заверша конча кончил прерв прерыв выйт выход',
    завис: 'бесконеч бесконц зацикл вечно безостанов непрерыв зависа зависл застря крутит крутят подвис повис висит висн',
    повтор: 'повтор', запуск: 'запуст запуска начина начат начал стартова',
    черепаха: 'черепаш черепах тертл тартл turtle', линия: 'лини черт следа следе следом следы следу следов штрих отрезок полос дорожк',
    рисовать: 'рису рисова нарису нарисо проводит прочерт', движение: 'перемещ перемест передвин передвиг перей перехо перенос перенес двига движе двин goto',
    лишнее: 'лишн ненуж излиш посторон нежелат', удалить: 'убра убир удал избав стере стира',
    перо: 'перо пера пером перу', ответ: 'ответ отвеча', вывод: 'печат напечат вывест вывод показа покаж отобраз отображ',
    имя: 'имя имени именем', число: 'числ чисел цифр', сумма: 'сложен сложит сложил сумм складыва плюсова прибави',
    ввод: 'ввести ввод спрос спраш запро попросит попросил получит', склейка: 'скле слип соединил сцепил приписыва',
    строка: 'строк строчк текст', символ: 'символ букв знак', часть: 'часть части кусок кусоч отрезать выреза фрагмент',
    маленький: 'маленьк строчн нижн', большой: 'больш крупн заглав верхн прописн',
    длина: 'количеств длин скольк посчита сосчита подсчита измери',
    условие: 'услови', случай: 'случайн произвольн наугад рандом', пауза: 'пауз подожда задерж приостанов',
    создать: 'созда объяв определи', вернуть: 'возвращ верну вернет отдаст отдава', переменная: 'переменн',
    функция: 'функци', аргумент: 'аргумент', параметр: 'параметр', модуль: 'модул', библиотека: 'библиотек',
    слово: 'слов', задача: 'задани задач', сохранить: 'сохран', применение: 'примен использу использова пригод',
    игра: 'игра игры игров игре игру', отчет: 'отчет', робот: 'робот микроконтроллер', сообщение: 'сообщен письм',
    публикация: 'опублик публик', проект: 'проект', отзыв: 'отзыв', действие: 'действи команд',
    комментарий: 'коммент закоммент', индекс: 'индекс', срез: 'срез', отступ: 'отступ', ошибка: 'ошиб',
    последний: 'последн крайн', первый: 'перв', пропуск: 'пропад пропал пропус пропуст теря исчез потеря нехват',
    остаток: 'остаток остатк остаточ', деление: 'делит делен делят делиш делим раздели подел',
    многоугольник: 'многоугол пятиугол шестиугол семиугол восьмиугол десятиугол', угол: 'угол угла угло углы',
    алгоритм: 'алгоритм', увеличить: 'увелич добавл', счетчик: 'счетчик',
    внутри: 'внутр вложен', порядок: 'поряд приоритет очередност', звезда: 'звезд', проверка: 'провер',
    щелчок: 'щелк щелч клик нажим нажат', поворот: 'поверн повор развор разверн', касание: 'касани касае косну',
    граница: 'границ край края краю', столкновение: 'столкнов столкну', цель: 'цель цели мишен',
    бой: 'поедин сражен битв боях дуэл', наследник: 'наследник наследниц потомок подкласс',
    родитель: 'родител суперкласс базов', клавиша: 'клавиш кнопк', перетащить: 'перетаск перетащ тащит'
  };
  const endings = /(?:иями|ениями|ание|ения|иться|аться|ются|ется|лись|лась|ого|его|ыми|ими|ями|ами|ому|ему|ить|ать|ять|ая|ое|ые|ой|ий|ым|ом|ам|ах|ях|ов|ев|ие|ую|ых|их|ей|ям|ы|и|у|ю|а|я|е|о)$/;
  const stems = new Map();
  for (const [root, forms] of Object.entries(prefixes)) {
    for (const prefix of forms.split(' ')) {
      const key = prefix.slice(0, 2);
      if (!stems.has(key)) stems.set(key, []);
      stems.get(key).push([prefix, root]);
    }
  }
  for (const list of stems.values()) list.sort(([a], [b]) => b.length - a.length);
  function root(word) {
    if (stop.has(word)) return '';
    if (word === 'след') return 'линия';
    if (/^раз(?:а|ов)?$/.test(word)) return 'раз';
    for (const [prefix, stem] of stems.get(word.slice(0, 2)) || []) {
      if (word.startsWith(prefix)) return stem;
    }
    if (!/^[а-я]+$/.test(word)) return word;
    const stem = word.replace(endings, '');
    return stem.length >= 3 ? stem : word;
  }
  const roots = words => unique(words.map(root).filter(Boolean));

  // A single missed, inserted, changed or transposed letter.
  function oneEdit(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    if (b.length > a.length) return oneEdit(b, a);
    let p = 0;
    while (p < b.length && a[p] === b[p]) p++;
    if (a.length > b.length) return a.slice(p + 1) === b.slice(p);
    return a.slice(p + 1) === b.slice(p + 1) ||
      (a[p] === b[p + 1] && a[p + 1] === b[p] && a.slice(p + 2) === b.slice(p + 2));
  }
  const ru = 'йцукенгшщзхъфывапролджэячсмитьбю';
  const en = "qwertyuiop[]asdfghjkl;'zxcvbnm,.";
  function layout(word) {
    const [from, to] = /^[а-я]/.test(word) ? [ru, en] : [en, ru];
    return Array.from(word, ch => to[from.indexOf(ch)] || ch).join('');
  }

  // Only read pasted code as text. No evaluation and no storage of search history.
  function code(q, lookup) {
    if (Object.hasOwn(signs, q)) return signs[q];
    const symbol = q.match(/(?:^|\s)(\*\*|\/\/|==|!=|<=|>=|\+=|-=|\[:\]|\[\]|[+=\-*%/#:<>])\s*[?.!]*$/)?.[1];
    if (symbol && !/^(from |if |elif |else|while |def |class |for )/.test(q)) return signs[symbol];
    if (/^#/.test(q)) return 'ch4-comment';
    if (/^(?:from\s+turtle\s+import\b|import\s+turtle\b)/.test(q)) return 'ch14-start';
    if (/^from\s+\w+\s+import\b/.test(q)) return 'ch13-from';
    if (/^import\s+\w+/.test(q)) return 'ch12-import';
    if (/^def\s+__init__/.test(q)) return 'm5u4-init';
    if (/^def\s+\w+\s*\(/.test(q)) return 'ch10-functions';
    if (/^class\s+\w+/.test(q)) return q.includes('(') ? 'm5u5-base' : 'm5u4-class';
    if (/^for\s+\w+\s+in\s/.test(q)) return /\brange\b/.test(q) ? 'ch8-range' : 'ch8-letters';
    const keyword = q.match(/^(if|elif|else|while|return|break)\b/)?.[1];
    if (keyword && (q.endsWith(':') || !/[а-я]/.test(q))) return lookup(keyword);
    if (/^[a-z_]\w*\s*[+-]=/.test(q)) return 'ch7-counter';
    const index = q.match(/^[a-z_]\w*\s*\[([^\]]*)\]$/);
    if (index) return index[1].includes(':') ? 'ch3-slice' : 'ch3-len';
    const addition = q.match(/(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)/);
    if (addition) {
      if (addition[1] + addition[2] === addition[3]) return 'ch2-convert';
      return Number(addition[1]) + Number(addition[2]) === Number(addition[3]) ? 'ch1-math' : 'fix-logic';
    }
    if (/^[\d\s.()+*/%-]+$/.test(q) && /\d/.test(q) && /[+*/%-]/.test(q)) return 'ch1-math';
    if (/^(?:[\wа-я.]+\s*=\s*)?[-+]?[\wа-я.]+\s*\*\*\s*[-+]?[\wа-я.]+$/.test(q)) return 'ch1-math';
    if (/==|<=|>=|!=/.test(q) || /^[a-z_\d]+\s*[<>]\s*[a-z_\d]+$/.test(q)) return 'ch5-bool';
    const call = q.match(/^(?:[a-z_]\w*\s*=\s*)?(?:[a-z_]\w*\.)*\.?([a-z_]\w*)\s*\(/);
    if (call) return lookup(call[1]);
    if (/^[a-z_]\w*\s*=\s*[^=]/.test(q)) return 'ch2-variables';
  }

  // If two numbers are given as the expected and observed results, try
  // splitting the longer one into the two inputs. A string join must explain
  // both the digits and their intended sum, in either order.
  function looksJoined(s) {
    const nums = s.match(/\d+/g) || [];
    if (nums.length < 2 || nums.length > 3 || nums.some(n => n.length > 12)) return false;
    if (nums.length === 3) return nums[0] + nums[1] === nums[2] && /ввод|ввел|получ|выв[ое]|печата|равно|склад|дают/.test(s);
    if (!/вместо|должн|ожидал|получ|печат|склад|слож|выв[ое]/.test(s)) return false;
    return nums.some((joined, i) => {
      for (let n = 1; n < joined.length; n++) {
        if (Number(joined.slice(0, n)) + Number(joined.slice(n)) === Number(nums[1 - i])) return true;
      }
      return false;
    });
  }

  // Distinguish similar words that describe different problems. In particular,
  // a loop can miss its first iteration, run forever, or need an early exit.
  function context(s, words, hasCommand) {
    const has = (...keys) => keys.some(k => words.has(k));
    const trouble = /(?:^| )(?:не |нет |никак|перестал|пропал|завис|исчез|неуда|никаког|ни разу|без конца|бесконеч)/.test(s);
    const drawing = has('черепаха', 'перо', 'рисовать') || /рисун|стрелк|кист|фигур|парус|квадрат/.test(s);
    if (/точ(?:к[аеиуоймх]*|ек) останов/.test(s) || /отлад/.test(s)) return ['ch11-bug'];
    if (/квадрат|степен|кубе/.test(s) && (has('число') || /возвест|возвод/.test(s)) && !has('рисовать', 'черепаха'))
      return ['ch1-math', 'ch1-priority'];
    if (/кавыч(?:к|ек)/.test(s) && /закры|забыл|пропу|потеря|не хват/.test(s))
      return ['fix-string', 'ch1-quotes', 'ch1-errors'];
    // Scope placement verbs to colons. A named command keeps its own lesson.
    if (/(?:^| )двоеточи[ея](?: |$)/.test(s)) {
      if (has('срез')) return ['ch3-slice'];
      if (has('пропуск') || /забыл|не поставил/.test(s)) return ['fix-syntax', 'ch5-if'];
      if (!hasCommand) {
        if (has('функция')) return ['ch10-functions', 'fix-syntax'];
        if (has('цикл')) return ['ch7-loop', 'fix-syntax'];
        if (/(?:^| )(?:(?:по|в|рас)?став(?:и|ят|лю)|сто(?:ят|ит))/.test(s)) return ['ch5-if', 'fix-syntax'];
      }
    }
    if (looksJoined(s)) return ['ch2-convert', 'ch2-types'];
    if (/вместо/.test(s) && /получ|выв[ое]|печат/.test(s) && /\d+ \D+\d+/.test(s)) return ['fix-logic', 'ch11-bug'];
    if (/скоб(?:к|ок)/.test(s) && (has('пропуск', 'ошибка') || /забыл|не .*закры|потеря|не хват|перепут/.test(s)))
      return ['fix-bracket', 'ch1-errors', 'keys-editor'];
    if (/код|подчеркн|строк/.test(s) && /красн/.test(s) && /почему|подсве|ошиб|подчерк|программ/.test(s))
      return ['ch1-errors', 'keys-editor', 'fix'];
    if (has('ввод', 'input') && (has('завис') || /замер|застыл|не идет дальше/.test(s)))
      return ['ch2-input', 'keys-terminal', 'fix-loop'];
    if (/программ|код|окно/.test(s) && /замерл|застыл|не отвеча|не идет дальше/.test(s))
      return ['fix-loop', 'keys-terminal', 'ch2-input'];
    if (has('отступ') && /не так|неправ|как исправ/.test(s)) return ['fix-indent', 'fix-align', 'ch5-if'];
    if (has('print', 'принт') && /не работ|не видит|не распозна|большой букв/.test(s)) return ['fix-print', 'ch1-errors', 'ch1-print'];
    if (has('функция') && has('вывод') && trouble) return ['ch10-return', 'fix-return', 'fix-none'];
    if (has('вывод') && !drawing && (has('звезда') || /вместо/.test(s) && /выражен|пример|формул|текст/.test(s)))
      return ['ch1-quotes', 'ch1-print'];
    if (has('символ') && /не совпад|не равн|различа|отлича/.test(s) && /букв|регистр/.test(s))
      return ['ch3-lower', 'ch5-strings', 'fix-find'];
    if (/файл/.test(s) && /двух|два|нескольк/.test(s) && /объедин|собра|соедини|запуст/.test(s))
      return ['ch13-modules', 'keys-modules'];
    if (/монетк|подброс.*монет|брос.*монет|орел.*решк/.test(s)) return ['ch12-library'];

    // For object behaviour, the receiver and the event matter as much as the verb.
    if (/нов(?:ый|ому|ого|ым) год/.test(s) || /новогодн|зимн/.test(s) && /глав|урок|начало/.test(s)) return ['ch17', 'city-map'];
    if (/городск[а-я]* сред/.test(s) && /глав|урок|начало/.test(s)) return ['chproject', 'chproject-plan'];
    if (/(?:новогодн|зимн|праздничн)/.test(s) && /город|проект|елк|подар|фонар/.test(s)) {
      if (/код|решени|листинг/.test(s)) return ['city-solution', 'ch17'];
      if (/елк|подар|магазин|фонар/.test(s)) return ['city-objects', 'ch17'];
      if (/провер|отзыв|оценк/.test(s)) return ['city-review', 'ch17'];
      return ['city-map', 'ch17'];
    }
    if (/дистанци|расстояни/.test(s) && /череп|спрайт|объект|центр|препятств/.test(s)) return ['m5u6-distance'];
    if (/гонк|финиш|ничь|победит|правее/.test(s)) return ['m5u1-race'];
    if (/клик|щел[чк]|onclick|мыш/.test(s) && trouble && !has('рисовать') && /сработ|реагир|реакц|действ|работа|происход|отклик/.test(s))
      return ['m5u2-click', 'm5u2-errors', 'fix-click'];
    if (/обе |втору|втора|две |двух /.test(s) && (has('черепаха') || has('движение') && /вместе/.test(s)) && !has('щелчок')) return ['m5u1-two'];
    if ((/трех|три /.test(s) && has('черепаха', 'линия')) || /120/.test(s) && has('поворот')) return ['m5u1-pattern'];
    if (/получател|после точки/.test(s) || /метод/.test(s) && /свойств|функци|аргумент|точк/.test(s)) return ['m5u1-methods'];
    if (/счет|надпис/.test(s) && /сбрас|сбил|пропа|исчез|клик|щел|обнул/.test(s)) return ['m5u2-count'];
    if (has('щелчок') && /красн|син[еюий]|разн|независим|друг(ую|ая|ой)|отдельн/.test(s)) return ['m5u2-several'];
    if (has('щелчок') && has('рисовать') && trouble) return ['m5u3-errors', 'fix-listen'];
    if (has('перетащить') || has('рисовать') && /мыш/.test(s) || /зажат/.test(s) && /мыш|кнопк|рис/.test(s)) return ['m5u3-drag'];
    if (/кист/.test(s) && has('движение') || has('рисовать') && /раздель|отдельн/.test(s)) return ['m5u3-screen'];
    if (/спрайт|отпускан/.test(s) && (has('движение', 'клавиша') || /управл/.test(s))) return ['m5u5-control', 'm5u5-sprite'];
    if (/кнопк/.test(s) && /не реагир|не срабат/.test(s)) return ['m5u3-errors', 'fix-listen', 'm5u2-click'];
    if (/клавиш|клавиатур|стрелк.*(?:вверх|вниз|налево|направо)|нажати.*цвет|цвет.*нажати/.test(s) && !has('ввод') && !/сочетан/.test(s))
      return trouble ? ['m5u3-errors', 'fix-listen', 'm5u3-keys'] : ['m5u3-keys'];
    if (/onclick|подписк/.test(s) || has('черепаха') && has('щелчок')) return ['m5u2-click'];
    if (/(?:^| )бой(?: |$)|ответн.*(?:удар|ход)|поедин|поражени/.test(s)) return ['m5u4-fight'];
    if (/брон|здоровь|урон|друг.*геро/.test(s)) return ['m5u4-strike'];
    if (has('наследник') && /поле|свойств|добав|конструктор/.test(s) || /\bsuper\b/.test(s)) return ['m5u5-extra'];
    if (/наследова|наследует|подкласс/.test(s) || has('родитель') && /класс/.test(s)) return ['m5u5-base'];
    if (/подчеркив|конструктор/.test(s) || /\b(?:__init__|init|self)\b/.test(s)) return ['m5u4-init'];
    if (/класс/.test(s) && /экземпляр|сво[ий]|объект/.test(s)) return ['m5u4-class'];
    if (has('касание', 'столкновение')) {
      return /после|сразу|засчита|мног|нескольк|повтор|проверк|цикл/.test(s) ?
        ['m5u6-loop', 'm5u6-distance'] : ['m5u6-distance', 'm5u6-loop'];
    }
    if (has('граница') && has('вернуть') || /неполн.*шаг|проскоч|перескоч|коротк.*шаг/.test(s)) return ['m5u6-step'];
    if (/towards/.test(s) || has('поворот') && /к точк|к цели/.test(s)) return ['m5u6-direction'];
    if (has('граница') && /экран|лев|прав|выш|выход|поля/.test(s) || has('модуль') && has('число') && !has('случай')) return ['m5u2-edge'];

    if (has('x') && has('y') && words.size <= 4) return ['ch14-goto', 'm5u2-click'];
    if (/флаг|флаж|вымпел|мачт/.test(s) && (drawing || words.size === 1 || /зелен|красн|син[ие]|фиолет/.test(s)))
      return ['ch14-triangle'];
    if (has('черепаха') && trouble && /не двига|не едет|не идет|не сдви|не движ/.test(s))
      return ['m5u1-errors', 'fix-bound', 'ch14-start'];
    if (has('черепаха') && has('остановка') && !has('цикл', 'граница', 'завис'))
      return ['keys-terminal', 'ch14-start', 'm5u2-edge'];
    if (has('рисовать') && !trouble && /квадрат|многоугол/.test(s)) return ['ch15-square'];
    if (has('черепаха') && !trouble) {
      if (/\bwhile\b/.test(s)) return ['ch15-radius', 'ch7-loop'];
      if (has('цикл', 'for')) return ['ch15-square', 'ch15-pattern'];
      if (has('условие', 'if') || /условн.*оператор/.test(s)) return ['ch16-speed', 'ch16-light'];
    }
    if (drawing && /скры|спрят|пряч/.test(s)) return ['ch15-radius', 'fix-arrow', 'ch14-start'];
    if (has('линия') || drawing || has('движение') || /след|черту|точк/.test(s)) {
      if (/без (?:рис|черт|след|лини|пера)|не (?:оставляя|рисуя|проводя|чертя|рисовать|оставлять)/.test(s))
        return ['ch14-boat', 'ch14-goto', 'fix-trail'];
      if (has('линия') && (has('лишнее', 'удалить') || /между|остае|остаю|остал|тян|соединя|тащит|за собой|вместе/.test(s)) && !trouble)
        return ['fix-trail', 'ch14-boat', 'ch14-goto'];
      if (trouble && !has('лишнее') && (has('линия', 'перо') || has('рисовать') && drawing)) return ['fix-pen', 'ch14-boat'];
      if (/подня|подним|опуст|опуска/.test(s) && has('перо')) return ['ch14-boat', 'ch14-goto'];
      if (has('звезда')) return ['ch15-star', 'ch15-trail'];
      if (has('черепаха') && has('поворот') && !has('многоугольник')) return ['ch14-turn'];
    }
    if (has('многоугольник') && has('угол', 'поворот')) return ['ch15-square'];
    if (/ламп/.test(s) && /не та|одна|пропал|совпа/.test(s)) return ['fix-lamp', 'ch16-light'];
    if (/светофор/.test(s) || /ламп|сигнал/.test(s) && /зелен|красн|желт|средн|верхн|нижн|цвет/.test(s)) return ['ch16-light'];
    if (/треугольн/.test(s) && has('рисовать') && !trouble) return ['ch14-triangle', 'ch15-square'];

    if (has('print') && has('return')) return ['ch10-return', 'ch1-print'];
    if (has('if') && has('elif')) return ['ch6-choice', 'ch6-elif', 'ch5-if'];
    if (has('if') && has('внутри') && !has('цикл')) return ['ch6-options'];
    if (has('else') && /всегда|сработал|срабатыв/.test(s)) return ['fix-branch', 'ch5-else'];
    if (has('for') && /\bwhile\b/.test(s)) return ['ch8-range', 'ch8-letters', 'ch7-loop'];
    if (has('последний') && (has('пропуск') || trouble) && has('range', 'повтор', 'цикл', 'число')) return ['fix-range', 'ch8-range'];
    if (/сумм|накопител/.test(s) && /не меня|не увелич|обнуля|не растет|сбрасыв|не накап/.test(s))
      return ['fix-total', 'ch7-repeat', 'ch7-total'];
    if (has('цикл', 'повтор') && /(?:\d+|несколько|пять|три|два) шаг/.test(s)) return ['ch8-range', 'ch7-counter'];
    if (has('цикл', 'повтор', 'завис', 'break') || /программ|бот/.test(s)) {
      if (has('break') && trouble) return ['fix-stop', 'ch8-break'];
      if (/(?:^| |чат)бот/.test(s) && /одно|один|снова|повтор|постоянн|все время|бесконеч/.test(s)) return ['fix-bot', 'ch9-bot'];
      if (has('цикл') && trouble && (has('запуск') && !has('остановка', 'завис') || /ни (?:разу|одного)|не выполн|пропуска|не (?:заход|зашел|вход)/.test(s)))
        return ['fix-skip', 'ch7-loop'];
      if (has('завис') || trouble && has('остановка') || /без конца|снова и снова|все время|постоянно|одно и то же|не переста/.test(s))
        return ['fix-loop', 'ch7-infinite', 'keys-terminal', 'ch8-break'];
      if (has('цикл') && /(?:один|первый) раз|одн[ау] попытк/.test(s)) return ['fix-early', 'ch7-loop'];
      if (has('цикл') && has('остановка')) return ['ch8-break', 'ch7-infinite'];
      if (has('цикл') && has('сумма') && /сумм|нак[ао]п/.test(s)) return trouble ? ['fix-total', 'ch7-total'] : ['ch7-total', 'ch7-repeat'];
      if (has('цикл', 'повтор') && has('длина', 'счетчик') && !has('символ', 'строка', 'слово', 'раз')) return ['ch7-counter', 'ch8-range'];
    }
    if (has('раз') && /\bwhile\b/.test(s)) return ['ch7-counter', 'ch7-loop'];
    if (has('раз') && has('действие', 'повтор', 'цикл')) return ['ch8-range', 'ch8-letters'];
    if (/попыт[ко]/.test(s) && !trouble) return ['ch9-attempts'];
    if (/чат ?бот/.test(s)) return ['ch9-bot'];
    if (has('применение', 'игра', 'робот', 'отчет', 'сообщение') && /питон|python|пайтон|автомат/.test(s)
        && !has('цикл', 'функция', 'модуль', 'переменная', 'условие', 'действие') || /автоматиз/.test(s) && /питон|python|отчет|задач|письм/.test(s)) return ['ch1-uses'];
    if (has('комментарий') || /временн.*(?:отключ|убр).*стро[кч]/.test(s)) return ['ch4-comment'];
    if (has('отзыв', 'публикация') && /проект|город|собрать|лаборатори/.test(s) ||
        has('проект') && /провер|показа|представ|отправ/.test(s) && /ученик|учени[цк]|коллег|однокласс|други|ребят/.test(s)) return ['chproject-review'];
    if (has('ошибка') && /искать|бывают|список|найти|исправ[ия]/.test(s) && words.size < 4) return ['fix', 'ch11-bug'];
    if (has('проект') && /readme|ридми/.test(s)) return ['chproject-repo'];
    if (has('модуль') && trouble && /на[ийх]|нашел|видит|подключ|импорт|import|загру/.test(s)) return ['fix-notfound', 'ch13-modules'];
    if (has('модуль') && (has('создать', 'сохранить') || /сво[ий]|собствен/.test(s)) && !trouble) return ['ch13-modules'];
    if (has('порядок') && /вычис|счита|пример|арифмет|выражен/.test(s)) return ['ch1-priority'];
    if (has('остаток') || has('деление') && /нацело|целочисл/.test(s)) return ['ch1-math'];
    if (has('цикл') && has('внутри') && (has('условие') || /цикл.*цикл/.test(s))) return ['ch8-nested'];
    if (has('условие') && has('внутри') && !has('цикл')) return ['ch6-options'];
    if (/нескольк|по очереди/.test(s) && /вариант|услови|проверк/.test(s)) return ['ch6-elif', 'ch6-choice'];
    if (has('условие') && /совмест|объедин|(?:^| )(?:оба|дв[ау])(?: |$)/.test(s)) return ['ch5-strings'];
    if (has('условие') && /написать|записать/.test(s)) return ['ch5-if'];
    if (/сравн/.test(s) && has('число') && !has('строка') || /\b(true|false)\b/.test(s)) return ['ch5-bool'];
    if (/округл/.test(s)) return ['ch11-speed', 'ch12-time'];
    if (/таймер|обратн.*отсчет/.test(s)) return ['ch12-timer', 'ch12-time'];
    if (has('случай') && (has('число', 'граница') || /целое|значени|выбор/.test(s))) return ['ch12-library'];
    if (/врем[ея]/.test(s) && /измер|считат|тайм|секундомер/.test(s)) return ['ch12-time'];
    if (has('пауза') && /секунд|программ|врем|пауз/.test(s)) return ['ch12-timer', 'ch12-time'];
    if (has('none') && /вместо|слож|ошибк/.test(s)) return ['fix-none', 'ch10-return'];
    if (has('функция') && has('вернуть') && !trouble || has('none') && !trouble) return ['ch10-return'];
    if (has('функция') && has('аргумент', 'параметр') && !trouble) return ['ch10-parameters'];
    if (has('функция') && (has('создать') || /написать/.test(s))) return ['ch10-functions'];
    if (has('сумма') && has('слово', 'строка') && !has('число')) return ['ch2-types', 'ch3-methods'];
    if (has('склейка') && has('число', 'сумма') || has('сумма') && has('34')) return ['ch2-convert'];
    if (has('переменная') && has('цикл')) return ['ch7-counter', 'ch8-letters'];
    if (has('переменная') && has('создать', 'увеличить', 'сохранить')) return ['ch2-variables', 'ch2-update'];
    if (has('отступ') && /ожида|нужен|забы|пропу/.test(s)) return ['fix-indent'];
    if (/пробел/.test(s) && (has('удалить') || /очист|обрез|кра[яюе]|без пробел/.test(s))) return ['ch3-strip'];
    if (/за (?:конец|предел|границ)/.test(s) && has('строка', 'индекс')) return ['fix-index', 'ch3-len'];
    if (/(?:длин[ауые]|количество).*?(?:слов|строк|символ|текст)/.test(s)) return ['ch3-len'];
    if (/обрез/.test(s) && has('строка', 'слово')) return ['ch3-slice'];
    if (has('часть') && has('строка', 'слово', 'символ')) return ['ch3-slice'];
    if (has('символ') && has('первый', 'последний', 'индекс') || has('длина', 'число') && has('символ') && has('строка', 'слово')) return ['ch3-len'];
    if (has('маленький') && has('большой', 'символ', 'строка')) return ['ch3-lower'];
    if (has('большой') && has('символ') && /заглав|большими|верхн/.test(s)) return ['words-upper', 'ch3-lower'];
    if (/(найти|искать|отыскать|поиск).*?(слово|подстрок|фразу|символ|позици)/.test(s)) return ['ch3-find'];
    if (has('строка') && has('число') && /в (?:целое )?число|из (?:строки|текста)/.test(s)) return ['ch2-convert'];
    if (has('ввод') && has('число')) return ['ch2-convert'];
    if (has('ввод') && /имя|ответ|данные|строк|текст|клавиатур|возраст|фамили/.test(s)) return ['ch2-input'];
    if (has('запуск') && /пример|программ|код/.test(s) && !trouble) return ['keys-run'];
    if (has('вывод') && /числ|ответ|экран|текст|слов|результат|сообщение/.test(s)) return ['ch1-print'];
    return [];
  }

  // A traceback may contain earlier failures or calls such as print(randint(...)).
  // Read the last error header, independent of the token limit for topic search.
  function lastError(text) {
    let last;
    for (const match of text.matchAll(/\b([a-z]{1,32}error)\b(?=\s*(?::|[.!?]?\s*$))/g)) {
      last = match;
    }
    return last;
  }

  function diagnostic(type, q) {
    if (type === 'nameerror') {
      // The missing identifier follows the header. Ignore source code and
      // suggestions Python may append after "is not defined".
      const name = q.match(/^nameerror[\s:]+(?:name\s+)?['"‘“«]?([a-z_]\w*)/)?.[1];
      if (name === 'print') return 'fix-print';
      if (name === 'randint') return 'fix-randint';
      if (name === 'random') return 'fix-random';
      if (name === 'forward') return 'fix-forward';
      if (name === 'count') return 'fix-count';
      return 'fix-name';
    }
    if (type === 'typeerror') {
      if (/not iterable/.test(q)) return 'fix-iterable';
      if (/required positional argument/.test(q)) return 'fix-missing';
      if (/positional argument.*given/.test(q)) return 'fix-extra';
      if (/has no len/.test(q)) return 'fix-length';
      if (/not supported between/.test(q)) return 'fix-compare';
      if (/nonetype/.test(q)) return 'fix-none';
    }
    if (type === 'attributeerror') {
      if (/hero|self/.test(q)) return 'fix-field';
      if (/module/.test(q)) return 'fix-typo';
    }
    if (type === 'syntaxerror') {
      if (/outside loop/.test(q)) return 'fix-break';
      if (/unterminated string/.test(q)) return 'fix-string';
      if (/was never closed/.test(q)) return 'fix-bracket';
    }
    if (type === 'indentationerror') {
      if (/unexpected indent/.test(q)) return 'fix-space';
      if (/unindent does not match/.test(q)) return 'fix-align';
      if (/after function definition/.test(q)) return 'fix-body';
    }
    if (type === 'modulenotfounderror' && /_?tkinter/.test(q)) return 'fix-tkinter';
    if (type === 'unboundlocalerror') return 'fix-local';
  }

  // The builder emits a small, fixed subset of HTML. Preserve spaces between
  // neighbouring table cells and list items without requiring a DOM or server.
  function records({modules, pages, graduation}) {
    const entities = {lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'", nbsp: ' ', amp: '&'};
    const text = s => s.replace(/<[^>]+>/g, ' ')
      .replace(/&(lt|gt|quot|apos|#39|nbsp|amp);/g, (_, key) => entities[key]);
    const body = parts => parts.map(part => typeof part === 'string' ? text(part) :
      [part.code, part.stdin, part.stdout].filter(Boolean).join(' ')).join(' ').replace(/\s+/g, ' ').trim();
    const rows = modules.map(m => ({
      id: m.id, title: m.title, chapter: 'Модуль ' + m.n, kind: 'module', body: m.desc,
      addressOnly: !m.lessons.some(id => pages[id].sections.length)
    }));
    for (const page of Object.values(pages)) {
      const chapter = page.title;
      const lesson = page.m || page.id === graduation;
      rows.push({id: page.id, title: chapter, chapter, kind: lesson ? 'chapter' : page.id,
        body: body(page.intro), addressOnly: !page.sections.length});
      for (const section of page.sections) {
        rows.push({id: section.id, title: section.title, chapter, kind: lesson ? 'section' : page.id, body: body(section.blocks)});
      }
    }
    return rows;
  }

  function create(records) {
    const {topics = {}, prefer = {}, related = {}} = global.BookTerms || {};
    // Урок по номеру можно открыть всегда. В тематическом поиске участвует только материал.
    const addresses = new Map(records.map(d => [d.id, d]));
    const docs = new Map(records.filter(d => !d.addressOnly).map(d => [d.id, d]));
    const chapters = records.filter(d => d.kind === 'chapter');
    const modules = new Map((global.BookData?.modules || []).map(m => [m.n, m]));
    const ordinals = ['первый', 'второй', 'третий', 'четвертый', 'пятый', 'шестой', 'седьмой', 'восьмой', 'девятый', 'десятый'];
    // A complete numbered address is a lookup, never a search for the digits
    // in example output. Resolve lesson numbers using the actual module order.
    function address(q) {
      const normalized = q.replace(/[?!]+$/, '').trim().replace(/\s+/g, ' ')
        .replace(/^([а-я]+) (модуль|урок)$/, (value, word, unit) => {
          const n = ordinals.indexOf(word) + 1;
          return n ? unit + ' ' + n : value;
        });
      const lesson = normalized.match(/^(?:урок|глава) ?№? ?([+-]?\d+(?:[.,]\d+)?)$/);
      if (lesson) return /^\d+$/.test(lesson[1]) ? chapters[Number(lesson[1]) - 1]?.id ?? null : null;
      const parts = normalized.match(/^(?:модуль|module|[мm]) ?№? ?([+-]?\d+(?:[.,]\d+)?)(?: ?[,.:/]? ?(?:урок|[уuy]) ?№? ?([+-]?\d+(?:[.,]\d+)?))?$/);
      if (!parts) return undefined;
      if (!/^\d+$/.test(parts[1]) || (parts[2] && !/^\d+$/.test(parts[2]))) return null;
      const group = modules.get(Number(parts[1]));
      if (!parts[2]) return group?.id ?? null;
      return group?.lessons[Number(parts[2]) - 1] ?? null;
    }
    const exact = new Map(), primary = new Map(), titles = new Map();
    const postings = new Map(), labels = new Map(), vocabulary = new Set();
    const add = (index, text, id) => {
      if (text && !index.has(text)) index.set(text, id);
    };
    function index(id, text, weight) {
      const raw = split(plain(text));
      const keys = roots(raw);
      if (weight > 1) for (const w of raw) vocabulary.add(w);
      for (const k of keys) {
        if (!postings.has(k)) postings.set(k, new Map());
        const entry = postings.get(k);
        entry.set(id, Math.max(weight, entry.get(id) || 0));
      }
      if (weight > 1 && keys.length) labels.get(id).push(keys);
    }
    for (const d of docs.values()) {
      labels.set(d.id, []);
      const title = clean(d.title);
      if (!titles.has(title)) titles.set(title, []);
      titles.get(title).push(d.id);
      index(d.id, d.body || '', 1);
      index(d.id, d.title, 3);
    }
    for (const [id, terms] of Object.entries(topics)) if (docs.has(id)) {
      for (const term of terms) {
        add(exact, clean(term), id);
        index(id, term, 4);
      }
    }
    for (const [id, terms] of Object.entries(prefer)) if (docs.has(id)) {
      for (const term of terms) {
        add(primary, clean(term), id);
        index(id, term, 4);
      }
    }
    const lookup = word => primary.get(word) || exact.get(word) || titles.get(word)?.[0];
    const spelling = new Map();
    for (const word of vocabulary) {
      const group = word.length;
      if (!spelling.has(group)) spelling.set(group, []);
      spelling.get(group).push(word);
    }

    function correct(word) {
      if (word.length < 3 || word.length > 25 || vocabulary.has(word) || stop.has(word)) return word;
      const switched = layout(word);
      if (lookup(switched)) return switched;
      if (word.length < 4 || postings.has(root(word))) return word;
      const matches = [];
      for (const n of [word.length, word.length + 1, word.length - 1]) {
        for (const w of spelling.get(n) || []) {
          if (w.length < 4 && /^[а-я]/.test(word)) continue;
          if (oneEdit(w, word) && lookup(w)) matches.push(w);
        }
      }
      return matches.length && matches.every(w => lookup(w) === lookup(matches[0])) ? matches[0] : word;
    }

    return function search(query, limit = 10) {
      const input = String(query ?? '');
      const q = plain(input.slice(0, 600));
      const count = Math.max(0, Math.floor(Number(limit)));
      if (!count) return [];
      // Extra-long pastes have a bounded diagnostic tail. The ordinary
      // topic index still sees at most 600 characters and 35 words.
      const marker = input.length > 600 ? lastError(plain(input.slice(-600))) || lastError(q) : lastError(q);
      if (!q && !marker) return [];
      const target = !marker && input.length <= 600 ? address(q) : undefined;
      if (target !== undefined) return addresses.has(target) ? [{...addresses.get(target), score: 1800}] : [];
      const result = new Map();
      function pin(id, score) {
        if (docs.has(id)) result.set(id, Math.max(score, result.get(id) || 0));
      }
      function pinTerm(term, score) {
        pin(primary.get(term), score);
        pin(exact.get(term), score - 8);
        for (const title of titles.get(term) || []) {
          pin(title, score - 24);
          if (/[a-z]+ и [a-z]+/.test(term)) pin(related[title], score - 16);
        }
      }
      const original = split(q);
      const originalText = original.join(' ');
      // Common questions about the book itself. Keep more specific diagnostics
      // (a command or exception in the query) ahead of the general pages.
      if (/^(?:(?:где|найти|открыть|как|посмотреть|все|весь|мой|по|python|питон[ау]?) )*(?:словарь|глоссарий|слова и команды|определения|список команд|словарик|термины)(?: (?:питона|питон|по|из|книги|python|команд|слов))*$/.test(originalText)) pin('words',1730);
      if (/^(?:(?:код|мой|почему|у меня|ничего|программа|приложение|что то) )*не работает$|^(?:проблем[аы] с (?:кодом|программой)|(?:типичные|частые|все) ошибки)$/.test(originalText)) pin('fix',1730);
      if (/ошибк/.test(originalText)&&/выдало|выдает|выдал[аи]? |выскочил|появил|сообщени|понять|читать|расшифров|исправлять/.test(originalText))pin('fix',1320);
      if (originalText==='ошибка')pin('fix',1470);
      if (/^(?:как )?(?:писать |начать |начать писать )?программирова(?:ть|ние)(?: (?:на|с|python|питон[аеу]?|нуля|для|начинающих))*$/.test(originalText))pin('ch1-algorithm',1650);
      if (/^(?:все (?:про|о|об)|обзор|урок (?:про|о|об)) /.test(originalText)){
        const area=originalText.split(' ').at(-1);
        for(const [re,id] of [[/^строк|^строч/,'ch3'],[/^переменн/,'ch2'],[/^функци/,'ch10'],[/^цикл/,'ch7'],[/^класс/,'m5u4'],[/^объект/,'m5u1'],[/^черепа|^turtle/,'ch14']])
          if(re.test(area))pin(id,1670);
      }
      if (/7\s*\*\s*2/.test(q)){
        pin('ch1-quotes',/вместо|кавыч|текст|почему|не счита/.test(q)?1655:1500);
        pin('ch1-print',1480);
      }
      // Handle commands entered letter by letter, including a wrong layout.
      if (original.length >= 3 && original.length <= 20 && original.every(w => /^[а-яa-z]$/.test(w))) {
        const joined = original.join('');
        pinTerm(lookup(joined) ? joined : layout(joined), 1500);
      }
      const raw = original.slice(0, 35).map(correct);
      const text = raw.join(' ');
      const terms = new Set(roots(raw));
      const exception = marker?.[1] || raw.find(w => /^[a-z]+error$/.test(w));
      const snippet = code(q, lookup);
      if (exception) {
        pinTerm(exception, 1780);
        const detail = diagnostic(exception, marker ? marker.input.slice(marker.index) : q.slice(Math.max(0, q.lastIndexOf(exception))));
        if (detail) pin(detail, 1790);
        for (const id of titles.get(originalText) || []) if (docs.get(id).kind === 'fix') pin(id, 1800);
      }
      if (snippet) pin(snippet, 1610);
      if (originalText) pinTerm(originalText, 1700);
      if (text !== originalText) pinTerm(text, 1580);

      const words = raw.filter(w => !stop.has(w));
      const simple = words.filter(w => !/^(команд[ауыой]*|функци[яюией]+|оператор|метод[ауы]?|слово|вызвать|понятие|написать)$/.test(w));
      if (!words.length && /питон|пайтон|python/.test(text)) {
        pin('ch1-algorithm', 1100);
        pin('ch1-uses', /зачем|для чего/.test(text) ? 1200 : 1070);
      }
      if (words.length) pinTerm(words.join(' '), 1480);
      if (simple.length) pinTerm(simple.join(' '), 1440);
      if (terms.size && !exception) {
        // A unique command is useful even inside a longer question.
        const commands = unique(raw.filter(w => /^[a-z_]+$/.test(w) && w !== 'python' && lookup(w)));
        context(text, terms, commands.length > 0).forEach((id, i) => pin(id, 1530 - i * 8));
        for (const term of commands) pinTerm(term, commands.length === 1 ? 1380 : 790);
      }
      if (snippet && primary.size) {
        const name = original.find(w => primary.get(w) === snippet);
        if (name) pinTerm(name, 1510);
      }

      // Weight a match in an explicit alias or heading above a mention in an
      // example. Distinct, less common terms contribute more than repetitions.
      const hits = new Map();
      for (const k of terms) {
        const rows = postings.get(k);
        if (!rows) continue;
        const weight = 1 + Math.log((docs.size + 1) / (rows.size + 1)) / 3;
        for (const [id, field] of rows) {
          let hit = hits.get(id);
          if (!hit) {
            hit = {score: 0, size: 0};
            hits.set(id, hit);
          }
          hit.size++;
          hit.score += weight * field;
        }
      }
      for (const [id, hit] of hits) {
        const coverage = hit.size / terms.size;
        if (coverage < .55 || hit.size === 1 && terms.size > 1) continue;
        let best = 0;
        for (const tag of labels.get(id)) {
          let n = 0;
          for (const k of tag) if (terms.has(k)) n++;
          best = Math.max(best, 2 * n / (terms.size + tag.length));
        }
        const d = docs.get(id);
        const phrase = text.length >= 4 && plain(d.body || '').includes(text);
        pin(id, Math.round(coverage * 140 + best * 220 + hit.score / terms.size * 25 +
          (phrase ? 50 : 0) + (d.kind === 'section' ? 7 : 0)));
      }

      // While typing, offer headings and command names beginning with the
      // last incomplete word. Never infer a topic from an isolated letter.
      if (text.length >= 3 && !exception && !exact.has(text) && !titles.has(text)) {
        for (const index of [primary, exact, titles]) for (const [key, id] of index) {
          if (key.startsWith(text)) {
            const score = 80 + Math.floor(240 * text.length / key.length);
            if (Array.isArray(id)) id.forEach(dest => pin(dest, score));
            else pin(id, score);
          }
        }
      }
      for (const [term, section] of Object.entries(related)) {
        const value = result.get(term);
        if (value > 350) pin(section, value - 95);
      }
      return [...result.entries()].sort((a, b) => b[1] - a[1]).slice(0, count)
        .map(([id, score]) => ({...docs.get(id), score}));
    };
  }
  global.BookSearch = Object.freeze({create, records});
})(window);
