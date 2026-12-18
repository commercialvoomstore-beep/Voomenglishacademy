// Icônes de l'ancien modèle du site : formes simples et icônes Tabler (licence MIT, https://tabler.io/icons).
export const icons: Record<string, { viewBox: string; body: string }> = {
  'play-circle': { viewBox: '0 0 24 24', body: '<path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20zM10 7.5v9l7-4.5z"/>' },
  'chevron-right': { viewBox: '0 0 24 24', body: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/>' },
  'chevron-left': { viewBox: '0 0 24 24', body: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/>' },
  'chevron-up': { viewBox: '0 0 24 24', body: '<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M6 15l6-6 6 6"/>' },
  menu: { viewBox: '0 0 24 24', body: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/>' },
  close: { viewBox: '0 0 24 24', body: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>' },
  reader: {
    viewBox: '0 0 64 64',
    body: '<circle cx="32" cy="13" r="9" fill="currentColor"/><path fill="currentColor" d="M17 40c0-10 6-16 15-16s15 6 15 16z"/><path fill="currentColor" d="M5 37l25 8v17L5 55zM59 37l-25 8v17l25-7z"/>',
  },
  rocket: {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3-5a9 9 0 0 0 6-8a3 3 0 0 0-3-3a9 9 0 0 0-8 6a6 6 0 0 0-5 3"/><path d="M7 14a6 6 0 0 0-3 6a6 6 0 0 0 6-3"/><path d="M14 9a1 1 0 1 0 2 0a1 1 0 1 0-2 0"/><path d="M16.5 4.5l3 3M2.5 17.5l-1.5 1.5M5 21l-1.5 1.5M1.5 21.5l-1 1"/></g>',
  },
  'cert-doc': {
    viewBox: '0 0 64 64',
    body: '<path fill="currentColor" d="M4 4h40v56H4z"/><path fill="var(--icon-accent, #f0bd01)" d="M10 14h22v3H10zM10 22h28v3H10zM10 30h28v3H10zM10 38h22v3H10zM19 50h10v3H19z"/><circle cx="50" cy="14" r="10" fill="currentColor" stroke="var(--icon-accent, #f0bd01)" stroke-width="2"/><circle cx="50" cy="14" r="5" fill="var(--icon-accent, #f0bd01)"/><path fill="currentColor" d="M44 22h12v16l-6-4-6 4z"/>',
  },
  diploma: {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/><path d="M13 17.5v4.5l2-1.5 2 1.5v-4.5"/><path d="M10 19H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h11l4 4v6.5"/><path d="M6 6h8M6 9h10M6 12h4M6 15h3"/></g>',
  },
  graduate: {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4.5L12 1 3 4.5 12 8l9-3.5v4"/><path d="M7 6.2V9a5 5 0 0 0 10 0V6.2"/><path d="M8.5 10.5h3M12.5 10.5h3"/><circle cx="10" cy="10.6" r="1.4"/><circle cx="14" cy="10.6" r="1.4"/><path d="M4 23v-1.5A5.5 5.5 0 0 1 9.5 16h5a5.5 5.5 0 0 1 5.5 5.5V23"/><path d="M10 16l2 3 2-3"/></g>',
  },
  handshake: {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 8.5h3.2v8H1.8zM19 8.5h3.2v8H19z"/><path d="M5 9.5l3.6-2.4h3.1l2.1 1.6-3.1 2.6a1.4 1.4 0 0 0 1.9 2l3.2-2.6 2.2 1.7"/><path d="M5 15l3.5 3.2a1.6 1.6 0 0 0 2.3-.2M10.8 18l1 .8a1.5 1.5 0 0 0 2.1-.3M13.9 18.5l1 .5a1.4 1.4 0 0 0 1.9-.7l2.2-3"/></g>',
  },
  'circle-check': {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.2"/><path d="M7.8 12.4l3 3 5.6-6"/></g>',
  },
  star: {
    viewBox: '0 0 24 24',
    body: '<path fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" d="M12 2.6l2.8 5.9 6.4.9-4.7 4.5 1.2 6.4-5.7-3.1-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.9z"/>',
  },
  'dots-circle': {
    viewBox: '0 0 24 24',
    body: '<g fill="currentColor"><circle cx="12" cy="3.6" r="2.2"/><circle cx="18" cy="6" r="2"/><circle cx="20.4" cy="12" r="1.8"/><circle cx="18" cy="18" r="1.6"/><circle cx="12" cy="20.4" r="1.4"/><circle cx="6" cy="18" r="1.2"/><circle cx="3.6" cy="12" r="1"/><circle cx="6" cy="6" r=".8"/></g>',
  },
  book: {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 2v20H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M8 2v20"/><path d="M11 2v8l2-1.5 2 1.5V2"/></g>',
  },
  coaches: {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="5" r="3"/><circle cx="16.5" cy="5" r="3"/><path d="M2 22v-7a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v7"/><path d="M11 22v-7a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v7"/><path d="M5 22v-5M10 22v-5M14 22v-5M19 22v-5"/><path d="M7.5 11v3l-1 1.5M16.5 11l-1.5 3h3z"/></g>',
  },
  'quote-open': {
    viewBox: '0 0 52 40',
    body: '<path fill="currentColor" d="M11 21a10 10 0 1 1-1 19.95C4 40.5 1 35 1 29 1 16 8 6 20 1l2 4C15 9 11.5 14.5 11 21zM38 21a10 10 0 1 1-1 19.95C31 40.5 28 35 28 29c0-13 7-23 19-28l2 4c-7 4-10.5 9.5-11 16z"/>',
  },
  whatsapp: {
    viewBox: '0 0 24 24',
    body: '<path fill="currentColor" d="M18.5 4.4A10 10 0 0 1 8.1 21.2l-.2-.1-4.8.9a1 1 0 0 1-1.1-1.4l1.4-3.3A10 10 0 0 1 18.5 4.4zM9.5 7.5A1.5 1.5 0 0 0 8 9v1a6 6 0 0 0 6 6h1a1.5 1.5 0 0 0 0-3h-1a1.5 1.5 0 0 0-1.3.8 4 4 0 0 1-2.4-2.4A1.5 1.5 0 0 0 11 10V9a1.5 1.5 0 0 0-1.5-1.5z"/>',
  },
  mail: {
    viewBox: '0 0 24 24',
    body: '<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7l9 6 9-6M3 17l6-5M21 17l-6-5"/></g>',
  },
  facebook: {
    viewBox: '0 0 24 24',
    body: '<path fill="currentColor" d="M19 2a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3h-4v-7.5h2.6l.4-3H15V9.6c0-.9.3-1.5 1.5-1.5H18V5.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H9.5v3H12V22H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z"/>',
  },
  linkedin: {
    viewBox: '0 0 24 24',
    body: '<path fill="currentColor" d="M3.5 8.5h4V21h-4zM5.5 2.5a2.3 2.3 0 1 1 0 4.6a2.3 2.3 0 0 1 0-4.6zM10 8.5h3.8v1.7h.1c.5-1 1.8-2 3.8-2c4 0 4.8 2.6 4.8 6.1V21h-4v-6c0-1.4 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H10z"/>',
  },
  instagram: {
    viewBox: '0 0 24 24',
    body: '<path fill="currentColor" d="M16 3a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm-4 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4a2 2 0 0 0 0-4zm4.6-3.6a1 1 0 1 1 0 2a1 1 0 0 1 0-2z"/>',
  },
  youtube: {
    viewBox: '0 0 24 24',
    body: '<path fill="currentColor" d="M18 4a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5zM9.5 8.5v7l6-3.5z"/>',
  },
  tiktok: {
    viewBox: '0 0 24 24',
    body: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917"/>',
  },
};
