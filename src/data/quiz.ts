import type { Txt } from '../i18n/ui';

export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

// Les questions sont en anglais dans les deux langues du site. La consigne est traduite.
// answer : position de la bonne réponse dans options (0 = première).
// topic et explain : point de grammaire et explication, montrés dans la correction à la fin du test.
export const questions: { level: Level; prompt: string; options: string[]; answer: number; topic: Txt; explain: Txt }[] = [
  {
    level: 'A1', prompt: 'My sister ___ a nurse.', options: ['am', 'is', 'are', 'be'], answer: 1,
    topic: { fr: '« To be » au présent', en: '"To be" in the present' },
    explain: {
      fr: '« My sister » = she (3e personne du singulier) : on utilise « is ». « am » va avec I, « are » avec you, we et they.',
      en: '"My sister" = she (third person singular), so we use "is". "am" goes with I, "are" goes with you, we and they.',
    },
  },
  {
    level: 'A1', prompt: 'Where ___ your parents from?', options: ['is', 'am', 'are', 'does'], answer: 2,
    topic: { fr: 'Questions avec « to be »', en: 'Questions with "to be"' },
    explain: {
      fr: '« your parents » est au pluriel (they) : on utilise « are ». Dans une question avec « to be », le verbe vient avant le sujet.',
      en: '"your parents" is plural (they), so we use "are". In a question with "to be", the verb comes before the subject.',
    },
  },
  {
    level: 'A1', prompt: 'I have two ___.', options: ['brother', 'brothers', "brother's", 'brotheres'], answer: 1,
    topic: { fr: 'Pluriel des noms', en: 'Plural nouns' },
    explain: {
      fr: 'Après un nombre supérieur à un, le nom prend un « s » : two brothers. « brother’s » marque la possession (le … de mon frère).',
      en: 'After a number above one, the noun takes an "s": two brothers. "brother’s" shows possession.',
    },
  },
  {
    level: 'A1', prompt: '___ you like coffee?', options: ['Are', 'Does', 'Do', 'Is'], answer: 2,
    topic: { fr: 'Questions au présent simple', en: 'Present simple questions' },
    explain: {
      fr: 'Au présent simple, la question commence par « Do » (I, you, we, they) ou « Does » (he, she, it). Ici, le sujet est « you ».',
      en: 'In the present simple, a question starts with "Do" (I, you, we, they) or "Does" (he, she, it). Here, the subject is "you".',
    },
  },

  {
    level: 'A2', prompt: 'Last weekend, we ___ to the beach in Grand-Bassam.', options: ['go', 'goes', 'went', 'have gone'], answer: 2,
    topic: { fr: 'Prétérit des verbes irréguliers', en: 'Past simple: irregular verbs' },
    explain: {
      fr: '« Last weekend » est un moment terminé du passé : on utilise le prétérit. « go » est irrégulier : go, went, gone.',
      en: '"Last weekend" is a finished time in the past, so we use the past simple. "go" is irregular: go, went, gone.',
    },
  },
  {
    level: 'A2', prompt: 'Abidjan is ___ than Yamoussoukro.', options: ['big', 'bigger', 'more big', 'the biggest'], answer: 1,
    topic: { fr: 'Comparatif', en: 'Comparatives' },
    explain: {
      fr: 'Avec « than », on utilise le comparatif. Pour un adjectif court comme « big », on ajoute « -er » et on double le g : bigger.',
      en: 'With "than", we use the comparative. For a short adjective such as "big", we add "-er" and double the g: bigger.',
    },
  },
  {
    level: 'A2', prompt: 'Is there ___ milk in the fridge?', options: ['some', 'a', 'any', 'many'], answer: 2,
    topic: { fr: 'Some et any', en: 'Some and any' },
    explain: {
      fr: 'Dans les questions et les phrases négatives, on utilise en général « any ». « milk » est indénombrable : pas de « a » ni de « many ».',
      en: 'In questions and negative sentences, we usually use "any". "milk" is uncountable, so "a" and "many" are not possible.',
    },
  },
  {
    level: 'A2', prompt: 'I ___ TV when my friend called me.', options: ['watched', 'was watching', 'am watching', 'watch'], answer: 1,
    topic: { fr: 'Past continuous', en: 'Past continuous' },
    explain: {
      fr: 'Une action en cours dans le passé est interrompue par une action courte (« called »). L’action en cours se met au past continuous : was watching.',
      en: 'An action in progress in the past is interrupted by a short action ("called"). The action in progress takes the past continuous: was watching.',
    },
  },

  {
    level: 'B1', prompt: 'I ___ in Cocody since 2019.', options: ['live', 'am living', 'have lived', 'lived'], answer: 2,
    topic: { fr: 'Present perfect avec « since »', en: 'Present perfect with "since"' },
    explain: {
      fr: 'L’action a commencé dans le passé et continue aujourd’hui. Avec « since » (depuis), on utilise le present perfect : I have lived. On ne dit pas « I live since ».',
      en: 'The action started in the past and continues today. With "since", we use the present perfect: I have lived. We do not say "I live since".',
    },
  },
  {
    level: 'B1', prompt: 'If it rains tomorrow, we ___ at home.', options: ['stay', 'will stay', 'would stay', 'stayed'], answer: 1,
    topic: { fr: 'Conditionnel 1 (futur possible)', en: 'First conditional' },
    explain: {
      fr: 'Pour une situation possible dans le futur : If + présent, puis will + verbe. If it rains, we will stay.',
      en: 'For a possible situation in the future: If + present, then will + verb. If it rains, we will stay.',
    },
  },
  {
    level: 'B1', prompt: 'This book ___ by a famous Ivorian author.', options: ['wrote', 'is writing', 'was written', 'has write'], answer: 2,
    topic: { fr: 'Voix passive', en: 'The passive' },
    explain: {
      fr: 'Le livre ne fait pas l’action, il la subit : on utilise le passif, be + participe passé (was written). « by » introduit l’auteur.',
      en: 'The book does not do the action, it receives it. We use the passive: be + past participle (was written). "by" introduces the author.',
    },
  },
  {
    level: 'B1', prompt: 'Could you tell me where ___?', options: ['is the station', 'the station is', 'is station', 'the station'], answer: 1,
    topic: { fr: 'Questions indirectes', en: 'Indirect questions' },
    explain: {
      fr: 'Après « Could you tell me », la question devient indirecte : le sujet vient avant le verbe, comme dans une phrase normale (where the station is).',
      en: 'After "Could you tell me", the question becomes indirect: the subject comes before the verb, as in a normal sentence (where the station is).',
    },
  },

  {
    level: 'B2', prompt: 'If I ___ more time, I would learn another language.', options: ['have', 'had', 'will have', 'would have'], answer: 1,
    topic: { fr: 'Conditionnel 2 (situation imaginaire)', en: 'Second conditional' },
    explain: {
      fr: 'Pour une situation imaginaire au présent : If + prétérit, puis would + verbe. If I had more time, I would learn…',
      en: 'For an imaginary situation in the present: If + past simple, then would + verb. If I had more time, I would learn…',
    },
  },
  {
    level: 'B2', prompt: 'When we arrived, the meeting ___.', options: ['already started', 'has already started', 'had already started', 'was already start'], answer: 2,
    topic: { fr: 'Past perfect', en: 'Past perfect' },
    explain: {
      fr: 'La réunion a commencé avant notre arrivée. Pour la plus ancienne de deux actions passées, on utilise le past perfect : had + participe passé.',
      en: 'The meeting started before we arrived. For the earlier of two past actions, we use the past perfect: had + past participle.',
    },
  },
  {
    level: 'B2', prompt: 'She suggested ___ the trip until next month.', options: ['to postpone', 'postponing', 'postpone', 'that postponing'], answer: 1,
    topic: { fr: 'Verbe + -ing (suggest)', en: 'Verb + -ing (suggest)' },
    explain: {
      fr: 'Après « suggest », on utilise la forme en -ing (ou « that » + sujet + verbe). On ne dit pas « suggest to postpone ».',
      en: 'After "suggest", we use the -ing form (or "that" + subject + verb). We do not say "suggest to postpone".',
    },
  },
  {
    level: 'B2', prompt: 'I am not used to ___ up so early.', options: ['get', 'getting', 'got', 'have got'], answer: 1,
    topic: { fr: '« Be used to » + -ing', en: '"Be used to" + -ing' },
    explain: {
      fr: 'Dans « be used to » (être habitué à), « to » est une préposition : il est suivi de la forme en -ing. À ne pas confondre avec « used to » + verbe (habitude passée).',
      en: 'In "be used to", "to" is a preposition, so the -ing form follows it. Do not confuse it with "used to" + verb (a past habit).',
    },
  },

  {
    level: 'C1', prompt: 'Not only ___ late, but he also forgot the documents.', options: ['he arrived', 'did he arrive', 'he did arrive', 'arrived he'], answer: 1,
    topic: { fr: 'Inversion après « Not only »', en: 'Inversion after "Not only"' },
    explain: {
      fr: 'Quand la phrase commence par une expression négative comme « Not only », on inverse le sujet et l’auxiliaire, comme dans une question : did he arrive.',
      en: 'When a sentence starts with a negative expression such as "Not only", we invert the subject and the auxiliary, as in a question: did he arrive.',
    },
  },
  {
    level: 'C1', prompt: 'Had I known about the traffic, I ___ earlier.', options: ['would leave', 'will have left', 'would have left', 'had left'], answer: 2,
    topic: { fr: 'Conditionnel 3 (passé imaginaire)', en: 'Third conditional' },
    explain: {
      fr: '« Had I known » = « If I had known » : une situation imaginaire dans le passé. La conséquence se construit avec would have + participe passé : would have left.',
      en: '"Had I known" = "If I had known": an imaginary situation in the past. The result uses would have + past participle: would have left.',
    },
  },
  {
    level: 'C1', prompt: 'The manager insisted that every report ___ before Friday.', options: ['is submitted', 'be submitted', 'will be submitted', 'was submitting'], answer: 1,
    topic: { fr: 'Subjonctif (insist that)', en: 'The subjunctive (insist that)' },
    explain: {
      fr: 'Après « insist that », « suggest that » ou « demand that », l’anglais soutenu utilise le subjonctif : la base verbale, sans « s ». Ici au passif : be submitted.',
      en: 'After "insist that", "suggest that" or "demand that", formal English uses the subjunctive: the base form of the verb, with no "s". Here in the passive: be submitted.',
    },
  },
  {
    level: 'C1', prompt: 'It is high time we ___ a decision.', options: ['make', 'made', 'will make', 'have made'], answer: 1,
    topic: { fr: '« It is high time » + prétérit', en: '"It is high time" + past simple' },
    explain: {
      fr: 'Après « It is high time » (il est grand temps), on utilise le prétérit, même pour parler du présent : It is high time we made a decision.',
      en: 'After "It is high time", we use the past simple, even to talk about the present: It is high time we made a decision.',
    },
  },
];

// Score total sur 20 vers niveau : 0–5 A1, 6–9 A2, 10–13 B1, 14–17 B2, 18–20 C1.
export const thresholds: { min: number; level: Level }[] = [
  { min: 18, level: 'C1' },
  { min: 14, level: 'B2' },
  { min: 10, level: 'B1' },
  { min: 6, level: 'A2' },
  { min: 0, level: 'A1' },
];

// cheer : titre d'encouragement en haut du résultat.
export const levels: Record<Level, { name: Txt; cheer: Txt; text: Txt; advice: Txt; course: string }> = {
  A1: {
    name: { fr: 'Débutant', en: 'Beginner' },
    cheer: { fr: 'Chaque expert a commencé ici !', en: 'Every expert started here!' },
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
    cheer: { fr: 'Beau début, continuez !', en: 'Nice start, keep going!' },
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
    cheer: { fr: 'Bon travail !', en: 'Good work!' },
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
    cheer: { fr: 'Très bon résultat !', en: 'Great result!' },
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
    cheer: { fr: 'Excellent, bravo !', en: 'Excellent, well done!' },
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
