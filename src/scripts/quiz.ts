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
  const result = step('result');
  const list = result.querySelector<HTMLElement>('[data-review-list]')!;
  const filters = Array.from(result.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;

  const answered = (q: HTMLFieldSetElement) => q.querySelector<HTMLInputElement>('input:checked');

  function render(focus = true) {
    qs.forEach((q, n) => q.classList.toggle('is-current', n === i));
    counter.textContent = `${i + 1} / ${qs.length}`;
    bar.style.width = `${(i / qs.length) * 100}%`;
    prev.disabled = i === 0;
    next.disabled = !answered(qs[i]);
    nextLabel.textContent = i === qs.length - 1 ? next.dataset.labelLast! : next.dataset.labelNext!;
    if (!focus) return;
    // Sur téléphone, l'en-tête fixe peut cacher la question, ou les boutons sont sous l'écran : on remonte au début du formulaire.
    const box = form.getBoundingClientRect();
    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
    if (box.top < headerBottom || box.bottom > innerHeight) form.scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
    (answered(qs[i]) ?? qs[i].querySelector('input'))?.focus({ preventScroll: true });
  }

  // « errors » montre seulement les erreurs et les « je ne sais pas », « all » montre les 20 questions.
  function setFilter(name: string) {
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === name)));
    list.classList.toggle('show-errors', name === 'errors');
  }

  // La note monte de 0 à la note finale, et l'anneau se remplit en même temps.
  function animateScore(score: number) {
    const ring = result.querySelector<HTMLElement>('[data-score-ring]')!;
    const out = result.querySelector<HTMLElement>('[data-score-anim]')!;
    const show = (v: number) => {
      out.textContent = String(Math.round(v));
      ring.style.setProperty('--p', String((v / qs.length) * 100));
    };
    if (reduceMotion()) return show(score);
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min((now - start) / 1000, 1);
      show(score * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(tick);
    };
    show(0);
    requestAnimationFrame(tick);
  }

  function finish() {
    // status : 1 = bonne réponse, 0 = erreur, -1 = « je ne sais pas ».
    const status = qs.map((q) => {
      const v = answered(q)!.value;
      return v === q.dataset.answer ? 1 : v === '-1' ? -1 : 0;
    });
    const score = status.filter((st) => st === 1).length;
    const level = thresholds.find((t) => score >= t.min)!.level;
    let streak = 0;
    let run = 0;
    status.forEach((st) => {
      run = st === 1 ? run + 1 : 0;
      streak = Math.max(streak, run);
    });
    form.hidden = true;
    // Note sur 20 : une bonne réponse vaut un point (le test a 20 questions).
    result.querySelector('[data-score-value]')!.textContent = String(score);
    const stats: Record<string, number> = { good: score, wrong: status.filter((st) => st === 0).length, unknown: status.filter((st) => st === -1).length, streak };
    result.querySelectorAll<HTMLElement>('[data-stat]').forEach((el) => (el.textContent = String(stats[el.dataset.stat!])));

    // Profil : nombre de bonnes réponses pour chaque niveau.
    result.querySelectorAll<HTMLElement>('[data-profile]').forEach((row) => {
      const ofLevel = qs.map((q, n) => (q.dataset.level === row.dataset.profile ? status[n] : null)).filter((st) => st !== null);
      const good = ofLevel.filter((st) => st === 1).length;
      row.querySelector('[data-profile-score]')!.textContent = String(good);
      row.querySelector<HTMLElement>('[data-profile-bar]')!.style.width = '0';
      row.dataset.width = `${(good / ofLevel.length) * 100}%`;
    });

    // Correction : état de chaque question, réponse donnée et points de grammaire à revoir.
    const chips = result.querySelector<HTMLElement>('[data-review-chips]')!;
    chips.replaceChildren();
    list.querySelectorAll<HTMLElement>('[data-review]').forEach((item) => {
      const n = Number(item.dataset.review);
      const st = status[n];
      const key = st === 1 ? 'good' : st === 0 ? 'wrong' : 'unknown';
      item.classList.remove('is-good', 'is-wrong', 'is-unknown');
      item.classList.add(`is-${key}`);
      item.querySelector('[data-review-status]')!.textContent = list.dataset[`label${key[0].toUpperCase()}${key.slice(1)}`]!;
      const yours = item.querySelector<HTMLElement>('[data-review-yours]')!;
      const label = answered(qs[n])!.nextElementSibling!;
      yours.textContent = label.textContent;
      if (label.hasAttribute('lang')) yours.lang = 'en';
      else yours.removeAttribute('lang');
      if (st !== 1) {
        const a = document.createElement('a');
        a.href = `#${item.id}`;
        a.textContent = item.dataset.topic!;
        const li = document.createElement('li');
        li.append(a);
        chips.append(li);
      }
    });
    const misses = qs.length - score;
    result.querySelector('[data-count-errors]')!.textContent = String(misses);
    result.querySelector<HTMLElement>('[data-review-focus]')!.hidden = misses === 0;
    result.querySelector<HTMLElement>('[data-review-perfect]')!.hidden = misses > 0;
    filters[0].hidden = misses === 0;
    setFilter(misses === 0 ? 'all' : 'errors');

    let courseTitle = '';
    result.querySelectorAll<HTMLElement>('[data-level-block]').forEach((block) => {
      const on = block.dataset.levelBlock === level;
      block.hidden = !on;
      if (!on) return;
      courseTitle = block.dataset.courseTitle!;
      result.querySelector('[data-cheer]')!.textContent = block.dataset.cheer!;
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
    // Lecture de la mise en page entre la largeur 0 et la largeur finale : sans elle, les barres ne s'animent pas.
    void result.offsetWidth;
    result.querySelectorAll<HTMLElement>('[data-profile]').forEach((row) => (row.querySelector<HTMLElement>('[data-profile-bar]')!.style.width = row.dataset.width!));
    animateScore(score);
    result.focus({ preventScroll: true });
    result.scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  filters.forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter!)));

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
