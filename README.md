# Пособие по Python

[Открыть пособие](https://twzuka.github.io/python-posobie/) · [Словарь](https://twzuka.github.io/python-posobie/#words) · [Разбор ошибок](https://twzuka.github.io/python-posobie/#fix) · [Шпаргалка](https://twzuka.github.io/python-posobie/#keys)

17 глав от первого вывода в консоль до проекта в Turtle. В главах 1–13 есть 39 заданий. В главах 14–16 можно сверить рисунок с образцом и изменить параметры модели.

## Как пользоваться

- Выбери главу в меню «Темы». В главах 1–16 список «Маршрут» ведёт к отдельным шагам. Звёздочка добавляет текущий шаг в [закладки](https://twzuka.github.io/python-posobie/#saved).
- Нажми `Ctrl + K` или `⌘ + K` вне поля ввода. Попробуй найти `find()`, `while` или последнюю строку ошибки.
- Наведи курсор на подчёркнутый термин, перейди к нему клавишей Tab или коснись его. Enter открывает статью, Esc скрывает подсказку. Подсказки отключаются в меню.
- Предскажи вывод, затем пройди разбор. Шаги записаны заранее. Опыты с параметрами показывают модель. Для запуска программ нужен Python 3.
- После ошибки в тесте глав 1–16 можно ответить ещё раз. Итог показывает решённые вопросы и ответы с первой попытки. Закладки, отметки чтения, место в тексте и самопроверки хранятся в этом браузере.

## Основы

1. [Первые программы: `print()` и вычисления](https://twzuka.github.io/python-posobie/#ch1)
2. [Переменные и ввод данных](https://twzuka.github.io/python-posobie/#ch2)
3. [Строки](https://twzuka.github.io/python-posobie/#ch3)
4. [Короткий и понятный код](https://twzuka.github.io/python-posobie/#ch4)

## Условия и циклы

5. [Условия: `if` и `else`](https://twzuka.github.io/python-posobie/#ch5)
6. [Сложные условия: вложенный `if` и `elif`](https://twzuka.github.io/python-posobie/#ch6)
7. [Цикл `while`](https://twzuka.github.io/python-posobie/#ch7)
8. [Цикл `for`](https://twzuka.github.io/python-posobie/#ch8)
9. [Собираем всё вместе: вложенные конструкции](https://twzuka.github.io/python-posobie/#ch9)

## Функции и модули

10. [Свои функции: `def` и `return`](https://twzuka.github.io/python-posobie/#ch10)
11. [Функции внутри функций и отладка](https://twzuka.github.io/python-posobie/#ch11)
12. [Модули `random` и `time`](https://twzuka.github.io/python-posobie/#ch12)
13. [Свои модули](https://twzuka.github.io/python-posobie/#ch13)

## Turtle и проект

14. [Turtle. Линейные алгоритмы](https://twzuka.github.io/python-posobie/#ch14)
15. [Turtle. Циклы](https://twzuka.github.io/python-posobie/#ch15)
16. [Turtle. Условный оператор](https://twzuka.github.io/python-posobie/#ch16)
17. [Проект «Новогодний город»](https://twzuka.github.io/python-posobie/#ch17) — рисунок в `turtle`, модуль `city` и [чек-лист взаимопроверки](https://twzuka.github.io/python-posobie/#city-review)

## Запуск

Для первого примера сохрани один блок кода в файле `main.py`. В терминале из той же папки выполни `python main.py`. Если Python 3 запускается командой `python3` или `py`, используй её вместо `python`. Для Turtle проверь окно командой `python -m tkinter`.

Чтобы открыть сам сайт локально, запусти из корня репозитория

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Открой [localhost](http://127.0.0.1:8000/). Сборка и установка библиотек для сайта не нужны.

## Как дополнить пособие

- Подключи файл главы из `chapters/` в `index.html`, добавь ссылки в меню и оглавление. Для каждого шага укажи `data-s`, постоянный `id` и заголовок. При смене адреса сохрани старый в `data-old`.
- В `terms.js` и `errors.js` укажи уникальный ключ и адрес шага. Карточки собирает `reference.js`. В уроке перечисли нужные ключи ошибок через пробел в `data-fixes`.
- Результаты, подсказки, проверки и модели находятся в `practice.js`. Сверь порядок подсказок с вопросами. В `app.js` находятся разборы, копирование и отметки чтения, в `navigation.js` — маршруты, поиск и история.
- Перед публикацией открой прямые ссылки на новые шаги, проверь возврат из словаря и старые адреса на узком экране.
