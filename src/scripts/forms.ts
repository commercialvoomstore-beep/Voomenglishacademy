// Envoi des formulaires de demande.
// Si Supabase est configuré, la demande va dans la table « demandes ». Sinon, WhatsApp s'ouvre avec la demande déjà rédigée.
import { supabase, supabaseReady, whatsappLink } from '../config/site';

const PHONE = /^[+0-9 ()-]{8,20}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CORE = ['nom', 'telephone', 'email', 'formation', 'mode', 'niveau', 'message'];
const MODES = ['presentiel', 'domicile', 'en_ligne', 'sur_site'];

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function fields(form: HTMLFormElement): Field[] {
  return Array.from(form.elements).filter(
    (el): el is Field =>
      (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) &&
      el.type !== 'hidden' && el.type !== 'checkbox' && el.name !== 'website',
  );
}

function setError(form: HTMLFormElement, el: Field, msg: string) {
  const err = form.querySelector<HTMLElement>(`#${CSS.escape(el.id)}-err`);
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (!err) return;
  err.textContent = msg;
  if (msg) el.setAttribute('aria-describedby', err.id);
  else el.removeAttribute('aria-describedby');
}

function check(form: HTMLFormElement, el: Field): string {
  const v = el.value.trim();
  const d = form.dataset;
  if (el.required && !v) return d.msgRequired!;
  if (v && el.name === 'email' && !EMAIL.test(v)) return d.msgEmail!;
  if (v && el.name === 'telephone' && !PHONE.test(v)) return d.msgPhone!;
  return '';
}

function validate(form: HTMLFormElement): Field | null {
  let first: Field | null = null;
  for (const el of fields(form)) {
    const msg = check(form, el);
    setError(form, el, msg);
    if (msg && !first) first = el;
  }
  return first;
}

// Texte du message WhatsApp : une ligne par champ rempli, avec le libellé visible.
function summary(form: HTMLFormElement): string {
  const sep = form.dataset.lang === 'fr' ? ' : ' : ': ';
  const lines = [form.dataset.waIntro || ''];
  form.querySelectorAll<HTMLElement>('[data-label]').forEach((el) => {
    let value = '';
    if (el instanceof HTMLFieldSetElement) {
      value = Array.from(el.querySelectorAll<HTMLInputElement>('input:checked')).map((i) => i.value).join(', ');
    } else if (el instanceof HTMLSelectElement) {
      value = el.value ? el.selectedOptions[0].text : '';
    } else if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
      value = el.value.trim();
    }
    if (value) lines.push(`${el.dataset.label}${sep}${value}`);
  });
  return lines.join('\n');
}

function payload(form: HTMLFormElement) {
  const row: Record<string, unknown> = {};
  const details: Record<string, string | string[]> = {};
  for (const [key, raw] of new FormData(form)) {
    if (key === 'website' || typeof raw !== 'string') continue;
    const value = raw.trim();
    if (!value) continue;
    if (key === 'disponibilites') ((details[key] ??= []) as string[]).push(value);
    else if (CORE.includes(key)) row[key] = value;
    else details[key] = value;
  }
  if (row.mode && !MODES.includes(row.mode as string)) delete row.mode;
  return {
    type: form.dataset.type,
    nom: row.nom ?? null,
    telephone: row.telephone ?? null,
    email: row.email ?? null,
    formation: row.formation ?? null,
    mode: row.mode ?? null,
    niveau: row.niveau ?? null,
    message: row.message ?? null,
    details,
    page: location.pathname,
    langue: form.dataset.lang,
  };
}

async function send(body: object) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    apikey: supabase.key,
    Prefer: 'return=minimal',
  };
  // Une clé « publishable » n'est pas un jeton JWT : elle va seulement dans l'en-tête apikey.
  if (!supabase.key.startsWith('sb_publishable_')) headers.Authorization = `Bearer ${supabase.key}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(`${supabase.url}/rest/v1/demandes`, { method: 'POST', headers, body: JSON.stringify(body), signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}

function show(wrap: HTMLElement, form: HTMLFormElement, state: 'success' | 'whatsapp' | 'error') {
  wrap.querySelectorAll<HTMLElement>('[data-status]').forEach((p) => (p.hidden = p.dataset.status !== state));
  if (state !== 'error') form.hidden = true;
  const panel = wrap.querySelector<HTMLElement>(`[data-status="${state}"]`)!;
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

document.querySelectorAll<HTMLFormElement>('form[data-lead-form]:not([data-bound])').forEach((form) => {
  form.dataset.bound = '';
  const wrap = form.closest<HTMLElement>('[data-lead-wrap]')!;
  const box = form.querySelector<HTMLElement>('[data-summary]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = button.querySelector('span')!;

  form.addEventListener('input', (e) => {
    const el = e.target as Field;
    if (el.getAttribute('aria-invalid') === 'true') setError(form, el, check(form, el));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.dataset.busy) return;
    const invalid = validate(form);
    box.classList.toggle('is-visible', Boolean(invalid));
    if (invalid) {
      invalid.focus();
      return;
    }
    // Champ piège rempli : un robot a rempli le formulaire. On affiche un succès sans rien envoyer.
    if ((form.elements.namedItem('website') as HTMLInputElement | null)?.value) {
      show(wrap, form, 'success');
      return;
    }

    const waUrl = whatsappLink(summary(form));
    wrap.querySelectorAll<HTMLAnchorElement>('[data-wa-link]').forEach((a) => (a.href = waUrl));

    if (!supabaseReady) {
      // Appel direct dans le gestionnaire de l'événement, sinon le navigateur bloque la nouvelle fenêtre.
      window.open(waUrl, '_blank', 'noopener');
      show(wrap, form, 'whatsapp');
      return;
    }

    const text = label.textContent;
    form.dataset.busy = '1';
    button.disabled = true;
    label.textContent = form.dataset.msgSending!;
    try {
      await send(payload(form));
      form.reset();
      show(wrap, form, 'success');
    } catch {
      show(wrap, form, 'error');
    } finally {
      delete form.dataset.busy;
      button.disabled = false;
      label.textContent = text;
    }
  });
});
