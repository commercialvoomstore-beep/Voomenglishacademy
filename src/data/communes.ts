import { route, type Lang, type Txt } from '../i18n/ui';

// Communes du District autonome d'Abidjan, dans l'ordre du formulaire de cours à domicile.
// Les quartiers sont des exemples connus de chaque commune. À VÉRIFIER avec l'équipe.
// meta : titre et description propres à la commune. Sans meta, la page les construit avec le nom et les quartiers.
export type Commune = { slug: string; name: string; prep: 'à' | 'au'; quartiers: string[]; meta?: { title: Txt; description?: Txt } };

export const communes: Commune[] = [
  { slug: 'cocody', name: 'Cocody', prep: 'à', quartiers: ['Riviera', 'Angré', 'Deux-Plateaux', 'Palmeraie'], meta: { title: { fr: 'Cours d’anglais Cocody, Angré, Riviera | Voomenglish Academy', en: 'English lessons Cocody, Angré, Riviera | Voomenglish Academy' }, description: { fr: 'Cours d’anglais à Cocody, Angré, Riviera et Deux-Plateaux : centre de formation en anglais, cours à domicile ou en ligne. Test gratuit, écrivez-nous !', en: 'English lessons in Cocody, Angré, Riviera and Deux-Plateaux: our English training centre, home lessons or online classes. Free level test, message us now!' } } },
  { slug: 'bingerville', name: 'Bingerville', prep: 'à', quartiers: ['Bingerville centre', 'Akandjé'] },
  { slug: 'plateau', name: 'Plateau', prep: 'au', quartiers: ['Plateau centre', 'Cité administrative'], meta: { title: { fr: 'Formation anglais Plateau Abidjan | Voomenglish Academy', en: 'English training Plateau Abidjan | Voomenglish Academy' }, description: { fr: 'Formation anglais au Plateau, Abidjan, pour entreprises et cadres : cours sur site, en soirée, le samedi ou en ligne. Devis gratuit, contactez-nous !', en: 'English training in Plateau, Abidjan, for companies and managers: on-site, evening or online classes with a final assessment. Free quote, contact us today!' } } },
  { slug: 'marcory', name: 'Marcory', prep: 'à', quartiers: ['Zone 4', 'Biétry', 'Anoumabo', 'Marcory Résidentiel'], meta: { title: { fr: 'Cours d’anglais Marcory, Zone 4 | Voomenglish Academy', en: 'English lessons Marcory, Zone 4 | Voomenglish Academy' } } },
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
