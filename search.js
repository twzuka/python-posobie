// Короткие имена команд и знакомые ученику описания неполадок.
const handbookSearch = (() => {
  const aliases = {
    'fix-zero':['деление на ноль','деление на 0','делить на ноль','делю на ноль','делить на 0','нулевой делитель'],
    'fix-loop':['вечный цикл','цикл не заканчивается','цикл не останавливается','бесконечный цикл','зависает программа','зависла программа'],
    'fix-skip':['почему не работает цикл','цикл не работает','цикл не запускается','цикл пропускается','не выполняется цикл'],
    'fix-string':['забыл кавычку','забыл кавычки','не закрыл кавычки','нет кавычки','забыла кавычку','не хватает кавычек'],
    'fix-quotes':['неправильные кавычки','кавычки елочки'],
    'fix-name':['не видит переменную','переменная не определена','не знает имя','ошибка в имени'],
    'fix-indent':['ошибка отступа','нет отступа','забыл отступ','отступы'],
    'fix-bracket':['забыл скобку','нет скобки','скобки не закрыты'],
    'fix-syntax':['нет двоеточия','забыл двоеточие'],
    'fix-compare':['сравнение строки и числа','строка вместо числа'],
    'fix-index':['нет символа','выход за границы строки','индекс вне диапазона'],
    'fix-pen':['черепашка не рисует','черепаха не рисует','нет линии'],
    'fix-close':['закрылось окно','пропадает окно','окно исчезает'],
    'fix-tkinter':['черепашка не запускается','окно не открывается','черепашка не открывается'],
    'fix-notfound':['модуль не найден','не видит модуль','не работает импорт'],
    'words-print':['не выводится текст','вывод текста','напечатать','как вывести текст'],
    'words-input':['ввод с клавиатуры','ввод данных'],
    'words-range':['диапазон чисел','повторить несколько раз'],
    'words-counter':['счетчик'],
    'words-while':['цикл','цикл с условием'],
    'words-len':['длина строки','сколько символов'],
    'words-find':['найти слово','поиск в строке'],
    'words-randint':['случайное число','кубик'],
    'keys-run':['как запустить','запуск программы','запустить файл','ничего не выводится']
  };
  function rank({title,key,node},q) {
    const id=node.id;
    const synonyms=aliases[id]||[];
    if(title===q || synonyms.includes(q) || (id==='fix-name' && q==='nameerror')) return 0;
    if(id==='fix-tkinter' && q.includes('tkinter')) return .1;
    const error=q.match(/\b[a-z]+error\b/);
    if(error && id.startsWith('fix-') && title.includes(error[0])){
      if(title.startsWith(q)||q.includes(title)) return .1;
      if(id==='fix-name'&&error[0]==='nameerror') return .35;
      const words=q.split(/\W+/).filter(w=>w.length>2);
      return 1-Math.min(.6,words.filter(w=>title.includes(w)).length/12);
    }
    const command=/^[a-z_]+$/.test(q);
    if(command){
      // «range» в сообщении «index out of range» не является вызовом range().
      if(id.startsWith('words-') && title.split(/\s+/).includes(q)) return .2;
      if(node.id.endsWith('-'+q) && node.closest('[data-c]')) return .4;
      if(title.split(/\s+/).includes(q) && !id.startsWith('fix-')) return 1;
      if(key.split(/[^a-z_]+/).includes(q)) return id.startsWith('fix-')?4:3;
      return title.startsWith(q)?2:Infinity;
    }
    if(title.startsWith(q)) return 1;
    if(title.includes(q)) return 2;
    if(key.includes(q)) return 3;
    if(synonyms.some(s=>s.includes(q))) return 3.5;
    const parts=q.split(' ').filter(w=>!['почему','как','мне','если','что','в','на'].includes(w));
    if(!parts.length) return Infinity;
    if(parts.every(word=>key.includes(word))) return 5;
    if(synonyms.some(s=>parts.every(w=>s.includes(w)))) return 4;
    return Infinity;
  }

  // Никогда не вставляем строку запроса как HTML и не разбиваем копируемый код.
  function emphasize(element,text,query,short=false) {
    const needle=query.trim().replace(/\(\s*\)/g,'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[ёе]/gi,'[её]');
    const re=needle?new RegExp(needle,'ig'):null;
    const from=short && re ? Math.max(0,text.search(re)-38):0;
    const slice=short?text.slice(from,from+120):text;
    element.textContent=from?'…':'';
    let pos=0;
    if(re) for(const match of slice.matchAll(re)){
      const mark=document.createElement('mark');
      mark.textContent=match[0];
      element.append(slice.slice(pos,match.index),mark);
      pos=match.index+match[0].length;
    }
    element.append(slice.slice(pos),from+slice.length<text.length?'…':'');
  }
  return {rank,emphasize};
})();
