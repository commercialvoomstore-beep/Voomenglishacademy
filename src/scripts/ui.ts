// Comportements communs à toutes les pages : menu mobile, ombre de l'en-tête, diaporama, retour en haut, carrousel.

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector<HTMLElement>('[data-header]');
const toTop = document.querySelector<HTMLButtonElement>('[data-to-top]');

const onScroll = () => {
  header?.classList.toggle('is-scrolled', scrollY > 8);
  toTop?.classList.toggle('is-visible', scrollY > 600);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const nav = document.getElementById('menu-principal');
function setMenu(open: boolean) {
  nav?.classList.toggle('is-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
}
toggle?.addEventListener('click', () => setMenu(!nav?.classList.contains('is-open')));
nav?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) {
    setMenu(false);
    toggle?.focus();
  }
});
matchMedia('(min-width: 992px)').addEventListener('change', (e) => e.matches && setMenu(false));

// Diaporama d'accueil : change de texte toutes les 6 secondes, s'arrête au survol et au focus.
const hero = document.querySelector<HTMLElement>('[data-hero]');
if (hero) {
  const slides = Array.from(hero.querySelectorAll<HTMLElement>('.hero__slide'));
  const dots = Array.from(hero.querySelectorAll<HTMLButtonElement>('.hero__dot'));
  let index = 0;
  let timer: number | undefined;
  const show = (i: number) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === index)));
  };
  const stop = () => clearInterval(timer);
  const play = () => {
    stop();
    if (!reduceMotion) timer = window.setInterval(() => show(index + 1), 6000);
  };
  dots.forEach((d, k) => d.addEventListener('click', () => { show(k); play(); }));
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', play);
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', play);
  play();
}

document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector<HTMLElement>('.carousel-track')!;
  const slides = Array.from(track.children) as HTMLElement[];
  const dots = carousel.querySelector<HTMLElement>('.carousel-dots')!;
  const label = carousel.dataset.dotLabel || 'Slide';

  const buttons = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `${label} ${i + 1}`);
    b.addEventListener('click', () => go(i));
    dots.append(b);
    return b;
  });

  const current = () => {
    const x = track.scrollLeft;
    let best = 0;
    slides.forEach((s, i) => {
      if (Math.abs(s.offsetLeft - track.offsetLeft - x) < Math.abs(slides[best].offsetLeft - track.offsetLeft - x)) best = i;
    });
    return best;
  };
  const go = (i: number) => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  const sync = () => {
    const c = current();
    buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === c)));
  };

  carousel.querySelector('[data-prev]')?.addEventListener('click', () => go(current() - 1));
  carousel.querySelector('[data-next]')?.addEventListener('click', () => go(current() + 1));
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  sync();
});
