// Coordonnées et réglages de l'académie.
// Les valeurs marquées « À COMPLÉTER » sont des exemples : remplacez-les avant la mise en ligne.

export const site = {
  name: 'Voomenglish Academy',
  short: 'VEA',

  // Numéro WhatsApp au format international, chiffres seuls (exemple : 2250701020304). À COMPLÉTER.
  whatsapp: '2250000000000',
  // Numéro affiché sur le site et numéro utilisé pour l'appel. À COMPLÉTER.
  phoneDisplay: '+225 00 00 00 00 00',
  phoneLink: '+2250000000000',
  // Adresse e-mail publique. Laissez vide pour la masquer. À COMPLÉTER.
  email: '',

  address: {
    street: '', // Rue, repère ou immeuble. À COMPLÉTER.
    district: 'Cocody',
    city: 'Abidjan',
    country: "Côte d'Ivoire",
  },
  // Texte de recherche pour la carte Google Maps.
  mapQuery: "Cocody, Abidjan, Côte d'Ivoire",

  // Horaires d'ouverture. À VÉRIFIER.
  hours: {
    fr: ['Lundi – vendredi : 8h – 20h', 'Samedi : 9h – 17h', 'Dimanche : fermé'],
    en: ['Monday – Friday: 8 am – 8 pm', 'Saturday: 9 am – 5 pm', 'Sunday: closed'],
  },

  // Réseaux sociaux. Laissez vide pour masquer l'icône.
  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
    tiktok: '',
    youtube: '',
  },
};

// Base de données Supabase. Les valeurs viennent des variables PUBLIC_SUPABASE_URL et
// PUBLIC_SUPABASE_ANON_KEY (variables GitHub Actions ou fichier .env). La clé publique peut être visible.
export const supabase = {
  url: (import.meta.env.PUBLIC_SUPABASE_URL || '').replace(/\/+$/, ''),
  key: import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '',
};
export const supabaseReady = Boolean(supabase.url && supabase.key);

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
