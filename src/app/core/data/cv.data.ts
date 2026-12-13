import type { CvData } from './cv.types';

export const CV_DATA: CvData = {
  name: 'Yoann Aubry',
  title: 'Lead Tech Fullstack',
  subtitle: 'Référent Agile & Architecte de Solutions · 20+ ans',
  pitch: `Développeur Fullstack depuis 2003, j'interviens en Lead Tech pour architecturer et faire évoluer des applications web à fort enjeu technique. Angular et l'écosystème Node.js (Bun, Hono) sont mes terrains de jeu quotidiens ; le DDD et l'Agile, ma culture. Scrum Master de mon équipe et référent agile transverse, je porte l'amélioration continue pour toutes les équipes de l'organisation : baromètre des équipes, ateliers, gouvernance des décisions. J'allie expertise technique, vision architecturale et accompagnement d'équipes — de l'idéation au code en production.`,
  contact: {
    phone: '06 89 84 14 13',
    email: 'yo.aubry@gmail.com',
    location: 'Fontaine (38)',
    linkedin: 'https://www.linkedin.com/in/y-aubry/',
  },
  experiences: [
    {
      id: 'uness',
      role: 'Lead Tech · Scrum Master & Référent Agile transverse',
      company: 'GIP UNESS',
      period: '2023 – aujourd\'hui',
      location: 'Gières',
      highlights: [
        'Architecture microservices et APIs scalables pour une plateforme utilisée par 15 000 étudiants (haute disponibilité)',
        'Garant de la qualité technique : Clean Code, CI/CD, ADR, documentation Swagger/OpenAPI',
        'Transition Agile : mise en place des rituels Scrum, 60+ sprints, Event Storming, Story Mapping',
        'Proxy PO : idéation → backlog pour le nouveau dispositif d\'entraînement étudiants',
        'Pilotage d\'une équipe de 5 développeurs, coordination métier ↔ tech',
        'Rôle transverse au-delà de mon équipe : démarche d\'amélioration continue pour toutes les équipes de l\'organisation (baromètre, ateliers, gouvernance des décisions)',
      ],
      tags: ['Angular', 'Node.js', 'Microservices', 'Scrum', 'DDD', 'API REST', 'CI/CD', 'BDD'],
    },
    {
      id: 'objectif-pi',
      role: 'Lead Dev Full Stack JS / Python',
      company: 'Objectif Pi',
      period: '2022 – 2023',
      location: 'Gières',
      highlights: [
        'Développements et portages sur OpenProd / Odoo',
        'Migration vers OWL (Odoo 16) et Python 3.8',
      ],
      tags: ['Node.js', 'Python', 'Odoo', 'OWL'],
    },
    {
      id: 'vecteur',
      role: 'Lead Dev Full Stack NodeJS',
      company: 'Coopérative Vecteur Activités',
      period: '2015 – 2022',
      location: 'Grenoble',
      highlights: [
        'Application mobile PWA pour gestion d\'arrêts de site SEVESO (criticité haute)',
        'APIs NodeJS, backoffices Polymer / lit.js, configurateurs 3D',
        'TMA et développements e-commerce (WooCommerce, Magento)',
        'Gestion de l\'infrastructure',
      ],
      tags: ['Node.js', 'PWA', 'Three.js', 'Polymer', 'lit.js', 'Magento'],
    },
    {
      id: 'web-engineer',
      role: 'Ingénieur d\'études & Développement Web',
      company: 'AdThink · Smile · Hardis · Cervocom',
      period: '2006 – 2014',
      location: 'Grenoble',
      highlights: [
        'PHP/Symfony, Drupal, Magento, ASP.NET MVC3, ExtJS',
        'Missions grands comptes : Carrefour.com, BPI France, Snowleader',
        'R&D librairie PHP5 pour adserver (AdThink Media)',
      ],
      tags: ['PHP', 'Symfony', 'Drupal', 'Magento', '.NET', 'ExtJS'],
    },
    {
      id: 'netimpulse',
      role: 'Développeur indépendant PHP5 / Ruby on Rails',
      company: 'Netimpulse',
      period: '2003 – 2006',
      location: 'Grenoble',
      highlights: [
        'Conception et développement d\'applications web : Drupal, Dotclear, RoR, Magento',
        'Intégration graphique et conseil en référencement',
      ],
      tags: ['PHP', 'Ruby on Rails', 'Drupal'],
    },
  ],
  skillGroups: [
    {
      category: 'Frontend',
      icon: '◈',
      skills: ['Angular 22', 'TypeScript', 'Signals', 'Three.js', 'lit.js', 'SCSS', 'PWA'],
    },
    {
      category: 'Backend',
      icon: '⚙',
      skills: ['Node.js', 'Bun', 'Hono', 'Python', 'API REST', 'GraphQL', 'SQL'],
    },
    {
      category: 'Architecture',
      icon: '◉',
      skills: ['DDD', 'Architecture hexagonale', 'Microservices', 'ADR', 'Swagger/OpenAPI'],
    },
    {
      category: 'Agilité & facilitation',
      icon: '↻',
      skills: ['Scrum Master', 'Product Ownership', 'Facilitation d\'ateliers', 'Rétrospectives', 'Event Storming', 'Story Mapping', 'Amélioration continue', 'Gouvernance des décisions'],
    },
    {
      category: 'Qualité & craft',
      icon: '✓',
      skills: ['Clean Code', 'TDD', 'BDD/Gherkin', 'Code Review', 'Mob programming', 'Coding dojos'],
    },
    {
      category: 'DevOps & outils',
      icon: '⚒',
      skills: ['CI/CD', 'Git', 'Docker', 'Jira', 'YouTrack'],
    },
  ],
  agility: [
    {
      id: 'entreprise',
      scope: 'Rôle transverse, toute l\'organisation',
      icon: '🏛',
      intro: 'Faire progresser le fonctionnement de toutes les équipes de l\'organisation à partir du vécu de chacun, pas d\'une méthode imposée.',
      actions: [
        {
          title: 'Baromètre de fonctionnement des équipes',
          description: 'Conception d\'un questionnaire sur 9 domaines (sens, priorisation, flux, qualité, feedback, autonomie, relation utilisateurs…), analyse, puis restitution aux équipes et à la direction. Des vagues successives mesurent l\'évolution.',
        },
        {
          title: 'Programme d\'ateliers trimestriel',
          description: 'Plan d\'action tiré du baromètre : rétros thématiques pour fermer la boucle d\'amélioration, atelier « Décider ensemble », atelier « Se rapprocher des utilisateurs », puis point d\'étape sur les expérimentations.',
        },
        {
          title: 'Gouvernance des décisions',
          description: 'Registre des décisions partagé dans YouTrack (contexte, options, décision, suivi) : encadrement des travaux hors sprint, librairies communes entre équipes.',
        },
      ],
    },
    {
      id: 'equipe',
      scope: 'Dans mon équipe',
      icon: '👥',
      intro: 'Installer des rituels qui servent l\'équipe et une culture de la qualité partagée par tous.',
      actions: [
        {
          title: 'Scrum au quotidien',
          description: '60+ sprints animés en Scrum Master / Proxy PO, avec Event Storming, Story Mapping et spécifications BDD/Gherkin.',
        },
        {
          title: 'Responsabilités et circuits',
          description: 'Atelier pour rendre visibles les responsabilités de l\'équipe (produit, technique, qualité, fonctionnement) : matrice des rôles, cycle de vie d\'une fonctionnalité, parcours d\'un bug.',
        },
        {
          title: 'Culture craft',
          description: 'Coding dojos TDD, katas de refactoring et mob programming pour partager les pratiques et monter en compétence ensemble.',
        },
        {
          title: 'Mesurer pour s\'améliorer',
          description: 'ROTI de chaque cérémonie avec un outil maison (ROTI Agile), indicateurs de sprint suivis en daily.',
        },
      ],
    },
  ],
  projects: [
    {
      id: 'canyon-notes',
      name: 'Canyon Notes',
      icon: '🏞',
      period: '2026',
      summary: 'PWA hors-ligne de topos et carnet de sorties canyoning : données open data de 8 pays agrégées par scrapers, relevés de débits, cartes, synchronisation offline-first.',
      tags: ['Angular 22', 'Bun', 'Hono', 'Drizzle', 'PWA', 'DDD', 'Python'],
    },
    {
      id: 'skyway',
      name: 'Skyway',
      icon: '🎈',
      period: '2026',
      summary: 'Jeu indé de dirigeable steampunk en 3D low poly, porté par la météo réelle : simulation physique (vent, ascendances, relief) en TypeScript pur partagée entre client et serveur.',
      tags: ['Three.js', 'TypeScript', 'Bun', 'Hono', 'Simulation'],
    },
    {
      id: 'cherche-trouve',
      name: 'Cherche & Trouve',
      icon: '🔍',
      period: '2026',
      summary: 'Jeu d\'objets cachés en PWA, architecture hexagonale (domain / application / infrastructure) et API documentée OpenAPI.',
      tags: ['Angular 22', 'spartan/ui', 'Tailwind', 'Hono', 'SQLite', 'PWA'],
    },
    {
      id: 'riftbound-simulator',
      name: 'Riftbound Simulator',
      icon: '🃏',
      period: '2026',
      summary: 'Moteur de règles d\'un jeu de cartes à collectionner joué par des IA (ISMCTS) pour analyser les matchups.',
      tags: ['TypeScript', 'IA', 'MCTS', 'Moteur de règles'],
    },
    {
      id: 'roti-agile',
      name: 'ROTI Agile',
      icon: '📊',
      period: '2025',
      summary: 'Collecte en temps réel du ROTI (Return On Time Invested) des cérémonies agiles : vote par QR code, résultats diffusés en direct.',
      tags: ['Bun', 'Hono', 'SSE', 'Vitest', 'Agile'],
    },
    {
      id: 'atelier-mecanique',
      name: 'Atelier Mécanique',
      icon: '⚙',
      period: '2026',
      summary: 'Mini-jeux coopératifs en duo pour une soirée enquête steampunk, PWA mobile-first.',
      tags: ['TypeScript', 'PWA', 'esbuild'],
    },
    {
      id: 'promethee-imperial',
      name: 'Le Prométhée Impérial',
      icon: '🎭',
      period: '2026',
      summary: 'Écriture d\'une murder party steampunk pour 8 joueurs à bord d\'un dirigeable : intrigues croisées, fiches personnages et accessoires de jeu.',
      tags: ['Game design', 'Narration', 'JDR'],
    },
  ],
  education: [
    {
      degree: 'Licence SIL – Systèmes Informatiques & Logiciels',
      institution: 'Université de Grenoble',
      year: '2006',
      location: 'Grenoble',
    },
    {
      degree: 'DUT Informatique Industrielle',
      institution: 'IUT de Grenoble',
      year: '2001',
      location: 'Grenoble',
    },
    {
      degree: 'DEUG STAPS · Bac S',
      institution: '',
      year: '',
    },
  ],
  interests: [
    {
      label: 'Canyoning',
      icon: '🏔',
      description: 'Cadre – CAF Grenoble Oisans. Gestion de groupe en milieu hostile, sécurité, prise de décision.',
      easterId: 'canyoning',
    },
    {
      label: 'Escalade & Ski de rando',
      icon: '⛷',
      description: 'Sports de montagne, été comme hiver.',
    },
    {
      label: 'Jeux de société & JDR',
      icon: '🎲',
      description: 'Passionné de jeux de plateau et jeux de rôle.',
      easterId: 'jdr',
    },
  ],
};
