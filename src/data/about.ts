import type { Txt } from '../i18n/ui';

export const mission: Txt = {
  fr: 'Aider chaque apprenant, enfant, étudiant, professionnel ou entreprise, à parler anglais avec confiance, grâce à des cours vivants, accessibles et adaptés à son rythme.',
  en: 'Help every learner, child, student, professional or company, speak English with confidence, through lively and accessible classes adapted to their pace.',
};

export const vision: Txt = {
  fr: 'Devenir une référence de l’apprentissage de l’anglais à Abidjan, en ouvrant à nos apprenants les portes des études, des carrières et des échanges internationaux.',
  en: 'Become a reference for learning English in Abidjan, and open the doors of international studies, careers and exchanges to our learners.',
};

export const values: { title: Txt; text: Txt }[] = [
  { title: { fr: 'Bienveillance', en: 'Kindness' }, text: { fr: 'Un cadre rassurant où l’on ose parler sans peur de se tromper.', en: 'A reassuring setting where you dare to speak without fear of mistakes.' } },
  { title: { fr: 'Exigence', en: 'High standards' }, text: { fr: 'Des objectifs clairs et un suivi sérieux de chaque apprenant.', en: 'Clear goals and serious follow-up for every learner.' } },
  { title: { fr: 'Innovation', en: 'Innovation' }, text: { fr: 'Des outils numériques et des méthodes actives pour apprendre mieux.', en: 'Digital tools and active methods to learn better.' } },
  { title: { fr: 'Proximité', en: 'Closeness' }, text: { fr: 'Une équipe disponible, à l’écoute de vos besoins et de vos contraintes.', en: 'A team that is available and listens to your needs and constraints.' } },
];

// Équipe : remplacez les rôles par les vrais noms, fonctions et photos des formateurs.
export const team: { role: Txt; text: Txt }[] = [
  { role: { fr: 'Direction pédagogique', en: 'Academic direction' }, text: { fr: 'Conçoit les programmes et veille à la qualité des cours.', en: 'Designs the programmes and makes sure classes are high quality.' } },
  { role: { fr: 'Formateurs d’anglais général', en: 'General English trainers' }, text: { fr: 'Accompagnent les apprenants du niveau A1 au C1.', en: 'Guide learners from level A1 to C1.' } },
  { role: { fr: 'Formateurs d’anglais professionnel', en: 'Business English trainers' }, text: { fr: 'Préparent aux situations de travail et aux examens.', en: 'Prepare learners for work situations and exams.' } },
  { role: { fr: 'Accueil et conseil', en: 'Welcome and advice' }, text: { fr: 'Vous oriente, organise votre test et votre planning.', en: 'Guides you and organises your test and your schedule.' } },
];

export const method: { title: Txt; text: Txt }[] = [
  { title: { fr: 'Parler dès le premier jour', en: 'Speak from day one' }, text: { fr: 'Au moins la moitié de chaque séance est consacrée à la pratique orale.', en: 'At least half of each class is spent on speaking practice.' } },
  { title: { fr: 'Apprendre en situation', en: 'Learn in context' }, text: { fr: 'Des thèmes tirés de la vie réelle : travail, voyage, études, vie quotidienne.', en: 'Topics taken from real life: work, travel, studies, daily life.' } },
  { title: { fr: 'Corriger avec bienveillance', en: 'Correct with care' }, text: { fr: 'Des retours précis, sans jugement, pour progresser à chaque séance.', en: 'Precise feedback, without judgement, to improve in every class.' } },
  { title: { fr: 'Mesurer les progrès', en: 'Measure progress' }, text: { fr: 'Des évaluations régulières et un certificat de niveau en fin de parcours.', en: 'Regular assessments and a level certificate at the end.' } },
];
