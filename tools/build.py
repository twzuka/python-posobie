"""Автономная сборка. Читает только исходники этого проекта. Python 3.10+."""
import argparse
import json
from pathlib import Path
import re
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CONTENT, WEB, ART = (ROOT / name for name in ('content', 'web', 'art'))
DIST = ROOT / 'dist'
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / 'tools'))  # также при python -I
from markup import article, require
from graphics import collect


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f'Повтор ключа JSON {key}')
        result[key] = value
    return result


def data(file):
    return json.loads(file.read_text(encoding='utf-8-sig'), object_pairs_hook=unique)


def text(file):
    return file.read_text(encoding='utf-8-sig')


def compile_book(winter):
    catalog = data(CONTENT / 'book.json')
    owners = {'home':'home'}
    pages, examples, modules, files = {}, {}, [], set()

    def add(file, number=0, task='', prefix=''):
        # Справочники имеют номер 0, у выпускного нет номера модуля.
        folder = 'reference' if number == 0 else 'lessons'
        require(re.fullmatch(folder + r'/[a-z0-9_-]+\.md', file), f'Проверь путь {file}')
        require(file not in files, f'Повтор статьи {file}')
        files.add(file)
        try:
            page = article(text(CONTENT / file), number, task, prefix, owners, examples)
        except ValueError as exc:
            raise ValueError(f'{file} — {exc}') from exc
        pages[page['id']] = page
        return page['id']

    require(len(catalog['modules']) == 7, 'У карты должно быть семь модулей')
    for n, module in enumerate(catalog['modules'], 1):
        mid = f'module{n}'
        require(n == module['id'] and mid not in owners, f'Проверь порядок модулей возле {mid}')
        owners[mid] = mid
        ids = [add(entry['file'], n, entry.get('task', ''), module.get('stripPrefix', ''))
               for entry in module['lessons']]
        require(ids and all(not pages[i]['sections'] or pages[i]['task'].strip() for i in ids),
                f'Пустое описание в {mid}')
        modules.append(dict(id=mid, n=n, title=module['title'], desc=module.get('desc', ''), lessons=ids))
    graduation = add(catalog['graduation'], None)
    refs = [add(name) for name in catalog['references']]
    require(refs == ['words', 'fix', 'keys'], 'Проверь три справочника в book.json')
    wanted = {p.relative_to(CONTENT).as_posix() for p in CONTENT.glob('*/*.md')}
    require(files == wanted, f'Статьи вне оглавления {sorted(files ^ wanted)}')
    for key in ['ch17', *re.findall(r' id="([a-z0-9_-]+)"', winter)]:
        require(key not in owners, f'Повтор адреса зимнего проекта #{key}')
        owners[key] = 'ch17'
    reserved = set(re.findall(r' id="([^"]+)"', text(WEB / 'index.html')))
    require(not reserved.intersection(owners), f'Адрес занят оболочкой {sorted(reserved.intersection(owners))}')
    aliases = data(CONTENT / 'aliases.json')
    for key, target in aliases.items():
        require(re.fullmatch('[a-zA-Z][a-zA-Z0-9_/-]{0,127}', key) and key not in owners
                and key not in {'saved', 'text', 'constructor'}
                and target in owners, f'Неправильный старый адрес #{key} → #{target}')
    book = dict(modules=modules, graduation=graduation, pages=pages, owners=owners, aliases=aliases)
    fragments = [item for page in pages.values() for s in [page['intro'], *(x['blocks'] for x in page['sections'])]
                 for item in s if isinstance(item, str)]
    for fragment in [winter, *fragments]:
        for key in re.findall(r'href="#([^"]+)"', fragment):
            require(key in owners or key in aliases, f'Нет адреса #{key}')
    return book, examples


def vocabulary(book):
    terms = data(CONTENT / 'search.json')
    related = {}
    for entry in book['pages']['words']['sections']:
        if entry['level'] != 3:
            continue
        links = re.findall(r'href="#([^"]+)"', ''.join(entry['blocks']))
        require(links, 'Нужна ссылка на объяснение из ' + entry['id'])
        related[entry['id']] = links[0]
    keys = set(terms['topics']) | set(terms['prefer']) | set(related.values())
    missing = keys - book['owners'].keys()
    require(not missing, f'В указателе нет разделов {sorted(missing)}')
    return dict(topics=terms['topics'], prefer=terms['prefer'], related=related)


def static_files():
    # Копируются только ресурсы оболочки. Черновики и временные файлы не попадут в dist.
    index = text(WEB / 'index.html')
    refs = set(re.findall(r'(?:href|src)="([^"#]+)"', index))
    names = {'.nojekyll', 'index.html', 'assets/favicon.svg', 'assets/fonts/fonts.css'}
    names.update(k for k in refs if re.fullmatch(r'(?:css/[a-z-]+\.css|js/[a-z-]+\.js)', k))
    for font in ('golos-text', 'jetbrains-mono'):
        names.add(f'assets/fonts/{font}-LICENSE.txt')
    for name in re.findall(r'url\(\./([^()]+)\)', text(WEB / 'assets/fonts/fonts.css')):
        require(re.fullmatch(r'[a-z0-9-]+\.woff2', name), name)
        names.add('assets/fonts/' + name)
    for mode in ('light', 'dark'):
        for n in range(1, 8):
            for kind in ('scene', 'icon'):
                folder = '' if n >= 6 or (n == 5 and kind == 'icon') else mode + '/'
                names.add(f'assets/map/{folder}{n:02d}-{kind}.svg')
    for tile in ('house', 'sky', 'lamp', 'shop', 'city'):
        names.add(f'assets/winter-city/{tile}.png')
    result = {}
    for name in sorted(names):
        path = WEB / name
        require(path.resolve().is_relative_to(WEB.resolve()) and path.is_file(), f'Нет файла web/{name}')
        result[name] = path.read_bytes() if path.suffix in ('.woff2', '.png') else text(path).encode()
    return result, refs


def generate():
    files, refs = static_files()
    winter = text(CONTENT / 'winter.js')
    book, examples = compile_book(winter)
    figures, plots = collect(ART, book, examples, data(ART / 'figures.json'), data(ART / 'plots.json'))
    files['data/winter.js'] = winter.encode()
    for name, payload in [('book', book), ('terms', vocabulary(book)), ('figures', figures), ('plots', plots)]:
        value = json.dumps(payload, ensure_ascii=False, separators=(',', ':'))
        var = 'BookData' if name == 'book' else 'Book' + name.title()
        files[f'data/{name}.js'] = f'window.{var}={value};\n'.encode()
    require(not (refs - files.keys()), f'Проверь ресурсы в index.html {sorted(refs - files.keys())}')
    return files


def write(files, check):
    # Не чистим дерево по переданному пути. Меняется только dist рядом с исходниками.
    require(DIST.resolve() == DIST and not DIST.is_symlink(), 'dist не должна быть ссылкой')
    require(not DIST.exists() or DIST.is_dir(), 'Путь dist занят файлом')
    paths = list(DIST.rglob('*'))
    folders = {p for key in files for p in Path(key).parents}
    for path in paths:
        require(not path.is_symlink() and path.resolve() == path, 'Ссылка в dist')
        require(path.is_file() or (path.is_dir() and path.relative_to(DIST) in folders),
                f'Неизвестный объект в dist {path.name}')
    existing = {p.relative_to(DIST).as_posix() for p in paths if p.is_file()}
    extra = existing - files.keys()
    require(not extra, f'В dist есть посторонние файлы. Перенеси их отдельно: {sorted(extra)}')
    changes = [k for k, v in files.items() if k not in existing or (DIST / k).read_bytes() != v]
    if check:
        require(not changes, f'Нужна пересборка: {changes}')
    elif changes:
        with tempfile.TemporaryDirectory(prefix='.book-build-', dir=ROOT) as tmp:
            stage, previous = Path(tmp) / 'next', ROOT / '.book-previous'
            require(not previous.exists() and not previous.is_symlink(),
                    'Осталась резервная папка .book-previous. Сначала проверь её содержимое.')
            for name, body in files.items():
                dest = stage / name
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(body)
            if DIST.exists():
                DIST.rename(previous)
            try:
                stage.rename(DIST)
            except OSError:
                if previous.exists():
                    previous.rename(DIST)
                raise
            # После успешной замены удаляем только проверенные части прежней сборки.
            if previous.exists():
                for name in existing:
                    (previous / name).unlink()
                for folder in sorted(folders, key=lambda p: -len(p.parts)):
                    if (previous / folder).is_dir():
                        (previous / folder).rmdir()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Сравнить готовую dist с исходниками без записи')
    try:
        options = parser.parse_args()
        output = generate()
        write(output, options.check)
        print(f'dist — файлов {len(output)}, объём {sum(map(len, output.values()))} байт')
    except (OSError, ValueError, KeyError, TypeError) as exc:
        sys.exit(f'Ошибка сборки: {exc}')
