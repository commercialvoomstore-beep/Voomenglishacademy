import type { Txt } from '../i18n/ui';

type Item = { title: Txt; text: Txt };

// Texte de la première diapositive. La deuxième diapositive est l'image « Anglais pour tous » seule.
export const hero: { kicker: Txt; title: { fr: string[]; en: string[] }; text: Txt } = {
  kicker: { fr: 'Académie d’anglais à Cocody, Abidjan', en: 'English academy in Cocody, Abidjan' },
  title: { fr: ['Parlez anglais', 'avec confiance'], en: ['Speak English', 'with confidence'] },
  text: {
    fr: 'Des cours vivants pour enfants, étudiants, professionnels et entreprises, avec des formateurs qualifiés et un suivi personnalisé.',
    en: 'Lively classes for children, students, professionals and companies, with qualified trainers and personal follow-up.',
  },
};

export const reassurance: Item[] = [
  { title: { fr: 'Formateurs qualifiés', en: 'Qualified trainers' }, text: { fr: 'Des formateurs expérimentés et pédagogues.', en: 'Experienced trainers who know how to teach.' } },
  { title: { fr: 'Groupes réduits', en: 'Small groups' }, text: { fr: 'Plus de temps de parole pour chacun.', en: 'More speaking time for everyone.' } },
  { title: { fr: 'Cours flexibles', en: 'Flexible classes' }, text: { fr: 'En classe, à domicile ou en ligne.', en: 'In class, at home or online.' } },
  { title: { fr: 'Suivi personnalisé', en: 'Personal follow-up' }, text: { fr: 'Des bilans réguliers de vos progrès.', en: 'Regular reviews of your progress.' } },
];

export const valuesIntro: { kicker: Txt; title: Txt; text: Txt } = {
  kicker: { fr: 'Ce qui guide chaque cours', en: 'What guides every class' },
  title: { fr: 'Nos valeurs', en: 'Our values' },
  text: {
    fr: 'Quatre valeurs définissent notre façon d’enseigner et notre promesse à chaque apprenant : un apprentissage sérieux, vivant et accessible à tous.',
    en: 'Four values shape the way we teach and our promise to every learner: serious, lively learning that is open to everyone.',
  },
};

// Dans l'ordre des icônes de Home.astro : engagement, excellence, passion, innovation.
export const values: Item[] = [
  {
    title: { fr: 'Engagement', en: 'Commitment' },
    text: {
      fr: 'Nous suivons chaque apprenant avec sérieux et régularité, du test de niveau jusqu’au certificat de fin de formation.',
      en: 'We follow every learner with care and consistency, from the level test to the end-of-course certificate.',
    },
  },
  {
    title: { fr: 'Excellence', en: 'Excellence' },
    text: {
      fr: 'Des cours clairs et exigeants, qui allient rigueur pédagogique et méthodes modernes pour des résultats concrets.',
      en: 'Clear, demanding classes that combine teaching rigour and modern methods for real results.',
    },
  },
  {
    title: { fr: 'Passion', en: 'Passion' },
    text: {
      fr: 'Nos formateurs aiment transmettre l’anglais. Leur énergie crée un cadre motivant où l’on ose parler, même au début.',
      en: 'Our trainers love sharing English. Their energy builds a motivating space where you dare to speak, even as a beginner.',
    },
  },
  {
    title: { fr: 'Innovation', en: 'Innovation' },
    text: {
      fr: 'Cours en ligne, outils numériques et activités interactives rendent l’apprentissage plus vivant et plus efficace.',
      en: 'Online classes, digital tools and interactive activities make learning livelier and more effective.',
    },
  },
];

export const why: Item[] = [
  {
    title: { fr: 'Une méthode orientée oral', en: 'A speaking-first method' },
    text: {
      fr: 'Chaque séance vous fait parler : mises en situation, jeux de rôle et débats. La grammaire et le vocabulaire servent la communication.',
      en: 'Every class gets you speaking: real-life situations, role plays and debates. Grammar and vocabulary serve communication.',
    },
  },
  {
    title: { fr: 'Des formateurs engagés', en: 'Committed trainers' },
    text: {
      fr: 'Des formateurs qualifiés, bienveillants et exigeants, qui adaptent leur approche à votre profil et à vos objectifs.',
      en: 'Qualified trainers who are supportive and demanding, and who adapt to your profile and goals.',
    },
  },
  {
    title: { fr: 'Une vraie flexibilité', en: 'Real flexibility' },
    text: {
      fr: 'Présentiel à Cocody, cours à domicile ou en ligne, en semaine, en soirée ou le week-end : vous choisissez ce qui vous convient.',
      en: 'In person in Cocody, at home or online, on weekdays, evenings or weekends: you choose what suits you.',
    },
  },
  {
    title: { fr: 'Des résultats mesurés', en: 'Measured results' },
    text: {
      fr: 'Objectifs clairs, évaluations régulières et certificat de niveau : vous voyez vos progrès à chaque étape.',
      en: 'Clear goals, regular assessments and a level certificate: you see your progress at every step.',
    },
  },
];

export const steps: Item[] = [
  { title: { fr: 'Test de niveau', en: 'Level test' }, text: { fr: 'Gratuit, en ligne ou sur place, pour connaître votre point de départ.', en: 'Free, online or on site, to find your starting point.' } },
  { title: { fr: 'Plan de formation', en: 'Learning plan' }, text: { fr: 'Nous définissons ensemble vos objectifs, le format et le rythme.', en: 'Together we set your goals, the format and the pace.' } },
  { title: { fr: 'Cours', en: 'Classes' }, text: { fr: 'Des séances interactives avec un suivi régulier de vos progrès.', en: 'Interactive classes with regular progress checks.' } },
  { title: { fr: 'Évaluation et certificat', en: 'Assessment and certificate' }, text: { fr: 'Une évaluation finale et un certificat de niveau VEA.', en: 'A final assessment and a VEA level certificate.' } },
];

// Questions fréquentes. Les réponses sur les tarifs, les zones et les paiements sont à vérifier.
export const faq: { q: Txt; a: Txt }[] = [
  {
    q: { fr: 'Quels sont vos tarifs ?', en: 'How much do your courses cost?' },
    a: {
      fr: 'Nos formations commencent à partir de 50\u00a0000\u00a0FCFA. Le tarif exact dépend de la formation, du format (groupe, individuel, domicile, en ligne) et du nombre d’heures. Consultez la page Tarifs ou demandez-nous un devis gratuit sur WhatsApp : nous vous répondons rapidement.',
      en: 'Our courses start from 50,000 FCFA. The exact price depends on the course, the format (group, one-to-one, at home, online) and the number of hours. See the Pricing page or ask us for a free quote on WhatsApp: we answer quickly.',
    },
  },
  {
    q: { fr: 'Combien de temps dure une formation ?', en: 'How long does a course last?' },
    a: {
      fr: 'Un niveau d’anglais général dure en moyenne 8 à 12 semaines, à raison de 2 à 3 séances par semaine. Les bootcamps durent 4 à 6 semaines et les cours individuels sont à la carte.',
      en: 'One level of general English takes 8 to 12 weeks on average, with 2 to 3 classes per week. Bootcamps last 4 to 6 weeks and one-to-one lessons are flexible.',
    },
  },
  {
    q: { fr: 'Quels niveaux proposez-vous ?', en: 'Which levels do you teach?' },
    a: {
      fr: 'Du niveau débutant (A1) au niveau avancé (C1), selon le Cadre européen commun de référence (CECRL). Le test de niveau gratuit vous indique par où commencer.',
      en: 'From beginner (A1) to advanced (C1), following the Common European Framework of Reference (CEFR). The free level test tells you where to start.',
    },
  },
  {
    q: { fr: 'Comment puis-je payer ?', en: 'How can I pay?' },
    a: {
      fr: 'Vous pouvez payer par Mobile Money (Orange Money, MTN Mobile Money, Wave), en espèces ou par virement. Le paiement peut se faire par mois ou par formation.',
      en: 'You can pay by Mobile Money (Orange Money, MTN Mobile Money, Wave), in cash or by bank transfer. You can pay monthly or per course.',
    },
  },
  {
    q: { fr: 'Comment se passent les cours en ligne ?', en: 'How do online classes work?' },
    a: {
      fr: 'Les cours ont lieu en direct sur Zoom ou Google Meet, avec un formateur. Vous recevez les supports numériques et, selon la formule, les replays des séances.',
      en: 'Classes take place live on Zoom or Google Meet, with a trainer. You get digital materials and, depending on the plan, replays of the lessons.',
    },
  },
  {
    q: { fr: 'Comment fonctionnent les cours à domicile ?', en: 'How do home lessons work?' },
    a: {
      fr: 'Vous nous indiquez votre adresse, vos créneaux et vos objectifs. Nous vous proposons un formateur, qui se déplace chez vous pour une première séance d’évaluation, puis pour des cours réguliers.',
      en: 'You give us your address, your time slots and your goals. We suggest a trainer, who comes to your home for a first assessment lesson, then for regular classes.',
    },
  },
  {
    q: { fr: 'Dans quelles zones intervenez-vous ?', en: 'Which areas do you cover?' },
    a: {
      fr: 'Nos cours en présentiel ont lieu à Cocody. Les cours à domicile couvrent Cocody (Riviera, Angré, Deux-Plateaux…) et les communes voisines d’Abidjan selon les disponibilités. Les cours en ligne sont accessibles partout.',
      en: 'Our in-person classes take place in Cocody. Home lessons cover Cocody (Riviera, Angré, Deux-Plateaux…) and nearby districts of Abidjan, depending on availability. Online classes are available everywhere.',
    },
  },
];
