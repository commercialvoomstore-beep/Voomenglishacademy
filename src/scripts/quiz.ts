// Test de niveau : une question à la fois, puis calcul du niveau à partir du score sur 20.
const quiz = document.querySelector<HTMLElement>('[data-quiz]');
if (quiz) {
  const thresholds: { min: number; level: string }[] = JSON.parse(document.getElementById('quiz-thresholds')!.textContent!);
  const step = (name: string) => quiz.querySelector<HTMLElement>(`[data-step="${name}"]`)!;
  const form = step('questions') as HTMLFormElement;
  const qs = Array.from(form.querySelectorAll<HTMLFieldSetElement>('.quiz-q'));
  const prev = form.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const nextLabel = next.querySelector('span')!;
  const counter = form.querySelector<HTMLElement>('[data-counter]')!;
  const bar = form.querySelector<HTMLElement>('[data-bar]')!;
  let i = 0;

  const answered = (q: HTMLFieldSetElement) => q.querySelector<HTMLInputElement>('input:checked');

  function render(focus = true) {
    qs.forEach((q, n) => q.classList.toggle('is-current', n === i));
    counter.textContent = `${i + 1} / ${qs.length}`;
    bar.style.width = `${(i / qs.length) * 100}%`;
    prev.disabled = i === 0;
    next.disabled = !answered(qs[i]);
    nextLabel.textContent = i === qs.length - 1 ? next.dataset.labelLast! : next.dataset.labelNext!;
    if (focus) (answered(qs[i]) ?? qs[i].querySelector('input'))?.focus();
  }

  function finish() {
    const score = qs.reduce((sum, q) => sum + (answered(q)?.value === q.dataset.answer ? 1 : 0), 0);
    const level = thresholds.find((t) => score >= t.min)!.level;
    form.hidden = true;
    const result = step('result');
    // Note sur 20 : une bonne réponse vaut un point (le test a 20 questions).
    result.querySelector('[data-score-value]')!.textContent = String(score);
    let courseTitle = '';
    result.querySelectorAll<HTMLElement>('[data-level-block]').forEach((block) => {
      const on = block.dataset.levelBlock === level;
      block.hidden = !on;
      if (!on) return;
      courseTitle = block.dataset.courseTitle!;
      const text = quiz!.dataset.waTemplate!.replace('{level}', level).replace('{score}', String(score));
      block.querySelector<HTMLAnchorElement>('[data-wa-result]')!.href += `?text=${encodeURIComponent(text)}`;
    });
    result.hidden = false;
    step('lead').hidden = false;
    // Le formulaire envoie aussi le niveau, le score et la formation conseillée.
    const lead = step('lead');
    lead.querySelector<HTMLInputElement>('[data-quiz-level]')!.value = level;
    lead.querySelector<HTMLInputElement>('[data-quiz-score]')!.value = `${score}/${qs.length}`;
    lead.querySelector<HTMLInputElement>('[data-quiz-course]')!.value = courseTitle;
    result.focus({ preventScroll: true });
    result.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  quiz.querySelector('[data-start]')!.addEventListener('click', () => {
    step('intro').hidden = true;
    form.hidden = false;
    render();
  });
  form.addEventListener('change', () => (next.disabled = !answered(qs[i])));
  prev.addEventListener('click', () => {
    if (i > 0) i--;
    render();
  });
  next.addEventListener('click', () => {
    if (!answered(qs[i])) return;
    if (i === qs.length - 1) return finish();
    i++;
    render();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  quiz.querySelector('[data-restart]')!.addEventListener('click', () => {
    form.reset();
    i = 0;
    step('result').hidden = true;
    step('lead').hidden = true;
    quiz.querySelectorAll<HTMLAnchorElement>('[data-wa-result]').forEach((a) => (a.href = a.href.split('?')[0]));
    form.hidden = false;
    render();
  });
}
