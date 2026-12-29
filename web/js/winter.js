/* The original winter project, mounted in the same reader as the core chapters. */
(() => {
  'use strict';

  const {stages, render} = window.WinterData;
  const chapter = 'Новогодний город';
  const sections = [
    ['ch17-part-1', 'Пример проекта'],
    ['city-map', 'Ментальная карта'],
    ['city-module', 'Модуль city'],
    ['city-objects', 'Фонарь, магазин, ёлка и подарок'],
    ['city-main', 'Основная программа'],
    ['city-run', 'Запуск на компьютере'],
    ['city-test', 'Проверка и публикация'],
    ['city-review', 'Взаимопроверка'],
    ['city-github', 'Репозиторий'],
    ['ch17-part-9', 'Проверь себя'],
    ['ch17-part-10', 'Новогодняя выставка'],
    ['city-solution', 'Готовый код']
  ].map(([id, title]) => ({id, title}));

  // All content, including hidden examples, can be indexed offline or in Node.
  // This is only the known, hash-checked template, never arbitrary markup.
  function records() {
    const source = render((code, label) =>
      '\n' + label + '\n' + code.replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '\n');
    const items = [{id: 'ch17', title: chapter}, ...sections].map(({id,title}) =>
      ({id, title, chapter, body: '', kind: 'winter'}));
    const offsets = [0, ...sections.map(({id}) =>
      source.lastIndexOf('<', source.indexOf('id="' + id + '"'))), source.length];
    items.forEach((item, i) => {
      const prose = source.slice(offsets[i], offsets[i+1]).replace(/<[^>]*>/g, ' ');
      const extra = item.id === 'ch17-part-1' ? stages.flatMap(s => [s.alt,s.note,...s.calls]) : [];
      item.body = [prose, ...extra].join(' ').replaceAll('&lt;', '<').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim();
    });
    return items;
  }

  function bindStages(host, signal) {
    const example = host.querySelector('.win-city-example');
    const image = example.querySelector('img');
    const calls = example.querySelector('.win-city-calls');
    const note = example.querySelector('.win-city-note');
    const buttons = [...example.querySelectorAll('.win-city-buttons button')];

    function show(index) {
      const stage = stages[index];
      const path = 'assets/winter-city/' + stage.image + '.png';
      if (image.getAttribute('src') !== path) image.src = path;
      image.alt = stage.alt;
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      calls.textContent = stage.calls.join('\n');
      note.textContent = stage.note;
    }
    buttons.forEach((button, i) => {
      button.addEventListener('click', () => show(i), {signal});
      button.addEventListener('keydown', event => {
        if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
        const end = buttons.length - 1;
        const next = {ArrowLeft: i ? i-1 : end, ArrowRight: i === end ? 0 : i+1, Home: 0, End: end}[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        buttons[next].focus();
        show(next);
      }, {signal});
    });
    show(stages.length - 1);
  }

  // Preserve all six optional checks and their original feedback. No answer
  // is persisted or used to change the reader's position or available pages.
  function bindQuestions(host, signal) {
    const questions = [...host.querySelectorAll('.win-quiz')];
    const retry = host.querySelector('.win-again');
    const score = host.querySelector('.win-score span');
    // Keep replay immediately after the last question, also on small screens.
    retry.closest('[data-quizset]').append(retry.parentElement);
    let correct = 0;
    questions.forEach((question, i) => {
      const text = question.querySelector('.win-q');
      const why = question.querySelector('.win-why');
      const group = question.querySelector('.win-opts');
      const choices = [...group.children];
      text.id = 'win-question-' + i;
      why.id = 'win-answer-' + i;
      group.setAttribute('role', 'group');
      group.setAttribute('aria-labelledby', text.id);
      why.setAttribute('role', 'status');
      why.setAttribute('aria-atomic', 'true');
      for (const button of choices) {
        button.addEventListener('click', () => {
          if (!why.hidden) return;
          const right = button.dataset.k === question.dataset.answer;
          const answer = choices.find(choice => choice.dataset.k === question.dataset.answer);
          if (right) correct++;
          for (const choice of choices) {
            choice.setAttribute('aria-disabled', 'true');
            if (choice.dataset.k === question.dataset.answer) {
              choice.classList.add('win-right');
              choice.setAttribute('aria-label', choice.textContent + ' — верный ответ');
            } else if (choice === button) {
              choice.classList.add('win-wrong');
              choice.setAttribute('aria-label', choice.textContent + ' — твой ответ. Верный ответ — ' + answer.textContent);
            }
            if (choice !== button) choice.tabIndex = -1;
          }
          why.hidden = false;
          why.querySelector('b').textContent = right ? 'Верно! ' : 'Не совсем. ';
          button.setAttribute('aria-describedby', why.id);
          retry.disabled = false;
          score.textContent = 'Верно: ' + correct + ' из ' + questions.length;
        }, {signal});
      }
    });
    retry.addEventListener('click', () => {
      correct = 0;
      score.textContent = '';
      retry.disabled = true;
      for (const question of questions) {
        question.querySelector('.win-why').hidden = true;
        for (const button of question.querySelectorAll('button')) {
          button.classList.remove('win-right', 'win-wrong');
          for (const attr of ['aria-label', 'aria-disabled', 'aria-describedby', 'tabindex']) button.removeAttribute(attr);
        }
      }
      questions[0].querySelector('button').focus();
    }, {signal});
  }

  function mount(host, {codeBlock}) {
    const controller = new AbortController();
    host.innerHTML = render(codeBlock);
    // The explanations for the first working scene stay visible on entry.
    // Optional objects, troubleshooting and both full files are on demand.
    const hints = host.querySelectorAll('#city-module > details');
    for (const hint of [...hints].slice(0, 5)) hint.open = true;
    // The long source file has a bounded height. Make scrolling it possible
    // from the keyboard even in browsers that skip overflowing elements.
    for (const pre of host.querySelectorAll('#city-solution details pre')) {
      pre.tabIndex = 0;
      pre.setAttribute('role', 'region');
      pre.setAttribute('aria-label', pre.closest('details').querySelector('summary').textContent);
    }
    bindStages(host, controller.signal);
    bindQuestions(host, controller.signal);
    return () => controller.abort();
  }

  window.WinterBook = Object.freeze({sections, records, mount});
})();
