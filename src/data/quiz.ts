import type { Txt } from '../i18n/ui';

export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

// Les questions sont en anglais dans les deux langues du site. La consigne est traduite.
// answer : position de la bonne réponse dans options (0 = première).
export const questions: { level: Level; prompt: string; options: string[]; answer: number }[] = [
  { level: 'A1', prompt: 'My sister ___ a nurse.', options: ['am', 'is', 'are', 'be'], answer: 1 },
  { level: 'A1', prompt: 'Where ___ your parents from?', options: ['is', 'am', 'are', 'does'], answer: 2 },
  { level: 'A1', prompt: 'I have two ___.', options: ['brother', 'brothers', "brother's", 'brotheres'], answer: 1 },
  { level: 'A1', prompt: '___ you like coffee?', options: ['Are', 'Does', 'Do', 'Is'], answer: 2 },

  { level: 'A2', prompt: 'Last weekend, we ___ to the beach in Grand-Bassam.', options: ['go', 'goes', 'went', 'have gone'], answer: 2 },
  { level: 'A2', prompt: 'Abidjan is ___ than Yamoussoukro.', options: ['big', 'bigger', 'more big', 'the biggest'], answer: 1 },
  { level: 'A2', prompt: 'Is there ___ milk in the fridge?', options: ['some', 'a', 'any', 'many'], answer: 2 },
  { level: 'A2', prompt: 'I ___ TV when my friend called me.', options: ['watched', 'was watching', 'am watching', 'watch'], answer: 1 },

  { level: 'B1', prompt: 'I ___ in Cocody since 2019.', options: ['live', 'am living', 'have lived', 'lived'], answer: 2 },
  { level: 'B1', prompt: 'If it rains tomorrow, we ___ at home.', options: ['stay', 'will stay', 'would stay', 'stayed'], answer: 1 },
  { level: 'B1', prompt: 'This book ___ by a famous Ivorian author.', options: ['wrote', 'is writing', 'was written', 'has write'], answer: 2 },
  { level: 'B1', prompt: 'Could you tell me where ___?', options: ['is the station', 'the station is', 'is station', 'the station'], answer: 1 },

  { level: 'B2', prompt: 'If I ___ more time, I would learn another language.', options: ['have', 'had', 'will have', 'would have'], answer: 1 },
  { level: 'B2', prompt: 'When we arrived, the meeting ___.', options: ['already started', 'has already started', 'had already started', 'was already start'], answer: 2 },
  { level: 'B2', prompt: 'She suggested ___ the trip until next month.', options: ['to postpone', 'postponing', 'postpone', 'that postponing'], answer: 1 },
  { level: 'B2', prompt: 'I am not used to ___ up so early.', options: ['get', 'getting', 'got', 'have got'], answer: 1 },

  { level: 'C1', prompt: 'Not only ___ late, but he also forgot the documents.', options: ['he arrived', 'did he arrive', 'he did arrive', 'arrived he'], answer: 1 },
  { level: 'C1', prompt: 'Had I known about the traffic, I ___ earlier.', options: ['would leave', 'will have left', 'would have left', 'had left'], answer: 2 },
  { level: 'C1', prompt: 'The manager insisted that every report ___ before Friday.', options: ['is submitted', 'be submitted', 'will be submitted', 'was submitting'], answer: 1 },
  { level: 'C1', prompt: 'It is high time we ___ a decision.', options: ['make', 'made', 'will make', 'have made'], answer: 1 },
];

// Score total sur 20 vers niveau : 0–5 A1, 6–9 A2, 10–13 B1, 14–17 B2, 18–20 C1.
export const thresholds: { min: number; level: Level }[] = [
  { min: 18, level: 'C1' },
  { min: 14, level: 'B2' },
  { min: 10, level: 'B1' },
  { min: 6, level: 'A2' },
  { min: 0, level: 'A1' },
];

export const levels: Record<Level, { name: Txt; text: Txt; advice: Txt; course: string }> = {
  A1: {
    name: { fr: 'Débutant', en: 'Beginner' },
    text: {
      fr: 'Vous comprenez et utilisez des expressions familières et des phrases très simples. Vous pouvez vous présenter et poser des questions simples.',
      en: 'You understand and use familiar expressions and very simple sentences. You can introduce yourself and ask simple questions.',
    },
    advice: {
      fr: 'Nous vous recommandons l’Anglais général niveau A1 pour bâtir des bases solides, en petit groupe ou en cours individuels.',
      en: 'We recommend General English level A1 to build solid foundations, in a small group or one-to-one.',
    },
    course: 'general',
  },
  A2: {
    name: { fr: 'Élémentaire', en: 'Elementary' },
    text: {
      fr: 'Vous communiquez dans des situations simples et habituelles : achats, travail, famille, environnement proche.',
      en: 'You communicate in simple, everyday situations: shopping, work, family, your local area.',
    },
    advice: {
      fr: 'Nous vous recommandons l’Anglais général niveau A2, avec beaucoup de pratique orale pour gagner en aisance.',
      en: 'We recommend General English level A2, with lots of speaking practice to gain fluency.',
    },
    course: 'general',
  },
  B1: {
    name: { fr: 'Intermédiaire', en: 'Intermediate' },
    text: {
      fr: 'Vous vous débrouillez dans la plupart des situations, vous racontez une expérience et donnez votre avis simplement.',
      en: 'You can manage most situations, describe an experience and give your opinion simply.',
    },
    advice: {
      fr: 'Nous vous recommandons l’Anglais général B1 ou l’Anglais professionnel pour parler avec plus de précision au travail.',
      en: 'We recommend General English B1 or Business English to speak more precisely at work.',
    },
    course: 'pro',
  },
  B2: {
    name: { fr: 'Intermédiaire avancé', en: 'Upper intermediate' },
    text: {
      fr: 'Vous communiquez avec aisance sur des sujets variés, vous comprenez l’essentiel de textes complexes et argumentez clairement.',
      en: 'You communicate with ease on many topics, understand the main ideas of complex texts and argue clearly.',
    },
    advice: {
      fr: 'Nous vous recommandons l’Anglais professionnel ou une préparation TOEFL, IELTS ou TOEIC en cours individuels.',
      en: 'We recommend Business English or TOEFL, IELTS or TOEIC preparation in one-to-one lessons.',
    },
    course: 'individuel',
  },
  C1: {
    name: { fr: 'Avancé', en: 'Advanced' },
    text: {
      fr: 'Vous vous exprimez avec spontanéité et précision, dans un cadre professionnel, universitaire ou social.',
      en: 'You express yourself fluently and precisely, in professional, academic or social settings.',
    },
    advice: {
      fr: 'Nous vous recommandons des cours individuels ciblés : préparation d’examen, prise de parole en public ou anglais des affaires avancé.',
      en: 'We recommend targeted one-to-one lessons: exam preparation, public speaking or advanced business English.',
    },
    course: 'individuel',
  },
};

export const levelFor = (score: number): Level => thresholds.find((t) => score >= t.min)!.level;
