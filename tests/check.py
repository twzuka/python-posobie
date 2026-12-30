"""Проверки переносимости и контрактов книги. Зависимостей вне Python нет."""
from hashlib import sha256
import json
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
INPUTS = ('web', 'content', 'art', 'tools')


def check(ok, message):
    if not ok:
        raise SystemExit(f'Ошибка проверки — {message}')


def run(project, *args, error=None):
    result = subprocess.run(
        [sys.executable, '-IB', '-X', 'utf8', project / 'tools/build.py', *args],
        cwd=project.parent, timeout=40, capture_output=True, encoding='utf-8')
    if error:
        check(result.returncode and error in result.stderr, result.stderr or f'Ожидалась ошибка «{error}»')
    else:
        check(result.returncode == 0, result.stderr)


def clone(dest, crlf):
    for folder in INPUTS:
        shutil.copytree(ROOT / folder, dest / folder, ignore=shutil.ignore_patterns('__pycache__'))
    for file in dest.rglob('*'):
        if file.is_file() and file.suffix not in {'.woff2', '.png'}:
            text = file.read_text(encoding='utf-8')
            file.write_bytes((text.replace('\n', '\r\n') if crlf else text).encode())


def hashes(folder):
    return {p.relative_to(folder).as_posix(): sha256(p.read_bytes()).hexdigest()
            for p in folder.rglob('*') if p.is_file()}


def payload(dist, name):
    text = (dist / 'data' / (name + '.js')).read_text(encoding='utf-8')
    return json.loads(text.split('=', 1)[1].strip().removesuffix(';'))


def digest(data):
    value = json.dumps(data, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    return sha256(value.encode()).hexdigest()


def verify(dist, snapshot):
    book = payload(dist, 'book')
    pages, owners, aliases = (book[k] for k in ('pages', 'owners', 'aliases'))
    lessons = [key for m in book['modules'] for key in m['lessons']] + [book['graduation']]
    programs = {b['id']: b for p in pages.values() for s in p['sections']
                for b in s['blocks'] if isinstance(b, dict)}
    check(len(lessons) >= 36 and len(programs) >= 100, 'Исчезли главы или примеры')
    check(book['graduation'] == 'graduation' and lessons.count('graduation') == 1, 'Выпускной')
    for n, count in [(6, 8), (7, 4)]:
        ids = book['modules'][n-1]['lessons']
        check(ids[:count] == [f'm{n}u{i}' for i in range(1, count+1)], f'Порядок уроков модуля {n}')
    for key in lessons:
        page = pages[key]
        if not page['sections']:
            check(not page['intro'] and not page['task'] and page['title'].strip(), f'Заголовок {key}')
    check(set(pages) - set(lessons) == {'words', 'keys', 'fix'}, 'Справочники')
    check('chproject' in lessons and 'ch17' not in lessons, 'Два проекта должны оставаться раздельными')
    check(len(owners) >= 372 and len(aliases) >= 690, 'Потеря адресов')
    for key, expected in {'ch5-if':'ch5', 'ch8-range':'ch8', 'city-review':'ch17',
                          'chproject-review':'chproject', 'm5u1/race':'m5u1', 'winter':'ch17'}.items():
        check(owners.get(aliases.get(key, key)) == expected, '#' + key)
    # Держим независимый список выпущенных адресов. Новые главы можно добавлять.
    pins = json.loads((ROOT / 'tests/pins.json').read_text(encoding='utf-8'))
    for chapter, ids in pins.pop('sections').items():
        for key in (chapter, *ids.split()):
            target = aliases.get(key, key)
            check(owners.get(target) == aliases.get(chapter, chapter), f'Потерян адрес #{key}')
    figures = payload(dist, 'figures')['diagrams']
    plots = payload(dist, 'plots')
    keys = set(pins['examples']) | {item['at'][8:] for groups in (figures, plots)
                                  for group in groups.values() for item in group
                                  if item['at'].startswith('example-')}
    check(keys <= programs.keys(), f'Нет примеров {sorted(keys - programs.keys())}')
    actual = {
        'winter': digest({k:v for k,v in snapshot.items() if k == 'data/winter.js'
                          or k.startswith('assets/winter-city/')}),
        'aliases': digest({k:[v, owners[v]] for k,v in aliases.items()}),
        'examples': {key:digest(programs[key]) for key in sorted(keys)}
    }
    if actual != pins:
        for group in ('aliases', 'winter'):
            if actual[group] != pins[group]:
                print(group, actual[group])
        for name, value in actual['examples'].items():
            if value != pins['examples'].get(name):
                print(name, value)
        raise SystemExit('Проверь изменения по README перед обновлением tests/pins.json')
    print(f'Уроков — {len(lessons)}, справочников — 3, зимняя глава отдельно. '
          f'Программ — {len(programs)}, адресов — {len(owners)+len(aliases)}, '
          f'примеров со связанными материалами — {len(keys)}.')


def edit(project, original):
    dist = project / 'dist'
    content = project / 'content'
    index = content / 'book.json'
    raw = index.read_bytes()
    menu = json.loads(raw)
    # Дополняем один из заголовков в тестовой копии. Ссылка должна остаться прежней.
    for module in menu['modules']:
        entry = next((e for e in module['lessons'] if 'task' not in e), None)
        if not entry:
            continue
        path = content / entry['file']
        heading = path.read_bytes()
        key = module['lessons'].index(entry)
        pid = payload(dist, 'book')['modules'][module['id']-1]['lessons'][key]
        path.write_bytes(heading + '\n\nВводный абзац.\n'.encode())
        run(project, error='Нужно начало статьи')
        path.write_bytes(path.read_bytes() + '\n<a id="qa-section"></a>\n## Пример\n\nОписание.\n'.encode())
        entry['task'] = 'Разобрать пример'
        index.write_text(json.dumps(menu, ensure_ascii=False), encoding='utf-8')
        run(project)
        check(payload(dist, 'book')['owners']['qa-section'] == pid, 'Адрес при дополнении урока')
        path.write_bytes(heading)
        del entry['task']
        index.write_bytes(raw)
        run(project)
        check(hashes(dist) == original, 'Обратимость дополнения урока')
        break
    new = content / 'lessons/qa-fixture-lesson.md'
    menu['modules'][0]['lessons'].append(dict(file='lessons/qa-fixture-lesson.md', task='Увидеть результат'))
    index.write_text(json.dumps(menu, ensure_ascii=False), encoding='utf-8')
    source = ('<a id="qa-fixture-lesson"></a>\n# Новый урок\n\nПояснение <em>текст</em>.\n\n'
              '<a id="qa-fixture-result"></a>\n## Результат\n\n[Первая глава](#ch1) [Гонки](#m5u1/race) [Объекты](#pairCode)\n\n'
              '<!-- example:qa-fixture-example -->\n```python\nprint(7)\n```\n\n**Вывод**\n```text\n7\n```\n')
    for old, replacement, error in [
            ('qa-fixture-result', 'ch5-if', 'занятый адрес'),
            ('qa-fixture-result', 'toc', 'занят оболочкой'),
            ('#ch1)', '#no-target)', 'Нет адреса'),
            ('print(7)', 'print(7', 'Пример qa-fixture-example'),
            ('example:qa-fixture-example', 'example:11-pair', 'Повтор ключа')]:
        new.write_bytes(source.replace(old, replacement).encode())
        run(project, error=error)
        check(hashes(dist) == original, 'Неудачная сборка изменила предыдущую')
    new.write_bytes(source.encode())
    run(project, '--check', error='Нужна пересборка')
    run(project)
    run(project, '--check')
    data = payload(dist, 'book')
    page = data['pages']['qa-fixture-lesson']
    links = page['sections'][0]['blocks'][0]
    check('href="#m5u1/race"' in links and 'href="#pairCode"' in links, 'Ссылки на прежние адреса')
    check(data['owners']['qa-fixture-result'] == 'qa-fixture-lesson' and
          data['modules'][0]['lessons'][-1] == page['id'] and
          '&lt;em&gt;' in page['intro'][0] and page['sections'][0]['blocks'][-1]['stdout'] == '7',
          'Новая статья, разметка и пример')
    index.write_bytes(raw)
    new.unlink()
    run(project)
    check(hashes(dist) == original, 'Обратимость правки')
    stray = dist / 'unknown.txt'
    stray.write_bytes(b'keep')
    run(project, error='посторонние файлы')
    check(stray.read_bytes() == b'keep', 'Затронут посторонний файл')


def main():
    with TemporaryDirectory(prefix='book-') as tmp:
        a, b = Path(tmp) / 'A', Path(tmp) / 'light' / 'Копия с пробелом'
        for project in (a, b):
            clone(project, project == b)
            (project / 'web/private.pdf').write_bytes(b'not public')
            before = {name:hashes(project / name) for name in INPUTS}
            run(project)
            run(project, '--check')
            check(all(hashes(project / name) == before[name] for name in INPUTS), 'Изменены исходники')
        snapshot = hashes(a / 'dist')
        check(snapshot == hashes(b / 'dist'), 'Содержимое зависит от пути или перевода строк')
        check('private.pdf' not in snapshot, 'Лишние файлы попали в сайт')
        verify(a / 'dist', snapshot)
        edit(b, snapshot)
        print(f'Проверено файлов — {len(snapshot)}. Чистые сборки LF и CRLF совпадают побайтно. '
              'Добавление главы и обработка ошибок проверены.')


if __name__ == '__main__':
    main()
