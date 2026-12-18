/** Tout le contenu du CV est ici : pour mettre le site à jour, on ne touche qu'à ce fichier. */

export type FamilyId = 'lang' | 'front' | 'back' | 'data' | 'outils' | 'terrain';

export interface Family { id: FamilyId | 'tous'; label: string; }
export interface Skill { symbol: string; name: string; family: FamilyId; }
export interface Project {
  name: string; tagline: string; description: string;
  points: string[]; stack: string[];
  link?: { url: string; label: string };
}
export interface Step { period: string; title: string; text: string; current?: boolean; }
export interface Diploma { title: string; text: string; }
export interface Fact { label: string; value: string; }

export const EMAIL = 'achamanakevin.dev@gmail.com';

export const SECTIONS = [
  { id: 'apropos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'formation', label: 'Formation' },
  { id: 'contact', label: 'Contact' },
] as const;

export const FACTS: Fact[] = [
  { label: 'Basé à', value: 'Kourou, Guyane' },
  { label: 'Formé à', value: 'DonkeySchool, 2023-2024' },
  { label: 'Sur le terrain', value: 'CSG depuis 2008' },
  { label: 'Stack de cœur', value: 'Angular et Symfony' },
  { label: 'En ce moment', value: 'Port à Porte (marketplace Outre-mer ↔ Hexagone)\nPraxémia (gestion de cabinet médical)' },
  { label: 'Je vise', value: "Responsable Programmation et contrôle d'accès" },
];

export const BADGE_BACK: { title: string; detail: string }[] = [
  { title: 'Développeur full-stack', detail: 'Angular, Symfony, FastAPI' },
  { title: "Créateur d'applications", detail: '8 projets, seul ou en équipe' },
  { title: 'Agent de protection', detail: 'Centre spatial guyanais depuis 2008' },
  { title: 'Reconverti', detail: 'DonkeySchool, 2023-2024' },
  { title: 'Ancien formateur', detail: 'Sécurité incendie, RSMA Guyane' },
];

/** Sous-titres synchronisés avec l'audio presentation.wav (43s).
 *  Timecodes calés sur la détection de silences. */
export interface PitchCue { start: number; end: number; text: string; }
export const PITCH_CUES: PitchCue[] = [
  { start: 0, end: 2.6, text: "Bonjour, moi c'est Kevin-Marcel." },
  { start: 3, end: 9.8, text: "Depuis 2008, je protège le Centre spatial guyanais en assurant le contrôle des accès, la gestion des alarmes et des incidents." },
  { start: 9.8, end: 14.6, text: "En 2023, je me suis formé au développement web à l'école DonkeySchool." },
  { start: 14.6, end: 30.1, text: "Depuis, je conçois mes propres applications : une marketplace entre les Outre-mer et la métropole, un logiciel pour cabinet d'ostéopathie et une application de gestion locative, avec des API Symfony et FastAPI, et des interfaces Angular." },
  { start: 31.4, end: 35, text: "Le terrain m'a appris la rigueur. Le code me permet de construire." },
  { start: 36.2, end: 40.5, text: "Je souhaite mettre cette double compétence au service des systèmes de contrôle d'accès." },
  { start: 41.4, end: 43.4, text: "Envie d'en parler ? Écrivez-moi." },
];

export const FAMILIES: Family[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'lang', label: 'Langages' },
  { id: 'front', label: 'Frontend' },
  { id: 'back', label: 'Backend' },
  { id: 'data', label: 'Données' },
  { id: 'outils', label: 'Outils' },
  { id: 'terrain', label: 'Terrain' },
];

const skill = (symbol: string, name: string, family: FamilyId): Skill => ({ symbol, name, family });

export const SKILLS: Skill[] = [
  skill('Ht', 'HTML', 'lang'), skill('Cs', 'CSS', 'lang'), skill('Js', 'JavaScript', 'lang'),
  skill('Ts', 'TypeScript', 'lang'), skill('Ph', 'PHP', 'lang'), skill('Py', 'Python', 'lang'),
  skill('Sq', 'SQL', 'lang'),
  skill('Ng', 'Angular', 'front'), skill('Io', 'Ionic', 'front'), skill('Bs', 'Bootstrap', 'front'),
  skill('Sc', 'SCSS', 'front'), skill('Ta', 'Tauri', 'front'),
  skill('Sf', 'Symfony', 'back'), skill('Ap', 'API Platform', 'back'), skill('Fa', 'FastAPI', 'back'),
  skill('Ea', 'EasyAdmin', 'back'), skill('St', 'Stripe Connect', 'back'),
  skill('My', 'MySQL', 'data'), skill('Sl', 'SQLite', 'data'), skill('Sa', 'SQLAlchemy', 'data'),
  skill('Al', 'Alembic', 'data'),
  skill('Gt', 'Git', 'outils'), skill('Gh', 'GitHub', 'outils'), skill('Fg', 'Figma', 'outils'),
  skill('Cc', 'Claude Code', 'outils'), skill('Cg', 'ChatGPT', 'outils'), skill('Tr', 'Trello', 'outils'),
  skill('Hk', 'Husky', 'outils'), skill('Ps', 'PHPStan', 'outils'),
  skill('Sk', 'Slack', 'outils'), skill('Wp', 'WordPress', 'outils'), skill('Of', 'Office', 'outils'),
  skill('Iw', 'iWork', 'outils'), skill('Ac', 'Adobe Acrobat', 'outils'),
  skill('Fc', 'Final Cut Pro', 'outils'), skill('Dv', 'DaVinci Resolve', 'outils'),
  skill('Su', 'Sûreté de site', 'terrain'), skill('Ca', "Contrôle d'accès", 'terrain'),
  skill('Ga', "Gestion d'alarmes", 'terrain'), skill('Sv', 'Sauvetage', 'terrain'),
  skill('Fi', 'Formation incendie', 'terrain'),
];

export const PROJECTS: Project[] = [
  {
    name: 'Port à Porte',
    tagline: 'Marketplace des outre-mer vers la métropole',
    description: "Une marketplace qui amène les produits des vendeurs ultramarins du port jusqu'à la porte du client en métropole. Développée à deux.",
    points: [
      'Boutiques vendeurs, blog et messagerie intégrée',
      'Panier multi-vendeurs et paiements reversés aux vendeurs',
      "Commandes, factures PDF et back-office d'administration",
    ],
    stack: ['Symfony', 'API Platform', 'Angular (signals)', 'Stripe Connect', 'EasyAdmin', 'MySQL'],
  },
  {
    name: 'Praxémia',
    tagline: "Logiciel de cabinet d'ostéopathie",
    description: "Une application de bureau qui fonctionne sans connexion Internet, pour gérer les patients et les rendez-vous d'un cabinet.",
    points: [
      "Pensée hors ligne d'abord : les données restent sur le poste",
      "Récupère les rendez-vous depuis le calendrier de l'ordinateur",
      'Suivi des dossiers patients côté praticien',
    ],
    stack: ['Tauri', 'Angular', 'Symfony'],
  },
  {
    name: 'Ostéo Guyane',
    tagline: 'Prise de rendez-vous en ligne',
    description: "Le site côté patients d'un ostéopathe qui exerce dans deux cabinets, à Cayenne et à Saint-Laurent-du-Maroni.",
    points: [
      'Réservation selon le cabinet choisi',
      'Rendez-vous inscrits directement dans le calendrier du praticien',
      'Back-office pour gérer le site',
    ],
    stack: ['Symfony', 'EasyAdmin', 'Calendrier Apple'],
    link: { url: 'https://www.osteoguyane.com/', label: 'Visiter osteoguyane.com' },
  },
  {
    name: 'Mad Immo',
    tagline: 'Gestion locative pour propriétaires bailleurs',
    description: "Tout le suivi d'une location dans une seule application, avec un espace pour le propriétaire et un autre pour le locataire.",
    points: [
      'Logements, baux, paiements et relances',
      'Quittances PDF, documents et états des lieux',
      'Cloisonnement strict des données entre comptes',
    ],
    stack: ['Angular 20', 'FastAPI', 'SQLAlchemy', 'Alembic', 'MySQL'],
  },
  {
    name: 'Centrale CSE',
    tagline: 'Application pour comité social et économique',
    description: "Un outil conçu, édité et maintenu par mes soins, mis à disposition d'un CSE sous contrat de licence.",
    points: [
      'Conception et développement en solo',
      'Rôles et accès distincts selon les profils',
      'Maintenance corrective assurée dans la durée',
    ],
    stack: ['Symfony', 'Angular'],
  },
  {
    name: 'La Cavalerie',
    tagline: 'Livraison de plats haut de gamme',
    description: "Le site d'un chef qui livre des plats haut de gamme, réalisé à l'école DonkeySchool au sein d'une équipe de 21 personnes.",
    points: [
      'Maquette conçue sur Figma, puis développement',
      'Organisation du code et des contributions à 21 développeurs',
      'Qualité contrôlée avant chaque commit avec Husky et PHPStan',
    ],
    stack: ['PHP', 'PHPStan', 'Husky', 'Figma', 'Git'],
  },
  {
    name: 'Appli de rencontre',
    tagline: 'Réflexion sur une application mobile',
    description: "Pendant mon stage de perfectionnement en juin 2024, une réunion avec le porteur d'un projet d'application de rencontre.",
    points: [
      'Échange sur les différentes approches possibles',
      "Discussion des idées et des fonctionnalités de l'application",
      'Premier contact avec un client et son besoin réel',
    ],
    stack: [],
  },
  {
    name: 'La Ciné Network',
    tagline: 'Site réalisé en collaboration',
    description: "Un site construit à plusieurs et aujourd'hui en ligne. Ma contribution se raconte mieux de vive voix, je la présente volontiers en entretien.",
    points: ['Travail en équipe sur un projet livré', 'En ligne et consultable'],
    stack: [],
    link: { url: 'https://www.lacinenetwork.com', label: 'Visiter lacinenetwork.com' },
  },
];

export const STEPS: Step[] = [
  {
    period: "2025 à aujourd'hui", title: 'Agent de protection, CYNO SPACE', current: true,
    text: 'Protection de sites sensibles, contrôle des accès, gestion des alarmes et traitement des incidents au Centre spatial guyanais. En parallèle, développement de mes applications.',
  },
  {
    period: '2023 à 2024', title: 'Formation développeur web full-stack, DonkeySchool',
    text: "Reconversion dans la création d'applications web et mobiles.",
  },
  {
    period: '2008 à 2023', title: 'Agent de protection, Samsic Kourou',
    text: 'Protection et télésurveillance au Centre spatial guyanais pendant quinze ans.',
  },
  {
    period: '2007 à 2008', title: 'Sauveteur aquatique, Break Club',
    text: 'Surveillance de baignade, maintien de la sécurité et sauvetage de personnes.',
  },
  {
    period: '2004 à 2007', title: 'Volontaire technicien, RSMA Guyane',
    text: 'Caporal, affecté à la formation des nouvelles recrues au métier de la sécurité incendie.',
  },
];

export const DIPLOMAS: Diploma[] = [
  {
    title: 'École de développeur web et web mobile',
    text: 'DonkeySchool, 2023-2024, avec le soutien de Transition Pro. HTML, CSS et Bootstrap, JavaScript, TypeScript et Angular, PHP objet et Symfony, SQL et MySQL, Git et GitHub, Ionic, Figma.',
  },
  { title: 'CAP Agent de prévention et de sécurité', text: 'Le socle de quinze ans de terrain.' },
  { title: 'BNSSA', text: 'Brevet national de sécurité et de sauvetage aquatique.' },
];
