function renderBddTopic3(container, kind, selection) {
  const groups = kind === 'examen' ? bddTopic3Exams : bddTopic3Simulations;
  const index = Number(selection);
  if (!Number.isInteger(index) || index < 0 || index >= groups.length) {
    location.hash = `#bdd/${kind === 'examen' ? 'examenes' : 'simulacros'}`;
    return;
  }
  const group = groups[index];
  const storageKey = `bdd-tema3-${kind}-${index}`;
  let answers = {};
  try { answers = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { answers = {}; }
  let reviewed = false;
  const back = kind === 'examen' ? 'examenes' : 'simulacros';
  document.title = `BDD · Tema 3 · ${group.title}`;
  container.innerHTML = `<a class="back" href="#bdd/${back}">← Volver a BDD</a><div class="eyebrow">Segundo examen · Tema 3</div><h1>${group.title}</h1><p class="intro">25 afirmaciones de verdadero o falso. Cada acierto suma 0,4 puntos; cada error resta 0,4. Las preguntas en blanco no puntúan.</p><form id="bdd-exam"><div class="exam-toolbar"><span id="topic3-progress" role="status"></span><div><button type="submit">Corregir examen</button><button type="button" class="secondary" id="topic3-reset">Reiniciar</button></div></div><section id="topic3-result" class="exam-result" tabindex="-1" hidden></section><section class="question-group">${shuffleQuestions(group.questions).map((question, position) => `<fieldset class="exam-question" data-number="${question.number}"><legend><span class="question-number">${position + 1}.</span> ${escapeExamText(question.prompt)}</legend><div class="answer-options">${[true, false].map(value => `<label><input type="radio" name="q${question.number}" value="${value}" ${answers[question.number] === value ? 'checked' : ''}> ${value ? 'Verdadero' : 'Falso'}</label>`).join('')}<button type="button" class="clear-answer" data-clear="${question.number}">Dejar en blanco</button></div><p class="answer-feedback" hidden></p></fieldset>`).join('')}</section><button type="submit">Corregir examen</button></form>`;
  const form = container.querySelector('form');
  function update() {
    container.querySelector('#topic3-progress').textContent = `${group.questions.filter(q => typeof answers[q.number] === 'boolean').length} de 25 respondidas`;
    if (!reviewed) return;
    const correct = group.questions.filter(q => answers[q.number] === q.correct).length;
    const wrong = group.questions.filter(q => typeof answers[q.number] === 'boolean' && answers[q.number] !== q.correct).length;
    const score = ((correct - wrong) * 0.4).toFixed(1).replace('.', ',');
    const result = container.querySelector('#topic3-result');
    result.hidden = false;
    result.innerHTML = `<h2>Nota: ${score} / 10</h2><p>${correct} aciertos · ${wrong} errores · ${25 - correct - wrong} en blanco.</p>`;
    group.questions.forEach(q => {
      const field = form.querySelector(`[data-number="${q.number}"]`);
      const feedback = field.querySelector('.answer-feedback');
      field.classList.remove('correct', 'incorrect', 'pending');
      field.classList.add(typeof answers[q.number] !== 'boolean' ? 'pending' : answers[q.number] === q.correct ? 'correct' : 'incorrect');
      feedback.hidden = false;
      feedback.textContent = `${answers[q.number] === q.correct ? 'Correcta.' : typeof answers[q.number] !== 'boolean' ? 'Sin responder.' : 'Incorrecta.'} Respuesta correcta: ${q.correct ? 'Verdadero' : 'Falso'}.${q.explanation ? ' ' + q.explanation : ''}`;
    });
  }
  form.addEventListener('change', event => {
    if (event.target.type !== 'radio') return;
    answers[Number(event.target.name.slice(1))] = event.target.value === 'true';
    try { localStorage.setItem(storageKey, JSON.stringify(answers)); } catch {}
    update();
  });
  form.addEventListener('click', event => {
    const number = event.target.dataset.clear;
    if (!number) return;
    delete answers[number];
    form.querySelectorAll(`input[name="q${number}"]`).forEach(input => input.checked = false);
    try { localStorage.setItem(storageKey, JSON.stringify(answers)); } catch {}
    update();
  });
  form.addEventListener('submit', event => { event.preventDefault(); reviewed = true; update(); container.querySelector('#topic3-result').focus(); });
  container.querySelector('#topic3-reset').addEventListener('click', () => {
    if (Object.keys(answers).length && !confirm('¿Borrar las respuestas de este examen?')) return;
    try { localStorage.removeItem(storageKey); } catch {}
    renderBddTopic3(container, kind, selection);
  });
  update();
}
