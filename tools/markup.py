"""Markdown книги. Поддерживаемые блоки описаны в README, произвольный HTML экранируется."""
import html
import re


def require(ok, message):
    if not ok:
        raise ValueError(message)


ANCHOR = re.compile(r'^<a id="([a-z0-9_-]+)"></a>\s*\n(#{1,3}) (.+)$', re.M)
EXAMPLE = re.compile(
    r'<!-- example:([a-z0-9][a-z0-9_-]*) -->\s+(?:\*\*Файл `([^`]+)`\*\*\s+)?```python\n(.*?)\n```'
    r'(?:\s+\*\*Ввод\*\*\s+```text\n(.*?)\n```)?'
    r'(?:\s+\*\*(Вывод|Один из возможных результатов)\*\*\s+```text\n(.*?)\n```)?', re.S)
TOKEN = re.compile(r'`([^`\n]+)`|\*\*(\S(?:.*?\S)?)\*\*|\[([^\]\n]+)\]\([^()\s]*?#([a-zA-Z][a-zA-Z0-9_/-]{0,127})\)')
esc = lambda s: html.escape(s, quote=False)


def inline(s):
    parts, end = [], 0
    for m in TOKEN.finditer(s):
        parts.append(esc(s[end:m.start()]))
        code, bold, label, anchor = m.groups()
        if code:
            parts.append('<code>' + esc(code) + '</code>')
        elif bold:
            parts.append('<strong>' + inline(bold) + '</strong>')
        else:
            parts.append(f'<a href="#{anchor}">{inline(label)}</a>')
        end = m.end()
    return ''.join(parts) + esc(s[end:])


def table(lines):
    cells = [[v.strip() for v in line.strip('|').split('|')] for line in lines]
    head, rule, *rows = cells
    require(all(len(r) == len(head) for r in cells) and all('---' in v for v in rule),
            'Неверные столбцы в таблице ' + lines[0])
    if len(head) > 5 and head[0] == 'Номер':
        # Individual characters keep a visible zero-based index on every screen.
        require(len(rows) == 1, 'Таблица индексов должна содержать одну строку')
        return ('<div class="index-table" role="group" aria-label="Номер и символ">'
                + ''.join(f'<span><b><span class="sr">Номер </span>{esc(a)}</b>'
                          f'<span><span class="sr">Символ </span>{inline(b)}</span></span>'
                          for a,b in zip(head[1:], rows[0][1:])) + '</div>')
    cols = ''.join(f'<th scope="col">{inline(x)}</th>' for x in head)
    body = ''.join('<tr>' + ''.join('<td>' + inline(v) + '</td>' for v in row) + '</tr>' for row in rows)
    return f'<div class="table"><table><thead><tr>{cols}</tr></thead><tbody>{body}</tbody></table></div>'


def prose(s):
    for p in re.split(r'\n\s*\n', s.strip()):
        if not p:
            continue
        if ('```' in p or '<!--' in p or '<a id=' in p
                or re.search(r'^#{1,6} ', p, re.M)):
            raise ValueError('Не разобран блок ' + p[:90])
        lines = p.splitlines()
        if p.startswith('|'):
            yield table(lines)
        elif p.startswith('> '):
            yield '<blockquote>' + inline(p[2:]) + '</blockquote>'
        elif re.match(r'^(?:\d+\.|-) ', p):
            tag = 'ul' if p.startswith('-') else 'ol'
            require(all(re.match(r'^(?:\d+\.|-) ', x) for x in lines), 'Проверь список ' + lines[0])
            yield f'<{tag}>' + ''.join('<li>' + inline(x.split(' ', 1)[1]) + '</li>' for x in lines) + f'</{tag}>'
        else:
            yield '<p>' + inline(p) + '</p>'


def blocks(s, anchor, examples):
    end = 0
    for m in EXAMPLE.finditer(s):
        yield from prose(s[end:m.start()])
        key, file, code, stdin, label, stdout = m.groups()
        require(key not in examples, f'Повтор ключа программы {key} в {anchor}')
        require(code.strip(), f'Пустая программа {key}')
        try:
            # Проверка синтаксиса без исполнения ученического кода.
            compile(code, key, 'exec', dont_inherit=True)
        except SyntaxError as exc:
            raise ValueError(f'Пример {key}, строка {exc.lineno}: {exc.msg}') from exc
        examples[key] = anchor
        yield dict(id=key, code=code, file=file or '', stdin=stdin, label=label, stdout=stdout)
        end = m.end()
    yield from prose(s[end:])


def article(text, module, task, prefix, owners, examples):
    headings = list(ANCHOR.finditer(text))
    # Без подписи в каталоге допустим только заголовок урока с постоянным адресом.
    title_only = (module != 0 and not task and len(headings) == 1
                  and not text[headings[0].end():].strip())
    require((len(headings) > 1 or title_only) and not text[:headings[0].start()].strip(),
            'Нужно начало статьи и разделы')
    pid = headings[0][1]
    title = headings[0][3].removeprefix(prefix).strip()
    require(title and re.fullmatch('[a-z][a-z0-9_-]*', pid), 'Проверь заголовок урока')
    page = dict(id=pid, title=title, m=module, task=task, sections=[])
    for i, m in enumerate(headings):
        anchor, signs, title = m.groups()
        level = len(signs)
        require(re.fullmatch('[a-z][a-z0-9_-]{0,127}', anchor) and anchor not in owners
                and anchor not in {'saved', 'constructor'} and not anchor.startswith('example-'),
                f'Повтор или занятый адрес #{anchor}')
        require(title.strip(), f'Пустой заголовок #{anchor}')
        require(level == 1 if i == 0 else (level == 2 or (module == 0 and level == 3)),
                f'Неожиданный уровень заголовка #{anchor}')
        owners[anchor] = pid
        end = headings[i+1].start() if i+1 < len(headings) else len(text)
        parts = list(blocks(text[m.end():end], anchor, examples))
        require(parts or title_only or (module == 0 and level == 2), f'Пустой раздел #{anchor}')
        if i == 0:
            require(all(isinstance(v, str) for v in parts), 'Введение должно содержать только текст')
            page['intro'] = parts
        else:
            page['sections'].append(dict(id=anchor, level=level, title=title.replace('`', ''), blocks=parts))
    return page
