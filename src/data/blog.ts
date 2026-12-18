import { route, type Lang, type Txt } from '../i18n/ui';

type Section = { h?: string; p?: string[]; ul?: string[] };

export type Post = {
  key: string;
  slug: Txt;
  date: string; // AAAA-MM-JJ
  category: Txt;
  title: Txt;
  description: Txt;
  // Titre (50 à 60 caractères) et description (140 à 155 caractères) pour Google.
  meta: { title: Txt; description: Txt };
  body: { fr: Section[]; en: Section[] };
};

export const posts: Post[] = [
  {
    key: 'astuces',
    slug: { fr: 'astuces-pour-progresser-en-anglais', en: 'tips-to-improve-your-english' },
    date: '2026-11-24',
    category: { fr: 'Conseils', en: 'Tips' },
    title: { fr: '10 astuces pour progresser en anglais plus vite', en: '10 tips to improve your English faster' },
    meta: {
      title: { fr: '10 astuces pour apprendre l’anglais vite à Abidjan | VEA', en: '10 tips to learn and improve your English in Abidjan | VEA' },
      description: {
        fr: '10 astuces simples pour apprendre l’anglais plus vite à Abidjan : parler chaque jour, écouter, réviser. Testez votre niveau d’anglais gratuitement !',
        en: '10 simple tips to learn English faster in Abidjan: speak every day, listen, review. Read our advice and take our free English level test today!',
      },
    },
    description: {
      fr: 'Des habitudes simples, à appliquer dès aujourd’hui à Abidjan ou ailleurs, pour progresser en anglais sans y passer des heures.',
      en: 'Simple habits you can start today, in Abidjan or anywhere, to improve your English without spending hours on it.',
    },
    body: {
      fr: [
        { p: ['Progresser en anglais ne demande pas des heures chaque jour. La régularité compte plus que la durée. Voici dix habitudes que nos formateurs recommandent à leurs apprenants.'] },
        { h: '1. Fixez un objectif précis', p: ['« Parler anglais » est trop vague. Préférez « me présenter en entretien en anglais d’ici trois mois » ou « obtenir le niveau B1 en juin ». Un objectif précis vous aide à choisir quoi travailler.'] },
        { h: '2. Pratiquez 15 minutes par jour', p: ['Quinze minutes chaque jour valent mieux que deux heures le dimanche. Profitez des trajets en woro-woro ou des pauses pour écouter un podcast ou réviser du vocabulaire.'] },
        { h: '3. Parlez dès le début', p: ['Beaucoup d’apprenants attendent d’être « prêts » pour parler. C’est en parlant que l’on progresse. Lisez à voix haute, décrivez ce que vous faites, enregistrez-vous.'] },
        { h: '4. Apprenez des phrases, pas des mots isolés', p: ['Retenez « make a decision » plutôt que « decision » seul. Les expressions complètes vous font gagner du temps à l’oral et évitent les erreurs de traduction.'] },
        { h: '5. Écoutez de l’anglais authentique', ul: ['Séries et films avec sous-titres en anglais', 'Podcasts pour apprenants, puis podcasts natifs', 'Chansons dont vous lisez les paroles', 'Vidéos courtes sur des sujets qui vous passionnent'] },
        { h: '6. Changez la langue de votre téléphone', p: ['Vous verrez chaque jour du vocabulaire utile, sans effort supplémentaire.'] },
        { h: '7. Tenez un carnet de vocabulaire', p: ['Notez chaque nouvelle expression avec un exemple. Relisez votre carnet régulièrement, ou utilisez une application de révision espacée.'] },
        { h: '8. N’ayez pas peur des erreurs', p: ['Les erreurs font partie de l’apprentissage. Un bon formateur vous corrige avec bienveillance pour que vous ne les répétiez pas.'] },
        { h: '9. Trouvez des partenaires de conversation', p: ['Clubs de conversation, collègues, amis ou cours en petit groupe : parler avec d’autres personnes est le meilleur entraînement.'] },
        { h: '10. Mesurez vos progrès', p: ['Faites un test de niveau au départ, puis tous les deux ou trois mois. Voir vos progrès vous motive à continuer.'] },
        { h: 'Passez à l’action', p: ['Vous ne savez pas par où commencer ? Faites notre test de niveau gratuit : en quelques minutes, vous connaissez votre niveau et la formation la plus adaptée.'] },
      ],
      en: [
        { p: ['Improving your English does not take hours every day. Regular practice matters more than long sessions. Here are ten habits our trainers recommend to their learners.'] },
        { h: '1. Set a precise goal', p: ['“Speak English” is too vague. Choose “introduce myself in English at a job interview within three months” or “reach level B1 by June”. A precise goal helps you decide what to work on.'] },
        { h: '2. Practise 15 minutes a day', p: ['Fifteen minutes every day is better than two hours on Sunday. Use your commute or your breaks to listen to a podcast or revise vocabulary.'] },
        { h: '3. Speak from the start', p: ['Many learners wait until they feel “ready” to speak. But speaking is how you improve. Read aloud, describe what you are doing, record yourself.'] },
        { h: '4. Learn phrases, not single words', p: ['Learn “make a decision” instead of “decision” on its own. Whole phrases save time when you speak and help you avoid translation mistakes.'] },
        { h: '5. Listen to authentic English', ul: ['Series and films with English subtitles', 'Podcasts for learners, then native podcasts', 'Songs while you read the lyrics', 'Short videos about topics you love'] },
        { h: '6. Change the language of your phone', p: ['You will see useful vocabulary every day, with no extra effort.'] },
        { h: '7. Keep a vocabulary notebook', p: ['Write down each new phrase with an example. Read your notebook often, or use a spaced repetition app.'] },
        { h: '8. Do not be afraid of mistakes', p: ['Mistakes are part of learning. A good trainer corrects you with care so that you do not repeat them.'] },
        { h: '9. Find conversation partners', p: ['Conversation clubs, colleagues, friends or small group classes: speaking with other people is the best practice.'] },
        { h: '10. Measure your progress', p: ['Take a level test at the start, then every two or three months. Seeing your progress keeps you motivated.'] },
        { h: 'Take action', p: ['Not sure where to start? Take our free level test: in a few minutes, you will know your level and the course that suits you best.'] },
      ],
    },
  },
  {
    key: 'vocabulaire',
    slug: { fr: 'expressions-anglaises-au-bureau', en: 'english-phrases-for-the-office' },
    date: '2026-11-03',
    category: { fr: 'Vocabulaire', en: 'Vocabulary' },
    title: { fr: '25 expressions anglaises indispensables au bureau', en: '25 essential English phrases for the office' },
    meta: {
      title: { fr: '25 expressions anglaises pour le bureau à Abidjan | VEA', en: '25 English phrases for the office in Abidjan | VEA' },
      description: {
        fr: '25 expressions anglaises indispensables au bureau pour vos e-mails, réunions et appels à Abidjan. Apprenez-les avec nos cours d’anglais professionnel !',
        en: '25 essential English phrases for the office, for your emails, meetings and calls in Abidjan. Learn them, then join our Business English classes today!',
      },
    },
    description: {
      fr: 'Saluer, demander de l’aide, proposer une réunion, relancer un dossier : les expressions anglaises les plus utiles au travail, avec leur traduction.',
      en: 'Greeting, asking for help, suggesting a meeting, following up: the most useful English phrases at work, with examples.',
    },
    body: {
      fr: [
        { p: ['Au travail, quelques expressions bien choisies suffisent souvent pour être clair et professionnel. Voici 25 expressions classées par situation, avec leur sens en français.'] },
        { h: 'Saluer et prendre des nouvelles', ul: ['How are things going? : Comment ça se passe ?', 'Nice to meet you. : Enchanté(e).', 'Let me introduce myself. : Permettez-moi de me présenter.', 'I work in the finance department. : Je travaille au service financier.', 'Have a good weekend! : Bon week-end !'] },
        { h: 'Demander et proposer de l’aide', ul: ['Could you give me a hand with this? : Pourriez-vous m’aider ?', 'Do you have a minute? : Avez-vous une minute ?', 'Let me know if you need anything. : Dites-moi si vous avez besoin de quoi que ce soit.', 'I will look into it. : Je vais m’en occuper / me renseigner.', 'I will get back to you. : Je reviens vers vous.'] },
        { h: 'Organiser une réunion', ul: ['Are you available on Tuesday? : Êtes-vous disponible mardi ?', 'Shall we schedule a call? : Fixons-nous un appel ?', 'Let’s get started. : Commençons.', 'Let’s move on to the next point. : Passons au point suivant.', 'To sum up… : Pour résumer…'] },
        { h: 'Donner son avis avec diplomatie', ul: ['In my opinion… : À mon avis…', 'I see your point, but… : Je comprends votre point de vue, mais…', 'I am not sure I agree. : Je ne suis pas sûr(e) d’être d’accord.', 'That is a good idea. : C’est une bonne idée.', 'Could you clarify that? : Pourriez-vous préciser ?'] },
        { h: 'Relancer et respecter les délais', ul: ['Just a quick reminder about… : Petit rappel concernant…', 'What is the deadline? : Quelle est la date limite ?', 'I am running a bit late. : J’ai un peu de retard.', 'It is on track. : C’est dans les temps.', 'Thank you for your patience. : Merci de votre patience.'] },
        { h: 'Comment les retenir ?', p: ['Choisissez cinq expressions par semaine et utilisez-les vraiment : dans un e-mail, en réunion ou à voix haute. Dans nos cours d’anglais professionnel, nous les pratiquons en jeux de rôle, pour qu’elles deviennent des réflexes.'] },
      ],
      en: [
        { p: ['At work, a few well-chosen phrases are often enough to be clear and professional. Here are 25 phrases grouped by situation.'] },
        { h: 'Greeting people and small talk', ul: ['How are things going?', 'Nice to meet you.', 'Let me introduce myself.', 'I work in the finance department.', 'Have a good weekend!'] },
        { h: 'Asking for and offering help', ul: ['Could you give me a hand with this?', 'Do you have a minute?', 'Let me know if you need anything.', 'I will look into it.', 'I will get back to you.'] },
        { h: 'Organising a meeting', ul: ['Are you available on Tuesday?', 'Shall we schedule a call?', 'Let’s get started.', 'Let’s move on to the next point.', 'To sum up…'] },
        { h: 'Giving your opinion diplomatically', ul: ['In my opinion…', 'I see your point, but…', 'I am not sure I agree.', 'That is a good idea.', 'Could you clarify that?'] },
        { h: 'Following up and meeting deadlines', ul: ['Just a quick reminder about…', 'What is the deadline?', 'I am running a bit late.', 'It is on track.', 'Thank you for your patience.'] },
        { h: 'How to remember them', p: ['Choose five phrases a week and really use them: in an email, in a meeting or aloud. In our Business English classes, we practise them in role plays until they become automatic.'] },
      ],
    },
  },
  {
    key: 'travail',
    slug: { fr: 'anglais-au-travail-reunions-et-e-mails', en: 'english-at-work-meetings-and-emails' },
    date: '2026-10-06',
    category: { fr: 'Anglais au travail', en: 'English at work' },
    title: { fr: 'Anglais au travail : réussir vos réunions et vos e-mails', en: 'English at work: succeed in your meetings and emails' },
    meta: {
      title: { fr: 'Anglais au travail à Abidjan : réunions et e-mails | VEA', en: 'English at work in Abidjan: meetings and emails | VEA' },
      description: {
        fr: 'Anglais au travail à Abidjan : réussissez vos réunions et vos e-mails avec nos conseils. Rejoignez nos cours d’anglais du soir et professionnel !',
        en: 'English at work in Abidjan: succeed in your meetings and write clear emails with our tips. Then join our evening and Business English classes today!',
      },
    },
    description: {
      fr: 'Structure d’un e-mail professionnel, phrases clés pour les réunions et erreurs fréquentes à éviter : notre guide pratique.',
      en: 'How to structure a professional email, key phrases for meetings and common mistakes to avoid: our practical guide.',
    },
    body: {
      fr: [
        { p: ['Dans de nombreuses entreprises d’Abidjan, l’anglais est devenu indispensable : partenaires étrangers, organisations internationales, clients anglophones de la sous-région. Deux situations reviennent sans cesse : les e-mails et les réunions.'] },
        { h: 'Rédiger un e-mail clair', p: ['Un bon e-mail professionnel en anglais est court et va droit au but. Suivez cette structure simple :'], ul: ['Une salutation : « Dear Mr Kouassi, » ou « Hi Aminata, » selon le niveau de formalité.', 'L’objet du message dès la première phrase : « I am writing to confirm our meeting on Monday. »', 'Les détails utiles, en phrases courtes ou en liste.', 'L’action attendue : « Could you send me the report by Friday? »', 'Une formule de fin : « Best regards, » ou « Kind regards, ».'] },
        { h: 'Les erreurs fréquentes', ul: ['Traduire mot à mot des formules françaises très longues.', 'Écrire « actually » pour dire « actuellement » (il faut « currently »).', 'Confondre « eventually » (finalement) et « éventuellement » (possibly).', 'Oublier de relire : une faute dans le nom du destinataire fait mauvaise impression.'] },
        { h: 'Participer à une réunion', p: ['Vous n’avez pas besoin d’un anglais parfait pour participer. Quelques phrases clés vous permettent de prendre la parole avec assurance :'], ul: ['Pour intervenir : « Can I add something here? »', 'Pour faire répéter : « Sorry, could you repeat that, please? »', 'Pour vérifier : « So, if I understand correctly… »', 'Pour conclure : « So, the next steps are… »'] },
        { h: 'Préparer avant la réunion', p: ['Lisez l’ordre du jour, notez le vocabulaire technique et préparez deux ou trois phrases sur chaque point. Cette préparation réduit le stress et vous aide à intervenir plus naturellement.'] },
        { h: 'Aller plus loin', p: ['Notre formation Anglais professionnel travaille ces situations à partir de votre métier : e-mails, réunions, présentations et négociations. Pour vos équipes, nous construisons un programme sur mesure, dans vos locaux ou en ligne.'] },
      ],
      en: [
        { p: ['In many companies in Abidjan, English has become essential: foreign partners, international organisations, English-speaking clients in the region. Two situations come up again and again: emails and meetings.'] },
        { h: 'Write a clear email', p: ['A good professional email in English is short and goes straight to the point. Follow this simple structure:'], ul: ['A greeting: “Dear Mr Kouassi,” or “Hi Aminata,” depending on how formal you need to be.', 'The purpose in the first sentence: “I am writing to confirm our meeting on Monday.”', 'The useful details, in short sentences or a list.', 'The action you expect: “Could you send me the report by Friday?”', 'A closing: “Best regards,” or “Kind regards,”.'] },
        { h: 'Common mistakes', ul: ['Translating long French formulas word for word.', 'Using “actually” to mean “currently”.', 'Using “eventually” to mean “possibly”.', 'Not checking your email: a typo in the recipient’s name makes a bad impression.'] },
        { h: 'Take part in a meeting', p: ['You do not need perfect English to take part. A few key phrases help you speak up with confidence:'], ul: ['To come in: “Can I add something here?”', 'To ask someone to repeat: “Sorry, could you repeat that, please?”', 'To check: “So, if I understand correctly…”', 'To wrap up: “So, the next steps are…”'] },
        { h: 'Prepare before the meeting', p: ['Read the agenda, note the technical vocabulary and prepare two or three sentences for each point. This preparation reduces stress and helps you speak more naturally.'] },
        { h: 'Go further', p: ['Our Business English course works on these situations based on your job: emails, meetings, presentations and negotiations. For your teams, we build a tailor-made programme, at your premises or online.'] },
      ],
    },
  },
  {
    key: 'examens',
    slug: { fr: 'toefl-ielts-toeic-quel-examen-choisir', en: 'toefl-ielts-toeic-which-exam' },
    date: '2026-09-15',
    category: { fr: 'Examens', en: 'Exams' },
    title: { fr: 'TOEFL, IELTS ou TOEIC : quel examen d’anglais choisir ?', en: 'TOEFL, IELTS or TOEIC: which English exam should you choose?' },
    meta: {
      title: { fr: 'TOEFL, IELTS ou TOEIC Abidjan : quel examen choisir ? | VEA', en: 'TOEFL, IELTS or TOEIC in Abidjan: which exam to take? | VEA' },
      description: {
        fr: 'TOEFL, IELTS ou TOEIC à Abidjan : quel examen d’anglais choisir pour vos études, votre travail ou votre visa ? Préparez-le avec VEA, écrivez-nous !',
        en: 'TOEFL, IELTS or TOEIC in Abidjan: which English exam should you take for study, work or a visa? Compare them, then prepare with VEA. Message us today!',
      },
    },
    description: {
      fr: 'Études à l’étranger, immigration ou carrière : comprendre les différences entre TOEFL, IELTS et TOEIC pour choisir le bon examen et bien s’y préparer.',
      en: 'Studying abroad, immigration or career: understand the differences between TOEFL, IELTS and TOEIC to choose the right exam and prepare well.',
    },
    body: {
      fr: [
        { p: ['Une université, un employeur ou un service d’immigration vous demande un « test d’anglais » ? Le bon choix dépend surtout de l’organisme qui recevra votre résultat. Voici les grandes différences entre les trois examens les plus demandés.'] },
        { h: 'Le TOEFL iBT : pour les études', p: ['Conçu par ETS, le TOEFL iBT évalue l’anglais universitaire : compréhension écrite et orale, expression écrite et orale. Il est accepté par de très nombreuses universités, en particulier en Amérique du Nord. Il se passe sur ordinateur, en centre agréé ou à domicile selon les conditions d’ETS.'] },
        { h: 'L’IELTS : études, travail et immigration', p: ['L’IELTS existe en deux versions : IELTS Academic pour les études et IELTS General Training pour le travail ou l’immigration (Royaume-Uni, Canada, Australie, etc.). Le résultat est exprimé en bandes de 0 à 9. L’épreuve orale se déroule en face à face avec un examinateur.'] },
        { h: 'Le TOEIC : pour le monde professionnel', p: ['Également conçu par ETS, le TOEIC mesure l’anglais utilisé en entreprise. Le test le plus courant, Listening & Reading, est noté sur 990 points. Un test Speaking & Writing séparé existe. Beaucoup d’entreprises et d’écoles l’utilisent pour le recrutement ou la validation d’un diplôme.'] },
        { h: 'Comment choisir ?', ul: ['Vous visez une université : vérifiez l’examen exigé et le score minimum sur le site de l’établissement.', 'Vous préparez un projet d’immigration : consultez la liste officielle des tests acceptés par le pays concerné.', 'Vous voulez valoriser votre CV ou répondre à une exigence de votre employeur : le TOEIC est souvent le plus adapté.'] },
        { h: 'Bon à savoir', p: ['Les résultats sont généralement considérés comme valables deux ans. Les formats, les tarifs et les dates évoluent : vérifiez toujours les informations à jour sur le site officiel de chaque examen avant de vous inscrire.'] },
        { h: 'Bien se préparer', p: ['La réussite dépend autant de la connaissance du format que du niveau d’anglais. Nos cours individuels de préparation combinent méthode, stratégies par épreuve et examens blancs, avec un plan adapté à votre date d’examen et à votre score cible.'] },
      ],
      en: [
        { p: ['Has a university, an employer or an immigration office asked you for an “English test”? The right choice depends mainly on who will receive your result. Here are the main differences between the three most requested exams.'] },
        { h: 'TOEFL iBT: for studies', p: ['Created by ETS, the TOEFL iBT tests academic English: reading, listening, speaking and writing. Many universities accept it, especially in North America. You take it on a computer, at an approved test centre or at home under ETS conditions.'] },
        { h: 'IELTS: studies, work and immigration', p: ['IELTS has two versions: IELTS Academic for studies and IELTS General Training for work or immigration (United Kingdom, Canada, Australia, etc.). Results are given in bands from 0 to 9. The speaking test is face to face with an examiner.'] },
        { h: 'TOEIC: for the workplace', p: ['Also created by ETS, the TOEIC measures the English used at work. The most common test, Listening & Reading, is scored out of 990 points. A separate Speaking & Writing test is also available. Many companies and schools use it for recruitment or to validate a degree.'] },
        { h: 'How to choose', ul: ['If you are applying to a university: check the required exam and minimum score on its website.', 'If you are preparing an immigration project: read the official list of tests that the country accepts.', 'If you want to strengthen your CV or meet an employer requirement: the TOEIC is often the best fit.'] },
        { h: 'Good to know', p: ['Results are usually considered valid for two years. Formats, fees and dates change: always check the latest information on each exam’s official website before you register.'] },
        { h: 'Prepare well', p: ['Success depends as much on knowing the format as on your level of English. Our one-to-one preparation lessons combine method, strategies for each section and mock exams, with a plan adapted to your exam date and target score.'] },
      ],
    },
  },
];

export const readingMinutes = (sections: Section[]) => {
  const words = sections
    .flatMap((s) => [s.h ?? '', ...(s.p ?? []), ...(s.ul ?? [])])
    .join(' ')
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};

export const postHref = (post: Post, lang: Lang) => route('blog', lang) + post.slug[lang] + '/';
