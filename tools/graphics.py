"""Оформление встраиваемых SVG, смысловых схем и результатов Turtle."""
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from markup import require

# В исходниках обычные краски. В браузере подставляются цвета текущей темы.
PAINT = {
    '#252947':'ink', '#5A607B':'muted', '#FFFFFF':'bg', '#F6F7FE':'surface',
    '#D8D7EF':'line', '#4D27AB':'accent', '#007661':'teal', '#21409C':'blue',
    '#9F3F00':'orange', '#AC283E':'red', '#F0E9FF':'soft', '#BBF7E8':'green-soft',
    '#DEECFF':'blue-soft', '#FFF2C9':'orange-soft', '#FFE0E2':'red-soft'
}
LEAD_COLORS = {
    '#FFFFFF':'paper', '#D8D7EF':'stitch', '#DEECFF':'glass', '#DCD0FF':'key',
    '#FFE0E2':'blush', '#BBF7E8':'foam', '#FFF2C9':'sand',
    '#1D4699':'blue', '#2B5FDE':'art-line'
}

class Caption(HTMLParser):
    """Разрешённые элементы текстовых врезок, без произвольных ссылок и стилей."""
    def handle_starttag(self, tag, attrs):
        require(tag in {'div', 'em', 'strong', 'mark', 'small', 'b', 'span', 'code'}
                and all(k in {'class', 'aria-hidden'} for k, _ in attrs),
                'Неизвестная разметка в подписи: ' + tag)


def image(path, scheme=None):
    s = path.read_text(encoding='utf-8-sig')
    root = ET.fromstring(s)
    require(root.tag == '{http://www.w3.org/2000/svg}svg' and root.get('viewBox'), path)
    for el in root.iter():
        require(el.tag.split('}')[-1] in {'svg','title','g','path','rect','circle','ellipse',
                                        'text','polyline','polygon'}, path)
        for key, value in el.attrib.items():
            require(not re.search(r'^on|href$|^style$', key, re.I)
                    and not re.search(r'url\s*\(', value, re.I), path)
    if scheme is None:
        return ''.join(line.strip() for line in s.splitlines())
    require(root.find('{*}title') is not None, path)
    s=re.sub(r'>\s+<','><',s.strip())
    for color,name in scheme.items():
        s=s.replace('="'+color+'"','="var(--'+name+','+color+')"')
    s=s.replace('font-family="Golos Text, Arial, sans-serif"','style="font-family:var(--font)"')
    s=s.replace('font-family="JetBrains Mono, Consolas, monospace"','style="font-family:var(--mono)"')
    return s.replace('<svg ','<svg aria-hidden="true" focusable="false" ',1)


def collect(art, book, examples, figures, plots):
    lead = {p.stem:image(p, LEAD_COLORS) for p in sorted((art/'lessons').glob('*.svg'))}
    require(set(lead) <= set(book['pages']), 'Есть обложка без статьи')
    sections = {s['id']:s['blocks'] for p in book['pages'].values() for s in p['sections']}
    diagrams, drawings, used = {}, {}, set()

    def graphic(name, scheme):
        require(re.fullmatch(r'[a-z0-9-]+\.svg', name), name)
        used.add(name)
        return image(art/'figures'/name, scheme)

    def by_example(key):
        require(key in examples, 'Не найден пример для рисунка ' + key)
        return book['owners'][examples[key]]

    for spec in figures:
        at = spec['at']
        if at.startswith('example-'):
            page = by_example(at.removeprefix('example-'))
            require('after' not in spec, at)
        else:
            require(at in sections, 'Не найден раздел для схемы ' + at)
            page = book['owners'][at]
            pos = spec.get('after', 'end')
            require(pos == 'end' or isinstance(pos, int) and 0 <= pos <= len(sections[at]), at)
        require(spec['title'] and bool(spec.get('svg')) != bool(spec.get('markup')), at)
        for key in ('markup', 'note'):
            parser = Caption()
            parser.feed(spec.get(key, ''))
            parser.close()
        for key in ('svg', 'small'):
            if spec.get(key):
                require(spec.get('alt'), 'Нет описания схемы ' + at)
                spec[key] = graphic(spec[key], PAINT)
        if spec.get('markup'):
            spec['markup'] = re.sub(r'\{svg:([a-z0-9-]+\.svg)\}',
                                    lambda m: graphic(m[1], LEAD_COLORS), spec['markup'])
            require('{svg:' not in spec['markup'], at)
        diagrams.setdefault(page, []).append(spec)
    require(used == {p.name for p in (art/'figures').glob('*.svg')}, 'Схема без привязки')
    require(set(plots) == {p.stem for p in (art/'plots').glob('*.svg')}, 'Проверь art/plots.json')
    for key, spec in plots.items():
        page = by_example(key)
        require(spec['alt'] and spec['title'], key)
        Caption().feed(spec.get('note', ''))
        drawings.setdefault(page, []).append(dict(
            at='example-'+key, title=spec['title'], svg=image(art/'plots'/(key+'.svg')),
            alt=spec['alt'], type='drawing', note=spec.get('note', '')))
    return dict(lead=lead, diagrams=diagrams), drawings
