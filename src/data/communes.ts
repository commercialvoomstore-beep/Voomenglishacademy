import { route, type Lang } from '../i18n/ui';

// Communes du District autonome d'Abidjan, dans l'ordre du formulaire de cours à domicile.
// Les quartiers sont des exemples connus de chaque commune. À VÉRIFIER avec l'équipe.
export type Commune = { slug: string; name: string; prep: 'à' | 'au'; quartiers: string[] };

export const communes: Commune[] = [
  { slug: 'cocody', name: 'Cocody', prep: 'à', quartiers: ['Riviera', 'Angré', 'Deux-Plateaux', 'Palmeraie'] },
  { slug: 'bingerville', name: 'Bingerville', prep: 'à', quartiers: ['Bingerville centre', 'Akandjé'] },
  { slug: 'plateau', name: 'Plateau', prep: 'au', quartiers: ['Plateau centre', 'Cité administrative'] },
  { slug: 'marcory', name: 'Marcory', prep: 'à', quartiers: ['Zone 4', 'Biétry', 'Anoumabo', 'Marcory Résidentiel'] },
  { slug: 'koumassi', name: 'Koumassi', prep: 'à', quartiers: ['Remblais', 'Grand Campement', 'Sicogi'] },
  { slug: 'treichville', name: 'Treichville', prep: 'à', quartiers: ['Arras', 'Biafra', 'Belleville'] },
  { slug: 'adjame', name: 'Adjamé', prep: 'à', quartiers: ['Williamsville', '220 Logements', 'Paillet'] },
  { slug: 'yopougon', name: 'Yopougon', prep: 'à', quartiers: ['Niangon', 'Siporex', 'Sideci', 'Selmer'] },
  { slug: 'abobo', name: 'Abobo', prep: 'à', quartiers: ['Abobo-Gare', 'PK 18', 'Avocatier', 'Anador'] },
  { slug: 'port-bouet', name: 'Port-Bouët', prep: 'à', quartiers: ['Vridi', 'Gonzagueville', 'Adjouffou'] },
  { slug: 'attecoube', name: 'Attécoubé', prep: 'à', quartiers: ['Locodjro', 'Boribana', 'Abobo-Doumé'] },
  { slug: 'anyama', name: 'Anyama', prep: 'à', quartiers: ['Anyama centre', 'Ebimpé'] },
  { slug: 'songon', name: 'Songon', prep: 'à', quartiers: ['Songon-Agban', 'Songon-Kassemblé', 'Songon M’Brathé'] },
];

/** Commune du centre de formation : les cours en présentiel ont lieu ici. */
export const homeCommune = 'cocody';

export const communeHref = (c: Commune, lang: Lang) => route('communes', lang) + c.slug + '/';
