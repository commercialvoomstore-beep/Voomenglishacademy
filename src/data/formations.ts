import { route, type Lang, type Txt, type TxtList } from '../i18n/ui';

export type Mode = 'presentiel' | 'domicile' | 'en_ligne' | 'sur_site';
export type FormKind = 'inscription' | 'domicile' | 'entreprise';

export type Formation = {
  key: string;
  slug: Txt;
  tone: 'navy' | 'red' | 'sky' | 'amber';
  title: Txt;
  short: Txt;
  intro: Txt;
  objectives: TxtList;
  audience: TxtList;
  duration: Txt;
  frequency: Txt;
  levels: Txt;
  modes: Mode[];
  program: { title: Txt; text: Txt }[];
  // Tarif affiché. null affiche « Sur devis ».
  price: Txt | null;
  // Titre (50 à 60 caractères) et description (140 à 155 caractères) pour Google.
  meta: { title: Txt; description: Txt };
  form: FormKind;
  extra?: { title: Txt; text: Txt };
};

// Prix de départ affiché sur toutes les formations. Pour un prix propre à une formation, remplacez `fromPrice` par un texte dans les deux langues, ou par `null` pour afficher « Sur devis ».
const fromPrice: Txt = { fr: 'À partir de 50\u00a0000\u00a0FCFA', en: 'From 50,000 FCFA' };

export const formations: Formation[] = [
  {
    key: 'general',
    slug: { fr: 'anglais-general', en: 'general-english' },
    tone: 'navy',
    title: { fr: 'Anglais général', en: 'General English' },
    short: {
      fr: 'Des bases solides en grammaire, vocabulaire, compréhension et expression, du niveau A1 au C1.',
      en: 'Solid foundations in grammar, vocabulary, listening and speaking, from level A1 to C1.',
    },
    intro: {
      fr: "Le programme idéal pour apprendre ou reprendre l'anglais pas à pas. Vous progressez dans les quatre compétences (écouter, parler, lire, écrire) avec de la pratique orale à chaque séance, en petit groupe ou en individuel.",
      en: 'The ideal programme to learn English, or start again, step by step. You make progress in the four skills (listening, speaking, reading, writing) with speaking practice in every class, in a small group or one-to-one.',
    },
    objectives: {
      fr: [
        'Maîtriser la grammaire et les temps essentiels',
        'Enrichir votre vocabulaire du quotidien',
        'Comprendre des conversations, des vidéos et des textes',
        "Parler et écrire avec plus d'aisance et de confiance",
        'Valider chaque niveau du CECRL, de A1 à C1',
      ],
      en: [
        'Master essential grammar and tenses',
        'Build your everyday vocabulary',
        'Understand conversations, videos and texts',
        'Speak and write with more ease and confidence',
        'Complete each CEFR level, from A1 to C1',
      ],
    },
    audience: {
      fr: ["Adultes et étudiants qui débutent ou reprennent l'anglais", "Toute personne qui veut passer au niveau supérieur", 'Lycéens et étudiants qui veulent consolider leurs bases'],
      en: ['Adults and students who are starting or restarting English', 'Anyone who wants to reach the next level', 'High school and university students who want stronger foundations'],
    },
    duration: { fr: '8 à 12 semaines par niveau', en: '8 to 12 weeks per level' },
    frequency: { fr: '2 à 3 séances de 1h30 par semaine, en journée, en soirée ou le samedi', en: '2 to 3 classes of 1.5 hours per week, in the daytime, evenings or Saturdays' },
    levels: { fr: 'A1 à C1', en: 'A1 to C1' },
    modes: ['presentiel', 'en_ligne', 'domicile'],
    program: [
      { title: { fr: 'Diagnostic et objectifs', en: 'Assessment and goals' }, text: { fr: 'Test de niveau et plan de progression adapté.', en: 'Level test and a personal progress plan.' } },
      { title: { fr: 'Grammaire essentielle', en: 'Essential grammar' }, text: { fr: 'Temps verbaux, structure des phrases, questions et négations.', en: 'Tenses, sentence structure, questions and negatives.' } },
      { title: { fr: 'Vocabulaire thématique', en: 'Topic vocabulary' }, text: { fr: 'Famille, travail, voyages, santé, loisirs, actualité.', en: 'Family, work, travel, health, free time, current affairs.' } },
      { title: { fr: 'Compréhension orale et écrite', en: 'Listening and reading' }, text: { fr: 'Dialogues, audios, vidéos et textes authentiques.', en: 'Dialogues, audio, videos and authentic texts.' } },
      { title: { fr: 'Expression orale', en: 'Speaking' }, text: { fr: 'Jeux de rôle, débats et mises en situation à chaque séance.', en: 'Role plays, debates and real-life situations in every class.' } },
      { title: { fr: 'Évaluation de fin de niveau', en: 'End-of-level assessment' }, text: { fr: 'Test final et certificat de niveau VEA.', en: 'Final test and VEA level certificate.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Apprendre l’anglais à Abidjan (A1-C1) | Voomenglish Academy', en: 'Learn English in Abidjan (A1 to C1) | Voomenglish Academy' },
      description: {
        fr: 'Apprendre l’anglais à Abidjan dans notre école d’anglais de Cocody : petits groupes, niveaux A1 à C1, en journée, en soirée ou le samedi. Inscrivez-vous !',
        en: 'Learn English in Abidjan at our English school in Cocody: small groups, levels A1 to C1, daytime, evening or Saturday classes. Enrol now with us!',
      },
    },
    form: 'inscription',
  },
  {
    key: 'pro',
    slug: { fr: 'anglais-professionnel', en: 'business-english' },
    tone: 'red',
    title: { fr: 'Anglais professionnel', en: 'Business English' },
    short: {
      fr: "E-mails, réunions, présentations, négociation, entretien d'embauche : l'anglais dont vous avez besoin au travail.",
      en: 'Emails, meetings, presentations, negotiation, job interviews: the English you need at work.',
    },
    intro: {
      fr: "Gagnez en efficacité et en crédibilité dans un environnement international. Les cours partent de situations réelles de votre métier : vous repartez avec des phrases et des réflexes utilisables dès le lendemain.",
      en: 'Become more effective and credible in an international environment. Classes start from real situations in your job, so you leave with phrases and habits you can use the next day.',
    },
    objectives: {
      fr: [
        'Rédiger des e-mails et des documents professionnels clairs',
        'Participer activement aux réunions et aux appels',
        'Présenter un projet ou des résultats avec assurance',
        'Négocier et argumenter avec des partenaires étrangers',
        "Réussir un entretien d'embauche et rédiger un CV en anglais",
      ],
      en: [
        'Write clear professional emails and documents',
        'Take an active part in meetings and calls',
        'Present a project or results with confidence',
        'Negotiate and argue your case with foreign partners',
        'Succeed in a job interview and write a CV in English',
      ],
    },
    audience: {
      fr: ['Salariés, cadres et managers', 'Entrepreneurs et commerciaux', 'Jeunes diplômés et candidats à un poste'],
      en: ['Employees, executives and managers', 'Entrepreneurs and sales people', 'Recent graduates and job seekers'],
    },
    duration: { fr: '8 à 10 semaines (environ 30 heures)', en: '8 to 10 weeks (about 30 hours)' },
    frequency: { fr: '2 séances de 1h30 par semaine, en soirée ou le samedi', en: '2 classes of 1.5 hours per week, evenings or Saturdays' },
    levels: { fr: 'A2 à C1', en: 'A2 to C1' },
    modes: ['presentiel', 'en_ligne', 'domicile'],
    program: [
      { title: { fr: 'Communication écrite', en: 'Written communication' }, text: { fr: 'E-mails, comptes rendus, rapports et messages professionnels.', en: 'Emails, minutes, reports and professional messages.' } },
      { title: { fr: 'Réunions et appels', en: 'Meetings and calls' }, text: { fr: 'Prendre la parole, donner son avis, reformuler, conclure.', en: 'Speaking up, giving opinions, rephrasing, wrapping up.' } },
      { title: { fr: 'Présentations', en: 'Presentations' }, text: { fr: 'Structurer son discours et répondre aux questions.', en: 'Structuring your talk and answering questions.' } },
      { title: { fr: 'Négociation', en: 'Negotiation' }, text: { fr: 'Proposer, argumenter, trouver un accord.', en: 'Making proposals, arguing, reaching an agreement.' } },
      { title: { fr: 'Entretien et CV', en: 'Interview and CV' }, text: { fr: 'Se présenter, valoriser son parcours, préparer les questions difficiles.', en: 'Introducing yourself, showcasing your experience, preparing for tough questions.' } },
      { title: { fr: 'Small talk et networking', en: 'Small talk and networking' }, text: { fr: 'Échanger avec aisance lors des événements professionnels.', en: 'Chatting with ease at professional events.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Anglais professionnel et cours du soir Abidjan | VEA', en: 'Business English and evening classes in Abidjan | VEA' },
      description: {
        fr: 'Cours d’anglais du soir à Abidjan pour travailleurs : e-mails, réunions et présentations. 2 séances par semaine, en soirée ou le samedi. Inscrivez-vous !',
        en: 'Evening English classes in Abidjan for working people: emails, meetings and presentations. 2 classes a week, in the evening or on Saturday. Enrol today!',
      },
    },
    form: 'inscription',
  },
  {
    key: 'individuel',
    slug: { fr: 'cours-individuels', en: 'one-to-one-lessons' },
    tone: 'sky',
    title: { fr: 'Cours individuels', en: 'One-to-one lessons' },
    short: {
      fr: 'Un coaching 100 % personnalisé, à vos horaires, pour un objectif précis : voyage, entretien, TOEFL, IELTS ou TOEIC.',
      en: 'Fully personalised coaching, on your schedule, for a clear goal: travel, interview, TOEFL, IELTS or TOEIC.',
    },
    intro: {
      fr: "Votre formateur construit chaque séance autour de vos besoins. C'est la formule la plus rapide pour atteindre un objectif précis ou préparer un examen à une date donnée.",
      en: 'Your trainer builds every lesson around your needs. It is the fastest way to reach a specific goal or to prepare for an exam by a given date.',
    },
    objectives: {
      fr: [
        'Progresser vite grâce à un suivi entièrement individuel',
        'Préparer un voyage, un entretien ou une prise de poste',
        "Préparer le TOEFL, l'IELTS ou le TOEIC avec des examens blancs",
        'Travailler vos points faibles en priorité',
      ],
      en: [
        'Make fast progress with fully individual support',
        'Prepare for a trip, an interview or a new job',
        'Prepare for the TOEFL, IELTS or TOEIC with mock exams',
        'Work on your weak points first',
      ],
    },
    audience: {
      fr: ['Personnes aux emplois du temps chargés', 'Candidats aux examens TOEFL, IELTS et TOEIC', 'Apprenants qui préfèrent un rythme sur mesure'],
      en: ['People with busy schedules', 'TOEFL, IELTS and TOEIC candidates', 'Learners who prefer a tailor-made pace'],
    },
    duration: { fr: "À la carte, par packs d'heures", en: 'Flexible, in packs of hours' },
    frequency: { fr: 'Selon vos disponibilités, du lundi au samedi', en: 'When it suits you, Monday to Saturday' },
    levels: { fr: 'Tous niveaux', en: 'All levels' },
    modes: ['presentiel', 'domicile', 'en_ligne'],
    program: [
      { title: { fr: 'Bilan initial', en: 'Initial assessment' }, text: { fr: "Test, entretien et définition d'un objectif mesurable.", en: 'Test, interview and a measurable goal.' } },
      { title: { fr: 'Plan personnalisé', en: 'Personal plan' }, text: { fr: 'Contenu et rythme adaptés à votre objectif et à votre agenda.', en: 'Content and pace matched to your goal and your diary.' } },
      { title: { fr: 'Séances ciblées', en: 'Targeted lessons' }, text: { fr: 'Oral, compréhension, grammaire ou vocabulaire, selon vos besoins.', en: 'Speaking, listening, grammar or vocabulary, as you need.' } },
      { title: { fr: 'Préparation aux examens', en: 'Exam preparation' }, text: { fr: 'Méthode, stratégies et examens blancs TOEFL, IELTS ou TOEIC.', en: 'Method, strategies and TOEFL, IELTS or TOEIC mock exams.' } },
      { title: { fr: 'Bilans réguliers', en: 'Regular reviews' }, text: { fr: 'Mesure des progrès et ajustement du plan.', en: 'Progress checks and plan updates.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Cours particulier d’anglais Abidjan avec un coach | VEA', en: 'Private English lessons Abidjan with a coach | VEA' },
      description: {
        fr: 'Cours particulier d’anglais à Abidjan avec un coach ou professeur d’anglais particulier : vos horaires, au centre, en ligne ou chez vous. Écrivez-nous !',
        en: 'Private English lessons in Abidjan with a personal coach or tutor: your schedule, at our centre, online or at your home. Message us for a free quote!',
      },
    },
    form: 'inscription',
  },
  {
    key: 'domicile',
    slug: { fr: 'cours-a-domicile', en: 'home-lessons' },
    tone: 'amber',
    title: { fr: 'Cours à domicile', en: 'Home lessons' },
    short: {
      fr: "Le formateur se déplace chez vous, à Cocody et dans les environs d'Abidjan, aux horaires qui vous conviennent.",
      en: 'The trainer comes to your home, in Cocody and around Abidjan, at times that suit you.',
    },
    intro: {
      fr: "Apprenez l'anglais dans le confort de votre maison. Le formateur vient chez vous, pour un cours individuel ou en petit groupe familial, avec un programme adapté à chaque apprenant, enfant ou adulte.",
      en: 'Learn English in the comfort of your home. The trainer comes to you, for a one-to-one class or a small family group, with a programme adapted to each learner, child or adult.',
    },
    objectives: {
      fr: [
        'Gagner du temps : aucun déplacement',
        'Un programme adapté à chaque membre de la famille',
        'Apprendre dans un cadre familier et rassurant',
        'Des horaires flexibles, y compris en soirée et le week-end',
      ],
      en: [
        'Save time: no travel',
        'A programme adapted to each family member',
        'Learn in a familiar, reassuring setting',
        'Flexible times, including evenings and weekends',
      ],
    },
    audience: {
      fr: ['Adultes qui préfèrent apprendre chez eux', 'Enfants et adolescents (cours ludiques ou soutien scolaire)', 'Familles qui souhaitent un cours en petit groupe'],
      en: ['Adults who prefer to learn at home', 'Children and teenagers (fun classes or school support)', 'Families who want a small group class'],
    },
    duration: { fr: "Au mois ou par packs d'heures", en: 'Monthly or in packs of hours' },
    frequency: { fr: '1 à 3 séances par semaine, horaires flexibles', en: '1 to 3 classes per week, flexible times' },
    levels: { fr: 'Tous niveaux, enfants et adultes', en: 'All levels, children and adults' },
    modes: ['domicile'],
    program: [
      { title: { fr: 'Votre demande', en: 'Your request' }, text: { fr: 'Vous indiquez votre adresse, vos créneaux et vos objectifs.', en: 'You tell us your address, your time slots and your goals.' } },
      { title: { fr: "Séance d'évaluation", en: 'Assessment lesson' }, text: { fr: 'Le formateur évalue le niveau et fixe les objectifs avec vous.', en: 'The trainer assesses the level and sets goals with you.' } },
      { title: { fr: 'Cours réguliers', en: 'Regular lessons' }, text: { fr: "Séances interactives avec des supports adaptés à l'âge et au niveau.", en: 'Interactive lessons with materials suited to age and level.' } },
      { title: { fr: 'Suivi et retours', en: 'Follow-up and feedback' }, text: { fr: 'Point régulier sur les progrès, avec les parents pour les enfants.', en: 'Regular progress updates, with parents for children.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Cours d’anglais à domicile Abidjan dès 50\u00a0000\u00a0FCFA | VEA', en: 'English lessons at home Abidjan from 50,000 FCFA | VEA' },
      description: {
        fr: 'Cours d’anglais à domicile à Abidjan : un professeur d’anglais particulier vient chez vous, dans toutes les communes selon disponibilité. Devis gratuit !',
        en: 'English lessons at home in Abidjan: a private English teacher comes to you in every district, depending on availability. Flexible hours, free quote!',
      },
    },
    form: 'domicile',
    extra: {
      title: { fr: 'Zones couvertes', en: 'Areas covered' },
      text: {
        fr: 'Cocody et ses quartiers (Riviera, Angré, Deux-Plateaux, Palmeraie…) et les communes voisines selon les disponibilités des formateurs.',
        en: 'Cocody and its neighbourhoods (Riviera, Angré, Deux-Plateaux, Palmeraie…) and nearby districts, depending on trainer availability.',
      },
    },
  },
  {
    key: 'entreprise',
    slug: { fr: 'anglais-entreprise', en: 'corporate-training' },
    tone: 'navy',
    title: { fr: 'Anglais pour entreprise', en: 'Corporate English training' },
    short: {
      fr: 'Des formations sur mesure pour vos équipes, sur site ou en ligne, avec devis personnalisé et rapports de progression.',
      en: 'Tailor-made training for your teams, on site or online, with a personalised quote and progress reports.',
    },
    intro: {
      fr: "Développez les compétences en anglais de vos collaborateurs avec un programme construit autour de votre secteur et de vos objectifs. Nous intervenons dans vos locaux ou en ligne, avec un suivi clair pour vos ressources humaines.",
      en: 'Develop the English skills of your staff with a programme built around your sector and your goals. We teach at your premises or online, with clear reporting for your HR team.',
    },
    objectives: {
      fr: [
        'Évaluer le niveau de chaque collaborateur',
        "Construire un programme adapté à votre secteur d'activité",
        'Améliorer la communication avec vos clients et partenaires internationaux',
        'Suivre les progrès grâce à des rapports réguliers',
      ],
      en: [
        'Assess the level of each employee',
        'Build a programme adapted to your sector',
        'Improve communication with international clients and partners',
        'Track progress with regular reports',
      ],
    },
    audience: {
      fr: ['Entreprises, PME et start-up', 'ONG, institutions et organisations internationales', 'Services RH et responsables formation'],
      en: ['Companies, SMEs and start-ups', 'NGOs, institutions and international organisations', 'HR departments and training managers'],
    },
    duration: { fr: 'Selon le programme défini ensemble', en: 'Based on the programme we agree on' },
    frequency: { fr: "Planning adapté à l'organisation de vos équipes", en: 'Schedule adapted to your teams' },
    levels: { fr: 'Tous niveaux, en groupes homogènes', en: 'All levels, in groups of similar level' },
    modes: ['sur_site', 'en_ligne'],
    program: [
      { title: { fr: 'Analyse des besoins', en: 'Needs analysis' }, text: { fr: 'Échange avec vos responsables et test de niveau des équipes.', en: 'Discussion with your managers and level tests for your teams.' } },
      { title: { fr: 'Programme sur mesure', en: 'Tailor-made programme' }, text: { fr: 'Objectifs, contenus métier, calendrier et format.', en: 'Goals, job-specific content, calendar and format.' } },
      { title: { fr: 'Formation', en: 'Training' }, text: { fr: 'Séances dans vos locaux ou en ligne, en groupe ou en individuel.', en: 'Classes at your premises or online, in groups or one-to-one.' } },
      { title: { fr: 'Suivi et rapports', en: 'Follow-up and reports' }, text: { fr: 'Présences, évaluations et rapport de progression pour chaque participant.', en: 'Attendance, assessments and a progress report for each participant.' } },
      { title: { fr: 'Bilan final', en: 'Final review' }, text: { fr: 'Évaluation finale et attestations de formation.', en: 'Final assessment and training certificates.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Cabinet de formation en anglais Abidjan, entreprises | VEA', en: 'English training company in Abidjan for businesses | VEA' },
      description: {
        fr: 'Cabinet de formation en anglais à Abidjan pour entreprises : cours sur site au Plateau ou à Cocody, ou en ligne, avec un planning adapté. Devis gratuit !',
        en: 'English training for companies in Abidjan: on-site courses in Plateau or Cocody, or online, with a schedule that fits your teams. Free quote today!',
      },
    },
    form: 'entreprise',
  },
  {
    key: 'bootcamp',
    slug: { fr: 'bootcamp-anglais', en: 'english-bootcamp' },
    tone: 'red',
    title: { fr: 'Bootcamp intensif', en: 'Intensive bootcamp' },
    short: {
      fr: 'Un programme intensif de quelques semaines pour progresser vite, en groupe motivé, avec une évaluation finale.',
      en: 'An intensive programme over a few weeks to progress fast, in a motivated group, with a final assessment.',
    },
    intro: {
      fr: "Vous avez un objectif proche : voyage, nouveau poste, examen ? Le bootcamp concentre l'apprentissage sur quelques semaines, avec un rythme soutenu, beaucoup de pratique et des objectifs clairs dès le premier jour.",
      en: 'Do you have a goal coming up soon: a trip, a new job, an exam? The bootcamp concentrates learning into a few weeks, with a fast pace, lots of practice and clear goals from day one.',
    },
    objectives: {
      fr: [
        'Progresser rapidement en peu de temps',
        "Pratiquer l'oral de façon intensive",
        'Atteindre un objectif défini dès le départ',
        'Valider vos acquis avec une évaluation finale',
      ],
      en: [
        'Make rapid progress in a short time',
        'Practise speaking intensively',
        'Reach a goal set at the start',
        'Confirm what you learned with a final assessment',
      ],
    },
    audience: {
      fr: ['Étudiants pendant les vacances', 'Professionnels avec une échéance proche', "Toute personne motivée, prête à s'investir"],
      en: ['Students during the holidays', 'Professionals with a deadline coming up', 'Anyone motivated and ready to commit'],
    },
    duration: { fr: '4 à 6 semaines', en: '4 to 6 weeks' },
    frequency: { fr: '4 à 5 séances par semaine', en: '4 to 5 classes per week' },
    levels: { fr: 'A2 à B2', en: 'A2 to B2' },
    modes: ['presentiel', 'en_ligne'],
    program: [
      { title: { fr: 'Lancement', en: 'Kick-off' }, text: { fr: 'Test de niveau, objectifs individuels et constitution du groupe.', en: 'Level test, personal goals and group set-up.' } },
      { title: { fr: 'Immersion', en: 'Immersion' }, text: { fr: 'Pratique orale quotidienne, ateliers et mises en situation.', en: 'Daily speaking practice, workshops and real-life situations.' } },
      { title: { fr: 'Projets', en: 'Projects' }, text: { fr: 'Présentations, débats et défis en équipe.', en: 'Presentations, debates and team challenges.' } },
      { title: { fr: 'Évaluation finale', en: 'Final assessment' }, text: { fr: 'Test, présentation orale et certificat VEA.', en: 'Test, oral presentation and VEA certificate.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Cours d’anglais intensif Abidjan en 4 à 6 semaines | VEA', en: 'Intensive English course Abidjan in 4 to 6 weeks | VEA' },
      description: {
        fr: 'Cours d’anglais intensif à Abidjan : bootcamp de 4 à 6 semaines, 4 à 5 séances par semaine, à Cocody ou en ligne, avec évaluation finale. Inscrivez-vous !',
        en: 'Intensive English course in Abidjan: a 4 to 6 week bootcamp with 4 to 5 classes a week, in Cocody or online, with a final assessment. Enrol today!',
      },
    },
    form: 'inscription',
  },
  {
    key: 'enfants',
    slug: { fr: 'cours-enfants', en: 'kids-english' },
    tone: 'amber',
    title: { fr: 'Cours pour enfants', en: "Kids' English" },
    short: {
      fr: "Une méthode ludique avec jeux, chansons et histoires, par tranche d'âge, avec des retours réguliers aux parents.",
      en: 'A fun method with games, songs and stories, by age group, with regular feedback for parents.',
    },
    intro: {
      fr: "Les enfants apprennent l'anglais en s'amusant. Jeux, chansons, histoires et activités créatives leur donnent envie de parler, et les parents reçoivent des retours réguliers sur leurs progrès.",
      en: 'Children learn English while having fun. Games, songs, stories and creative activities make them want to speak, and parents get regular feedback on their progress.',
    },
    objectives: {
      fr: [
        "Donner le goût de l'anglais dès le plus jeune âge",
        "Développer l'écoute et la prononciation",
        'Acquérir du vocabulaire et des phrases simples',
        'Prendre confiance pour parler',
        'Renforcer les résultats scolaires en anglais',
      ],
      en: [
        'Spark a love of English from an early age',
        'Develop listening and pronunciation',
        'Learn vocabulary and simple sentences',
        'Build the confidence to speak',
        'Improve school results in English',
      ],
    },
    audience: {
      fr: ['Enfants de 4 à 7 ans (éveil)', 'Enfants de 8 à 11 ans (primaire)', 'Préadolescents de 12 à 15 ans (collège)'],
      en: ['Children aged 4 to 7 (discovery)', 'Children aged 8 to 11 (primary)', 'Pre-teens aged 12 to 15 (secondary)'],
    },
    duration: { fr: 'Par trimestre, selon le calendrier scolaire', en: 'Per term, following the school calendar' },
    frequency: { fr: '1 à 2 séances par semaine (mercredi, samedi ou à domicile)', en: '1 to 2 classes per week (Wednesday, Saturday or at home)' },
    levels: { fr: "Par tranche d'âge", en: 'By age group' },
    modes: ['presentiel', 'domicile', 'en_ligne'],
    program: [
      { title: { fr: 'Jeux et chansons', en: 'Games and songs' }, text: { fr: 'Apprendre le vocabulaire en bougeant et en chantant.', en: 'Learning vocabulary by moving and singing.' } },
      { title: { fr: 'Histoires', en: 'Stories' }, text: { fr: "Lecture et écoute d'histoires adaptées à l'âge.", en: 'Reading and listening to age-appropriate stories.' } },
      { title: { fr: 'Activités créatives', en: 'Creative activities' }, text: { fr: 'Dessins, petits projets et jeux de rôle.', en: 'Drawing, small projects and role plays.' } },
      { title: { fr: 'Soutien scolaire', en: 'School support' }, text: { fr: "Révision des notions vues à l'école, pour les plus grands.", en: 'Revising what they learn at school, for older children.' } },
      { title: { fr: 'Retours aux parents', en: 'Feedback for parents' }, text: { fr: 'Bilan régulier et conseils pour pratiquer à la maison.', en: 'Regular reports and tips to practise at home.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Cours d’anglais pour enfants Abidjan, Cocody | VEA', en: 'English classes for kids in Abidjan (Cocody) | VEA' },
      description: {
        fr: 'Cours d’anglais pour enfants à Abidjan : méthode ludique, le mercredi, le samedi ou à domicile, avec soutien scolaire. Test gratuit, inscrivez-vous !',
        en: 'English classes for kids in Abidjan: a fun method, on Wednesdays, Saturdays or at home, with school support. Free level test, enrol your child today!',
      },
    },
    form: 'inscription',
  },
  {
    key: 'en-ligne',
    slug: { fr: 'cours-en-ligne', en: 'online-classes' },
    tone: 'sky',
    title: { fr: 'Cours en ligne', en: 'Online classes' },
    short: {
      fr: 'Des sessions en direct sur Zoom ou Google Meet, avec replays et supports numériques, accessibles de partout.',
      en: 'Live sessions on Zoom or Google Meet, with replays and digital materials, available from anywhere.',
    },
    intro: {
      fr: "Suivez vos cours en direct avec un formateur, où que vous soyez : à Abidjan, ailleurs en Côte d'Ivoire ou à l'étranger. Les replays et les supports numériques vous permettent de réviser à votre rythme.",
      en: 'Take live classes with a trainer wherever you are: in Abidjan, elsewhere in Côte d’Ivoire or abroad. Replays and digital materials let you revise at your own pace.',
    },
    objectives: {
      fr: [
        'Apprendre de partout, sans déplacement',
        'Échanger en direct avec un formateur',
        'Revoir les séances grâce aux replays',
        'Réviser avec des supports et des exercices numériques',
      ],
      en: [
        'Learn from anywhere, without travelling',
        'Interact live with a trainer',
        'Watch lessons again with replays',
        'Revise with digital materials and exercises',
      ],
    },
    audience: {
      fr: ['Professionnels souvent en déplacement', "Apprenants hors d'Abidjan ou à l'étranger", 'Toute personne qui préfère apprendre depuis chez elle'],
      en: ['Professionals who travel often', 'Learners outside Abidjan or abroad', 'Anyone who prefers to learn from home'],
    },
    duration: { fr: 'Selon la formule choisie', en: 'Depending on the chosen plan' },
    frequency: { fr: '2 à 3 séances par semaine, horaires flexibles', en: '2 to 3 classes per week, flexible times' },
    levels: { fr: 'A1 à C1', en: 'A1 to C1' },
    modes: ['en_ligne'],
    program: [
      { title: { fr: 'Prise en main', en: 'Getting started' }, text: { fr: 'Test de niveau en ligne et prise en main de Zoom ou Google Meet.', en: 'Online level test and a quick start with Zoom or Google Meet.' } },
      { title: { fr: 'Sessions en direct', en: 'Live sessions' }, text: { fr: 'Cours interactifs, en individuel ou en petit groupe.', en: 'Interactive classes, one-to-one or in a small group.' } },
      { title: { fr: 'Replays', en: 'Replays' }, text: { fr: 'Accès aux enregistrements pour réviser.', en: 'Access to recordings for revision.' } },
      { title: { fr: 'Supports numériques', en: 'Digital materials' }, text: { fr: 'Fiches, exercices et quiz en ligne.', en: 'Worksheets, exercises and online quizzes.' } },
      { title: { fr: 'Suivi', en: 'Follow-up' }, text: { fr: 'Évaluations régulières et certificat de fin de formation.', en: 'Regular assessments and an end-of-course certificate.' } },
    ],
    price: fromPrice,
    meta: {
      title: { fr: 'Cours d’anglais en ligne Côte d’Ivoire, à distance | VEA', en: 'Online English courses Ivory Coast, distance classes | VEA' },
      description: {
        fr: 'Cours d’anglais en ligne en Côte d’Ivoire et à distance depuis Abidjan : cours en direct, horaires flexibles, dès 50\u00a0000\u00a0FCFA. Inscrivez-vous !',
        en: 'Online English courses in Ivory Coast and distance classes from Abidjan: live lessons on Zoom or Meet, flexible hours, from 50,000 FCFA. Enrol today!',
      },
    },
    form: 'inscription',
  },
];

export const formationByKey = (key: string) => formations.find((f) => f.key === key);
export const courseHref = (f: Formation, lang: Lang) => route('courses', lang) + f.slug[lang] + '/';
