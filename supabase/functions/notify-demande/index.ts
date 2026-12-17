// Fonction Supabase (Deno) : envoie un e-mail à l'équipe VEA à chaque nouvelle demande.
// Elle est appelée par un « Database Webhook » sur l'insertion dans la table demandes (voir docs/SUPABASE.md).
// Secrets à définir : RESEND_API_KEY, NOTIFY_EMAIL, WEBHOOK_SECRET. Facultatif : NOTIFY_FROM.

const TYPES: Record<string, string> = {
  inscription: 'Inscription',
  domicile: 'Cours à domicile',
  entreprise: 'Devis entreprise',
  contact: 'Message',
  test_niveau: 'Test de niveau',
};
const MODES: Record<string, string> = { presentiel: 'Présentiel', domicile: 'À domicile', en_ligne: 'En ligne', sur_site: 'Sur site' };

const escape = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const secret = Deno.env.get('WEBHOOK_SECRET');
  if (!secret || req.headers.get('x-webhook-secret') !== secret) return new Response('Unauthorized', { status: 401 });

  const payload = await req.json().catch(() => null);
  const row = payload?.record;
  if (payload?.type !== 'INSERT' || !row) return new Response('Ignored', { status: 200 });

  const lines: [string, unknown][] = [
    ['Type', TYPES[row.type] ?? row.type],
    ['Nom', row.nom],
    ['Téléphone', row.telephone],
    ['E-mail', row.email],
    ['Formation', row.formation],
    ['Mode', MODES[row.mode] ?? row.mode],
    ['Niveau', row.niveau],
    ['Message', row.message],
    ...Object.entries(row.details ?? {}).map(([k, v]) => [k, Array.isArray(v) ? v.join(', ') : v] as [string, unknown]),
    ['Page', row.page],
    ['Langue', row.langue],
  ];
  const rows = lines
    .filter(([, v]) => v !== null && v !== undefined && v !== '')
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#4b5873;vertical-align:top">${escape(k)}</td><td style="padding:6px 12px;white-space:pre-wrap">${escape(v)}</td></tr>`)
    .join('');
  const phone = String(row.telephone ?? '').replace(/\D/g, '');
  const wa = phone ? `https://wa.me/${phone.length === 10 ? '225' + phone : phone}` : '';
  const html = `<div style="font-family:Arial,sans-serif;color:#0f1b33">
    <h2 style="color:#002869">Nouvelle demande : ${escape(TYPES[row.type] ?? row.type)}</h2>
    <table style="border-collapse:collapse;font-size:14px">${rows}</table>
    ${wa ? `<p><a href="${wa}" style="display:inline-block;margin-top:16px;padding:10px 18px;background:#128c4a;color:#fff;border-radius:999px;text-decoration:none">Répondre sur WhatsApp</a></p>` : ''}
  </div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: Deno.env.get('NOTIFY_FROM') || 'VEA <onboarding@resend.dev>',
      to: (Deno.env.get('NOTIFY_EMAIL') || '').split(',').map((s) => s.trim()).filter(Boolean),
      reply_to: row.email || undefined,
      subject: `[VEA] ${TYPES[row.type] ?? row.type} – ${row.nom}`,
      html,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return new Response('Email failed', { status: 502 });
  }
  return new Response('OK', { status: 200 });
});
