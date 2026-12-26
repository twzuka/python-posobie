// Общие элементы трёх уроков Turtle. Кнопки, поиск и тесты обслуживает app.js.
const turtleLesson = (() => {
  const list = items => items.map(item => `<li>${item}</li>`).join('');
  const code = source => `<div class="cb"><pre>${source.replaceAll('&','&amp;').replaceAll('<','&lt;')}</pre></div>`;
  const svg = (label, body, view = '0 0 320 180') =>
    `<svg role="img" aria-label="${label}" viewBox="${view}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  function trace(number, title, source, start, steps, frames) {
    const data = {code:source.split('\n'), start, steps, frames};
    return `<div class="wide" id="ch${number}-trace" data-old="ch${number}-stepper" data-s><div class="stepper">
      <div class="st-top"><h3>${title}</h3><span class="st-badge">Разбор по шагам</span></div>
      <div class="st-body">
        <div class="st-code"></div>
        <div class="st-side">
          <div class="st-out"></div>
          <div><h4>Переменные</h4><div class="st-vars-box"></div></div>
          <div><h4>Что сейчас происходит</h4><p class="st-note" aria-live="polite"></p></div>
        </div>
      </div>
      <div class="st-ctrl"><button class="btn" type="button">◀ Назад</button><button class="btn main" type="button">Шаг ▶</button><button class="btn" type="button">↺ Сначала</button><span class="st-count"></span></div>
      <script type="application/json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>
    </div></div>`;
  }

  function lesson({number, title, intro, goals, body, errors, quiz, summary}) {
    document.write(`<section class="sec turtle" id="ch${number}" data-c="${number}">
      <div class="sec-head" id="ch${number}-part-0">
        <div class="sec-num">${number}</div>
        <div><span class="code">Глава ${number} · Модуль 4, урок ${number-13}</span>
          <h2>Turtle. ${title}</h2><p>${intro}</p></div>
      </div>
      <ul class="goals nos">${list(goals)}</ul>
      <div class="grid">
        ${body}
        <div class="card wide" id="ch${number}-errors" data-old="ch${number}-err-item" data-s><h3>Частые ошибки</h3>
          <div class="errs" data-fixes="${errors}"></div>
        </div>
        <div class="wide" data-quizset id="ch${number}-quiz" data-old="ch${number}-data-quizset" data-s>
          <div class="card"><h3>Проверь себя</h3><div class="score"><span></span><div class="bar-p"><i></i></div><button class="btn again" type="button">Пройти заново</button></div></div>
          <div class="grid">${quiz.map(([question, options, answer, why]) => `
            <div class="quiz" data-answer="${answer}"><p class="q">${question}</p>
              <div class="opts">${options.map((option, i) => `<button type="button" data-k="${i}">${option}</button>`).join('')}</div>
              <div class="why"><b></b>${why}</div></div>`).join('')}
          </div>
        </div>
        <div class="card sum wide" id="ch${number}-summary" data-old="ch${number}-sum" data-s><h3>Коротко о главе</h3><ul>${list(summary)}</ul></div>
      </div>
      <div class="end nos"><p>Разобрался со всем в этой главе?</p><button class="btn donebtn" data-ch="${number}" type="button"></button></div>
    </section>`);
  }
  return {lesson, code, svg, trace};
})();
