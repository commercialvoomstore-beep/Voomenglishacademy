(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* En-tête et bouton « retour en haut » */
  const header = $('.site-header');
  const toTop = $('.back-to-top');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
    toTop.classList.toggle('is-visible', window.scrollY > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* Menu mobile */
  const navToggle = $('.nav-toggle');
  const nav = $('#menu-principal');
  const setNav = (open) => {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    $('use', navToggle).setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  navToggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a, button')) setNav(false); });

  /* Slider d'accueil */
  const hero = $('.hero');
  const slides = $$('.hero__slide');
  const dots = $$('.hero__dot');
  let slide = 0;
  let heroTimer;
  const showSlide = (i) => {
    slide = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === slide));
    dots.forEach((d, k) => {
      d.classList.toggle('is-active', k === slide);
      d.setAttribute('aria-selected', String(k === slide));
    });
  };
  const playHero = () => {
    clearInterval(heroTimer);
    if (!reduceMotion) heroTimer = setInterval(() => showSlide(slide + 1), 6000);
  };
  dots.forEach((d, k) => d.addEventListener('click', () => { showSlide(k); playHero(); }));
  hero.addEventListener('mouseenter', () => clearInterval(heroTimer));
  hero.addEventListener('mouseleave', playHero);
  hero.addEventListener('focusin', () => clearInterval(heroTimer));
  showSlide(0);
  playHero();

  /* Compteurs « Pourquoi nous choisir » */
  const countUp = (el) => {
    const end = Number(el.dataset.count);
    if (reduceMotion) { el.textContent = end; return; }
    let start;
    const step = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 1600, 1);
      el.textContent = Math.round(end * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      countUp(entry.target);
      io.unobserve(entry.target);
    }), { threshold: 0.6 });
    $$('[data-count]').forEach((el) => { el.textContent = '0'; io.observe(el); });
  }

  /* Témoignages */
  const tSection = $('.testimonials');
  const tViewport = $('.testimonials__viewport');
  const tTrack = $('.testimonials__track');
  const tItems = $$('.testimonial');
  const avatars = $$('.avatar');
  const TEXT_LIMIT = 200;
  let tIndex = 0;
  let tTimer;

  const centerTestimonial = () => {
    const item = tItems[tIndex];
    const offset = tViewport.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2);
    tTrack.style.transform = `translateX(${offset}px)`;
  };
  const showTestimonial = (i) => {
    tIndex = (i + tItems.length) % tItems.length;
    tItems.forEach((item, k) => {
      item.classList.toggle('is-active', k === tIndex);
      item.inert = k !== tIndex;
    });
    avatars.forEach((a, k) => {
      a.classList.toggle('is-active', k === tIndex);
      a.setAttribute('aria-selected', String(k === tIndex));
    });
    centerTestimonial();
  };
  const playTestimonials = () => {
    clearInterval(tTimer);
    if (!reduceMotion) tTimer = setInterval(() => showTestimonial(tIndex + 1), 7000);
  };

  tItems.forEach((item) => {
    const quote = $('.testimonial__text', item);
    const full = quote.textContent.trim();
    if (full.length <= TEXT_LIMIT) return;
    const short = `${full.slice(0, full.lastIndexOf(' ', TEXT_LIMIT))}…`;
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'testimonial__more';
    more.textContent = 'Lire la suite';
    more.addEventListener('click', () => {
      quote.textContent = full;
      clearInterval(tTimer);
      requestAnimationFrame(centerTestimonial);
    });
    quote.textContent = `${short} `;
    quote.append(more);
  });

  avatars.forEach((a, k) => a.addEventListener('click', () => { showTestimonial(k); playTestimonials(); }));
  tSection.addEventListener('mouseenter', () => clearInterval(tTimer));
  tSection.addEventListener('mouseleave', playTestimonials);

  let touchX = null;
  tViewport.addEventListener('pointerdown', (e) => { touchX = e.clientX; });
  tViewport.addEventListener('pointerup', (e) => {
    if (touchX === null) return;
    const dx = e.clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 40) return;
    showTestimonial(tIndex + (dx < 0 ? 1 : -1));
    playTestimonials();
  });
  window.addEventListener('resize', centerTestimonial);
  showTestimonial(0);
  playTestimonials();

  /* Fenêtres (connexion, inscription, mot de passe oublié, vidéo) */
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), select:not([disabled])';
  let openModal = null;
  let lastFocus = null;

  const resetForms = (modal) => {
    $$('.form-status', modal).forEach((s) => { s.textContent = ''; s.className = 'form-status'; });
    $$('[aria-invalid="true"]', modal).forEach((el) => el.setAttribute('aria-invalid', 'false'));
    $$('.phone.is-invalid', modal).forEach((el) => el.classList.remove('is-invalid'));
  };

  const closeModal = (restoreFocus = true) => {
    if (!openModal) return;
    const modal = openModal;
    modal.hidden = true;
    resetForms(modal);
    if (modal.id === 'modal-video') {
      $('.video-frame', modal).innerHTML = '<p class="video-frame__empty">La vidéo de présentation arrive bientôt.</p>';
    }
    openModal = null;
    if (restoreFocus) {
      document.body.classList.remove('is-locked');
      lastFocus?.focus();
    }
  };

  const openModalByName = (name) => {
    const modal = $(`#modal-${name}`);
    if (!modal) return;
    if (openModal) closeModal(false);
    else lastFocus = document.activeElement;

    if (name === 'video' && modal.dataset.video) {
      const iframe = document.createElement('iframe');
      iframe.src = modal.dataset.video;
      iframe.title = 'Vidéo de présentation';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
      iframe.allowFullscreen = true;
      $('.video-frame', modal).replaceChildren(iframe);
    }

    modal.hidden = false;
    openModal = modal;
    document.body.classList.add('is-locked');
    const first = $('input:not([type="checkbox"]):not([type="hidden"]), select', modal) || $('.modal__close', modal);
    first.focus();
  };

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-modal-open]');
    if (opener) {
      e.preventDefault();
      openModalByName(opener.dataset.modalOpen);
      return;
    }
    if (e.target.closest('[data-modal-close]')) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!openModal) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setNav(false);
      return;
    }
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    const items = $$(FOCUSABLE, openModal).filter((el) => el.offsetParent !== null);
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* Indicatif téléphonique */
  $$('.phone').forEach((phone) => {
    const btn = $('.phone__country', phone);
    const list = $('.phone__list', phone);
    const input = $('input[type="tel"]', phone);
    const code = $('input[name="indicatif"]', phone);
    const options = $$('[role="option"]', list);
    let focused = 0;

    const highlight = () => options.forEach((o, k) => o.classList.toggle('is-focused', k === focused));
    const setOpen = (open) => {
      list.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (!open) return;
      focused = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));
      highlight();
    };
    const choose = (option) => {
      options.forEach((o) => o.setAttribute('aria-selected', String(o === option)));
      $('.flag', btn).dataset.flag = option.dataset.flag;
      $('.phone__code', btn).textContent = option.dataset.code;
      code.value = option.dataset.code;
      input.placeholder = option.dataset.example;
      setOpen(false);
      input.focus();
    };

    btn.addEventListener('click', () => setOpen(list.hidden));
    btn.addEventListener('keydown', (e) => {
      if (list.hidden) {
        if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); }
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        focused = (focused + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
        highlight();
        options[focused].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        choose(options[focused]);
      } else if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    });
    options.forEach((o) => o.addEventListener('click', () => choose(o)));
    document.addEventListener('click', (e) => { if (!phone.contains(e.target)) setOpen(false); });
  });

  /* Formulaires */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^[0-9 .-]{6,20}$/;

  const validate = (form) => {
    const errors = [];
    const mark = (el, ok, message) => {
      el.setAttribute('aria-invalid', String(!ok));
      el.closest('.phone')?.classList.toggle('is-invalid', !ok);
      if (!ok) errors.push({ el, message });
    };

    $$('input, select', form).forEach((el) => {
      if (el.type === 'checkbox' || el.type === 'hidden') return;
      const value = el.value.trim();
      if (el.required && !value) { mark(el, false, 'Veuillez remplir tous les champs.'); return; }
      if (el.type === 'email') { mark(el, EMAIL_RE.test(value), 'Adresse e-mail invalide.'); return; }
      if (el.type === 'tel') { mark(el, PHONE_RE.test(value), 'Numéro de téléphone invalide.'); return; }
      if (el.type === 'date') { mark(el, new Date(value) < new Date(), 'Date de naissance invalide.'); return; }
      if (el.minLength > 0 && el.value.length < el.minLength) {
        mark(el, false, `Le mot de passe doit contenir au moins ${el.minLength} caractères.`);
        return;
      }
      mark(el, true);
    });

    const confirm = form.elements.password2;
    if (confirm && confirm.value && confirm.value !== form.elements.password.value) {
      mark(confirm, false, 'Les mots de passe ne correspondent pas.');
    }
    return errors;
  };

  const SUCCESS = {
    login: () => 'Merci ! L\'espace élève sera bientôt disponible.',
    signup: (form) => `Merci ${form.elements.prenom.value.trim()} ! Votre inscription est bien reçue. Nous vous contacterons très vite.`,
    forgot: () => 'Si un compte existe pour cette adresse, vous recevrez un e-mail dans quelques minutes.',
    newsletter: () => 'Merci ! Vous êtes inscrit(e) à la newsletter.',
  };

  $$('form').forEach((form) => {
    const status = $('.form-status', form);
    const setStatus = (message, ok) => {
      status.textContent = message;
      status.className = `form-status ${ok ? 'is-success' : 'is-error'}`;
    };

    const clearField = (e) => {
      const el = e.target;
      if (el.getAttribute('aria-invalid') !== 'true') return;
      el.setAttribute('aria-invalid', 'false');
      el.closest('.phone')?.classList.remove('is-invalid');
    };
    form.addEventListener('input', clearField);
    form.addEventListener('change', clearField);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const errors = validate(form);
      if (errors.length) {
        setStatus(errors[0].message, false);
        errors[0].el.focus();
        return;
      }
      // shortcut: le site n'a pas encore de serveur, les données ne partent nulle part.
      // Brancher ici l'appel à l'API (fetch) avant la mise en ligne.
      const kind = form.dataset.form || 'newsletter';
      setStatus(SUCCESS[kind](form), true);
      form.reset();
      $$('select', form).forEach((s) => { s.selectedIndex = 0; });
    });
  });
})();
