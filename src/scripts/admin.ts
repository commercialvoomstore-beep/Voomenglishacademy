// Espace administrateur : connexion Supabase, liste des demandes, changement de statut et export CSV.
// Les règles RLS de Supabase limitent la lecture et la modification aux comptes de la table « admins ».
import { supabase } from '../config/site';

type Session = { access_token: string; refresh_token: string; expires_at: number };
type Row = {
  id: number; created_at: string; type: string; nom: string | null; telephone: string | null; email: string | null;
  formation: string | null; mode: string | null; niveau: string | null; message: string | null;
  details: Record<string, string | string[]> | null; page: string | null; langue: string | null; statut: string;
};

const root = document.querySelector<HTMLElement>('[data-admin]');
const login = root?.querySelector<HTMLFormElement>('[data-login]');

if (root && login) {
  const STORE = 'vea-admin-session';
  const dashboard = root.querySelector<HTMLElement>('[data-dashboard]')!;
  const list = root.querySelector<HTMLElement>('[data-list]')!;
  const errorBox = root.querySelector<HTMLElement>('[data-error]')!;
  const loginError = root.querySelector<HTMLElement>('[data-login-error]')!;
  const search = root.querySelector<HTMLInputElement>('[data-search]')!;
  const statusFilter = root.querySelector<HTMLSelectElement>('[data-status-filter]')!;
  const logoutBtn = document.querySelector<HTMLButtonElement>('[data-logout]')!;
  const modes: Record<string, string> = JSON.parse(root.dataset.modes || '{}');
  const typeLabels: Record<string, string> = {};
  root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) => (typeLabels[b.dataset.tab!] = b.firstChild!.textContent!.trim()));
  const statusLabels: Record<string, string> = { nouveau: 'Nouveau', en_cours: 'En cours', traite: 'Traité' };
  const fieldLabels: Record<string, string> = {
    telephone: 'Téléphone', email: 'E-mail', formation: 'Formation', mode: 'Mode', niveau: 'Niveau', message: 'Message',
    disponibilites: 'Disponibilités', adresse: 'Adresse', commune: 'Commune', apprenants: 'Apprenants', age_niveau: 'Âge ou niveau',
    entreprise: 'Entreprise', fonction: 'Fonction', participants: 'Participants', objectifs: 'Objectifs', sujet: 'Objet', score: 'Score',
    page: 'Page', langue: 'Langue',
  };
  let rows: Row[] = [];
  let tab = 'all';

  const showError = (box: HTMLElement, msg: string) => {
    box.textContent = msg;
    box.classList.toggle('is-visible', Boolean(msg));
  };

  // ---- Session ----
  const readSession = (): Session | null => {
    try { return JSON.parse(sessionStorage.getItem(STORE) || 'null'); } catch { return null; }
  };
  const saveSession = (data: { access_token: string; refresh_token: string; expires_in: number }) =>
    sessionStorage.setItem(STORE, JSON.stringify({ access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Math.floor(Date.now() / 1000) + data.expires_in }));

  async function authRequest(grant: 'password' | 'refresh_token', body: object) {
    const res = await fetch(`${supabase.url}/auth/v1/token?grant_type=${grant}`, {
      method: 'POST',
      headers: { apikey: supabase.key, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error_description || data.msg || data.message || `Erreur ${res.status}`);
    saveSession(data);
  }

  async function token(): Promise<string> {
    const s = readSession();
    if (!s) throw new Error('auth');
    if (s.expires_at - 60 > Date.now() / 1000) return s.access_token;
    await authRequest('refresh_token', { refresh_token: s.refresh_token });
    return readSession()!.access_token;
  }

  async function api(path: string, init: RequestInit = {}) {
    let access: string;
    try { access = await token(); } catch { signOut(); throw new Error('Session expirée : reconnectez-vous.'); }
    const res = await fetch(`${supabase.url}/rest/v1/${path}`, {
      ...init,
      headers: { apikey: supabase.key, Authorization: `Bearer ${access}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
    });
    if (res.status === 401) { signOut(); throw new Error('Session expirée : reconnectez-vous.'); }
    if (!res.ok) throw new Error(`Erreur ${res.status} : ${(await res.text()).slice(0, 200)}`);
    return res.status === 204 ? null : res.json();
  }

  function signOut() {
    const s = readSession();
    if (s) fetch(`${supabase.url}/auth/v1/logout`, { method: 'POST', headers: { apikey: supabase.key, Authorization: `Bearer ${s.access_token}` } }).catch(() => {});
    sessionStorage.removeItem(STORE);
    rows = [];
    list.replaceChildren();
    dashboard.hidden = true;
    logoutBtn.hidden = true;
    login!.hidden = false;
  }

  // ---- Affichage ----
  const fmtDate = (iso: string) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
  const waNumber = (phone: string) => {
    let d = phone.replace(/\D/g, '');
    if (d.length === 10) d = '225' + d; // Numéro ivoirien saisi sans indicatif.
    return d;
  };
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const valueOf = (key: string, v: unknown) => {
    if (Array.isArray(v)) return v.join(', ');
    if (key === 'mode' && typeof v === 'string') return modes[v] || v;
    return String(v);
  };

  function matches(r: Row) {
    if (tab !== 'all' && r.type !== tab) return false;
    if (statusFilter.value && r.statut !== statusFilter.value) return false;
    const q = search.value.trim().toLowerCase();
    if (!q) return true;
    return JSON.stringify([r.nom, r.telephone, r.email, r.formation, r.message, r.details]).toLowerCase().includes(q);
  }

  function rowView(r: Row) {
    const item = el('details', 'lead-row');
    const sum = el('summary');
    sum.append(el('span', 'who', `${r.nom || '—'} · ${r.telephone || ''}`), el('span', `status status-${r.statut}`, statusLabels[r.statut] || r.statut));
    const meta = el('span', 'meta');
    [typeLabels[r.type] || r.type, r.formation, r.mode ? modes[r.mode] || r.mode : '', fmtDate(r.created_at)].filter(Boolean).forEach((t) => meta.append(el('span', '', t!)));
    sum.append(meta);

    const body = el('div', 'body');
    const dl = el('dl');
    const add = (key: string, v: unknown) => {
      if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) return;
      dl.append(el('dt', '', fieldLabels[key] || key), el('dd', '', valueOf(key, v)));
    };
    (['telephone', 'email', 'formation', 'mode', 'niveau', 'message'] as const).forEach((k) => add(k, r[k]));
    Object.entries(r.details || {}).forEach(([k, v]) => add(k, v));
    add('page', r.page);
    add('langue', r.langue);

    const actions = el('div', 'btn-row');
    const select = el('select');
    select.setAttribute('aria-label', 'Statut de la demande');
    select.style.cssText = 'min-height:42px;border-radius:999px;padding:6px 14px;border:1.5px solid #cfd8e6;font:inherit';
    Object.entries(statusLabels).forEach(([v, label]) => {
      const o = el('option', '', label);
      o.value = v;
      o.selected = v === r.statut;
      select.append(o);
    });
    select.addEventListener('change', async () => {
      const previous = r.statut;
      select.disabled = true;
      try {
        await api(`demandes?id=eq.${r.id}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ statut: select.value }) });
        r.statut = select.value;
        render();
      } catch (e) {
        select.value = previous;
        showError(errorBox, (e as Error).message);
      } finally {
        select.disabled = false;
      }
    });
    actions.append(select);
    if (r.telephone) {
      const wa = el('a', 'btn btn--wa btn--sm', 'WhatsApp');
      wa.href = `https://wa.me/${waNumber(r.telephone)}`;
      wa.target = '_blank';
      wa.rel = 'noopener';
      const tel = el('a', 'btn btn--outline btn--sm', 'Appeler');
      tel.href = `tel:${r.telephone.replace(/[^+0-9]/g, '')}`;
      actions.append(wa, tel);
    }
    if (r.email) {
      const mail = el('a', 'btn btn--outline btn--sm', 'E-mail');
      mail.href = `mailto:${r.email}`;
      actions.append(mail);
    }
    body.append(dl, actions);
    item.append(sum, body);
    return item;
  }

  function render() {
    root!.querySelectorAll<HTMLElement>('[data-count]').forEach((c) => {
      const key = c.dataset.count!;
      c.textContent = String(rows.filter((r) => (key === 'all' || r.type === key) && r.statut === 'nouveau').length);
    });
    const shown = rows.filter(matches);
    list.replaceChildren(...(shown.length ? shown.map(rowView) : [el('p', 'admin-empty', 'Aucune demande pour ces critères.')]));
  }

  async function load() {
    showError(errorBox, '');
    list.setAttribute('aria-busy', 'true');
    try {
      rows = (await api('demandes?select=*&order=created_at.desc&limit=1000')) as Row[];
      render();
    } catch (e) {
      showError(errorBox, (e as Error).message);
    } finally {
      list.removeAttribute('aria-busy');
    }
  }

  function enter() {
    login!.hidden = true;
    dashboard.hidden = false;
    logoutBtn.hidden = false;
    load();
  }

  // ---- Export CSV ----
  function exportCsv() {
    const cols: (keyof Row)[] = ['created_at', 'type', 'statut', 'nom', 'telephone', 'email', 'formation', 'mode', 'niveau', 'message', 'details', 'page', 'langue'];
    const cell = (v: unknown) => {
      const s = v === null || v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
      // Une cellule qui commence par = + - @ serait lue comme une formule par Excel.
      const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const lines = [cols.join(';'), ...rows.filter(matches).map((r) => cols.map((c) => cell(r[c])).join(';'))];
    const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = el('a');
    a.href = URL.createObjectURL(blob);
    a.download = `demandes-vea-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---- Événements ----
  login.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = login.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const fd = new FormData(login);
    showError(loginError, '');
    btn.disabled = true;
    try {
      await authRequest('password', { email: String(fd.get('email') || '').trim(), password: String(fd.get('password') || '') });
      login.reset();
      enter();
    } catch (err) {
      showError(loginError, `Connexion impossible : ${(err as Error).message}`);
    } finally {
      btn.disabled = false;
    }
  });
  root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) =>
    b.addEventListener('click', () => {
      tab = b.dataset.tab!;
      root.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    }),
  );
  search.addEventListener('input', render);
  statusFilter.addEventListener('change', render);
  root.querySelector('[data-refresh]')!.addEventListener('click', load);
  root.querySelector('[data-export]')!.addEventListener('click', exportCsv);
  logoutBtn.addEventListener('click', signOut);

  if (readSession()) enter();
}
