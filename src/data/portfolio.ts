export const profile = {
  name: "Imen Rekik",
  title: "Élève ingénieure à l'École Nationale Supérieure d'Ingénieurs de Tunis",
  specialty: "Mathématiques appliquées et modélisation",
  introduction:
    "Je m'intéresse à la science des données, à l'analyse statistique et aux méthodes d'intelligence artificielle appliquées à des problèmes concrets.",
  interests: [
    "Science des données",
    "Analyse statistique",
    "Apprentissage automatique",
    "Analyse des séries temporelles",
    "Détection d'anomalies",
    "Applications fondées sur l'IA",
  ],
  links: {
    github: "https://github.com/Imen-rekik",
    linkedin: "https://www.linkedin.com/in/imen-rekik/",
  },
} as const;

export const navigationItems = [
  { id: "home", label: "Accueil" },
  { id: "about", label: "À propos" },
  { id: "education", label: "Formation" },
  { id: "projects", label: "Projets" },
  { id: "skills", label: "Compétences" },
  { id: "experience", label: "Expérience" },
  { id: "certifications", label: "Certifications" },
  { id: "extracurricular", label: "Engagement" },
  { id: "contact", label: "Contact" },
] as const;

export const sectionCopy = {
  about: {
    title: "À propos",
    description: "Mon parcours et les sujets qui m'intéressent.",
  },
  skills: {
    title: "Compétences",
    description: "Des outils et méthodes liés à mes projets et à ma formation.",
  },
  projects: {
    title: "Projets",
    description: "Travaux académiques et applications auxquels j'ai contribué.",
  },
  experience: {
    title: "Expérience",
    description: "Stage et expériences professionnelles.",
  },
  education: {
    title: "Formation",
    description: "Mon parcours académique.",
  },
  certifications: {
    title: "Certifications",
    description: "Certifications, attestations de formation et reconnaissances.",
  },
  extracurricular: {
    title: "Expérience et engagement",
    description:
      "Leadership associatif, gestion opérationnelle, organisation d'événements technologiques et participation à l'écosystème de l'innovation.",
  },
  contact: {
    title: "Contact",
    description: "Retrouvez-moi sur mes profils professionnels.",
  },
} as const;

export const skills = [
  {
    title: "Programmation",
    icon: "code",
    items: ["Python", "Java", "R", "Dart", "Flutter"],
  },
  {
    title: "Données et statistiques",
    icon: "chart",
    items: [
      "Pandas",
      "Analyse statistique",
      "Nettoyage des données",
      "Visualisation",
      "Analyse des séries temporelles",
    ],
  },
  {
    title: "Apprentissage automatique",
    icon: "brain",
    items: ["scikit-learn", "Isolation Forest"],
  },
  {
    title: "Intelligence artificielle",
    icon: "sparkles",
    items: [
      "Intégration de LLM",
      "Ingénierie de prompts",
      "Orchestration multi-modèles",
    ],
  },
  {
    title: "Outils",
    icon: "tools",
    items: ["Git", "GitHub", "Firebase", "SPSS", "Excel", "OpenRouter"],
  },
] as const;

type Project = {
  title: string;
  description: string;
  methods: readonly string[];
  repository?: string;
  image?: string;
  imageAlt?: string;
};

export const projects: readonly Project[] = [
  {
    title: "Détection d’anomalies dans les séries temporelles énergétiques",
    description:
      "Projet académique en équipe portant sur l’analyse et la prévision de la consommation énergétique en Tunisie, avec une dimension comparative internationale.\n\nMa contribution se concentre sur le volet détection d’anomalies (Modèle 2) : mise en œuvre d’Isolation Forest sur les résidus temporels, analyse des comportements atypiques de la consommation et de la production électriques, et intégration des résultats dans une approche de fusion de détecteurs. Une attention particulière est accordée à la validation temporelle et à la fiabilité des détections.",
    methods: [
      "Isolation Forest",
      "Analyse des résidus",
      "Validation temporelle",
      "Fusion de détecteurs",
    ],
    image: "/images/projects/energy-anomaly-detection.webp.png",
    imageAlt: "Graphique d'analyse des anomalies du projet énergétique",
  },
  {
    title: "MentalBloom — Application mobile de bien-être mental",
    description:
      "Conception et développement d'une application mobile dédiée au suivi du bien-être mental et à l'accompagnement quotidien des utilisateurs.\n\nLe projet intègre un chatbot basé sur l'IA pour offrir un accompagnement conversationnel, un journal personnel, un suivi de l'humeur ainsi que des exercices guidés. Développée avec Flutter et Firebase, l'application combine une interface mobile interactive, des fonctionnalités intelligentes et une gestion des données utilisateur.",
    methods: [
      "Flutter",
      "Firebase",
      "Chatbot IA",
      "Suivi de l'humeur",
      "Intelligence artificielle",
      "Développement mobile",
      "UI/UX Design",
    ],
    repository: "https://github.com/Imen-rekik/mentalbloom",
    image: "/images/projects/mentalbloom.webp.png",
    imageAlt: "Capture d'écran de l'application mobile MentalBloom avec le chatbot",
  },
  {
    title: "Vision — Assistant visuel intelligent basé sur l'IA",
    description:
      "Développement d'un concept d'assistant d'accessibilité intelligent dans le cadre de mon stage chez Web-Graphique (août 2026). Le projet vise à faciliter l'interaction avec l'environnement visuel grâce à une interface mobile intégrant des fonctionnalités d'intelligence artificielle et d'interaction vocale.\n\nL'application repose sur Flutter et Dart, avec l'intégration de mécanismes de reconnaissance et de synthèse vocales pour permettre une interaction accessible et intuitive.",
    methods: [
      "Flutter",
      "Dart",
      "Interaction vocale",
      "Reconnaissance et synthèse vocales",
      "Intelligence artificielle",
      "Accessibilité numérique",
      "Reconnaissance vocale",
    ],
    repository: "https://github.com/Imen-rekik/vision-app",
    image: "/images/projects/vision.webp.png",
    imageAlt: "Écran de présentation du concept Vision",
  },
];

export const experience = [
  {
    organization: "Web-Graphique",
    role: "Stagiaire en développement mobile & AI Engineering",
    period: "Août 2026 (01/08/2026 – 31/08/2026)",
    description:
      "Stage technique consacré au développement de Vision, un assistant mobile intelligent destiné à faciliter l'accessibilité des personnes malvoyantes.",
    missions: [
      "Développement de fonctionnalités mobiles avec Flutter et Dart.",
      "Intégration de fonctionnalités de reconnaissance vocale (Speech-to-Text) et de synthèse vocale (Text-to-Speech).",
      "Mise en place d'une interaction vocale permettant d'activer et de contrôler les échanges avec l'assistant.",
      "Participation à l'intégration de l'API Gemini Live pour les interactions multimodales en temps réel.",
      "Travail sur la communication bidirectionnelle via WebSocket et l'intégration des flux audio et des images capturées par la caméra.",
      "Contribution à la transmission des réponses de l'assistant sous forme de retours vocaux.",
    ],
    technicalEnvironment:
      "Flutter · Dart · Python/Node.js selon les composants utilisés · Gemini Live API · WebSocket · Speech-to-Text · Text-to-Speech",
    image: "/images/attestation.png",
    imageAlt: "Photo de l'attestation de stage chez Web-Graphique",
  },
] as const;

export const activities = [
  {
    name: "Nerdata",
    role: "Operations Manager",
    image: "/images/activities/1ee.png",
    imageAlt: "Imen Rekik lors d'une activité du club Nerdata",
    detail:
      "Coordination des opérations du club, organisation des activités et gestion de la logistique événementielle. Contribution au développement de la vie technologique et associative à l'École Nationale Supérieure d'Ingénieurs de Tunis.",
    skills: ["Leadership", "Gestion de projet", "Coordination"],
    period: undefined,
  },
  {
    name: "The Upside Hack",
    role: "Organisation d'un hackathon IA",
    image: "/images/activities/2hh.png",
    imageAlt: "Imen Rekik lors de l'organisation de The Upside Hack",
    detail:
      "Organisation d'un hackathon de 24 heures consacré à l'intelligence artificielle, réunissant des participants autour de défis technologiques et de la création de solutions innovantes.",
    skills: ["Événementiel", "Intelligence artificielle", "Travail d'équipe"],
    period: undefined,
  },
  {
    name: "GeeksHack 5.0",
    role: "Participante — Hackathon de 24 heures",
    image: "/images/activities/588711539_830283476583301_2588541112370332540_n.jpg",
    imageAlt: "Imen Rekik participante à GeeksHack 5.0",
    detail:
      "Participation à un hackathon intensif de 24 heures, mettant en pratique la résolution de problèmes, la collaboration technique et le développement de solutions innovantes.",
    skills: ["Innovation", "Résolution de problèmes", "Collaboration"],
    period: "Novembre 2025",
  },
  {
    name: "Inspiring Genius",
    role: "Comité d'organisation",
    image: undefined,
    imageAlt: undefined,
    detail:
      "Contribution à la préparation et à l'organisation des activités de l'événement, en collaboration avec les membres du comité.",
    skills: ["Organisation", "Communication", "Esprit d'équipe"],
    period: "Novembre 2025",
  },
] as const;

export const activityGallery = [
  {
    src: "/images/activities/geekshack-5-imen.jpg",
    alt: "Photo d'Imen Rekik pendant GeeksHack 5.0",
  },
  {
    src: "/images/activities/Screenshot%202026-12-02%20012802.png",
    alt: "Imen Rekik pendant un atelier de prise de parole en public de l'IEEE Student Branch de l'École Nationale Supérieure d'Ingénieurs de Tunis.",
  },
  {
    src: "/images/activities/Screenshot%202026-12-02%20012913.png",
    alt: "Imen Rekik devant l'entrée de SUP'COM.",
  },
  {
    src: "/images/activities/Screenshot%202026-12-02%20011252.png",
    alt: "Imen Rekik tenant un rapport devant le bâtiment de l'École Nationale Supérieure d'Ingénieurs de Tunis.",
  },
] as const;

export const education = [
  {
    institution: "École Nationale Supérieure d'Ingénieurs de Tunis",
    program: "Cycle ingénieur en mathématiques appliquées et modélisation",
    period: "Depuis 2025",
  },
  {
    institution: "Institut Préparatoire aux Études d'Ingénieur de Sfax - IPEIS",
    program: "Études préparatoires aux études d'ingénieur",
    period: "2023–2025",
  },
  {
    institution: "Baccalauréat en mathématiques",
    program: "Baccalauréat",
    period: "2023",
  },
] as const;

export const certifications: readonly {
  name: string;
  provider?: string;
  date?: string;
  url?: string;
  description?: string;
  topics?: readonly string[];
  image?: string;
}[] = [
  {
    name: "Supervised Learning with scikit-learn",
    provider: "DataCamp",
    date: "22 avril 2026",
    image: "/images/certifications/supervised-learning-scikit-learn.png",
    description:
      "Formation pratique couvrant le processus complet d'apprentissage supervisé avec scikit-learn.",
    topics: [
      "Pipelines de machine learning",
      "Prétraitement des données",
      "Compromis biais-variance",
      "Validation croisée K-fold",
      "Évaluation ROC/AUC",
      "Optimisation avec RandomizedSearchCV",
    ],
  },
  {
    name: "Building LLM Applications With Prompt Engineering",
    provider: "NVIDIA",
    date: "7 août 2026",
    image: "/images/certifications/building-llm-applications-prompt-engineering.png",
  },
  {
    name: "Certificat de participation — GeeksHack 5.0",
    provider: "Geeks Club de l'École Nationale Supérieure d'Ingénieurs de Tunis",
    image: "/images/certifications/geekshack-5-certificate.png",
  },
  {
    name: "Certificat d'adhésion au club Nerdata de l'École Nationale Supérieure d'Ingénieurs de Tunis",
    provider: "Nerdata — École Nationale Supérieure d'Ingénieurs de Tunis",
    date: "2025–2026",
    image: "/images/certifications/nerdata-club-certificate.png",
  },
  {
    name: "Certificat d'appréciation — organisation d'Upside Hack 1.0",
    provider: "Nerdata — École Nationale Supérieure d'Ingénieurs de Tunis",
    image: "/images/certifications/hackathon-organization-appreciation.png",
  },
  {
    name: "Certificat d'appréciation — organisation logistique d'Inspiring Genius",
    provider: "Nerdata — École Nationale Supérieure d'Ingénieurs de Tunis",
    image: "/images/certifications/inspiring-genius-organization-certificate.png",
  },
];
