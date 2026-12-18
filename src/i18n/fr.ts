/**
 * Textes du site en français (langue de référence).
 * Toute nouvelle clé ajoutée ici doit aussi être ajoutée dans en.ts :
 * TypeScript signale celles qui manquent.
 */
export const fr = {
  nav: {
    home: 'Accueil',
    demo: 'Démo',
    homeLabel: 'accueil',
    components: 'Composants',
    github: 'Code source sur GitHub',
    language: 'Langue',
  },
  languages: { fr: 'Français', en: 'English' },
  theme: {
    toDark: 'Passer en thème sombre',
    toLight: 'Passer en thème clair',
  },
  copy: { copy: 'Copier la commande', copied: 'Commande copiée' },
  footer: {
    license: 'open source sous licence MIT',
    code: 'Voir le code sur GitHub →',
    updated: 'Mis à jour le',
  },
  demo: {
    eyebrow: 'Démo',
    title: 'De zéro à en ligne, en quelques minutes.',
    intro:
      'À gauche, ce que tu fais. À droite, ce que tu obtiens. On récupère le template, on lance le site, puis l’assistant IA fait le reste.',
    player: 'Démo animée de Fabrik',
    panels: { github: 'GitHub', terminal: 'Terminal', chat: 'Assistant IA' },
    github: {
      label: 'Récupérer le template',
      url: 'github.com/davision0102/fabrik',
      owner: 'davision0102',
      repo: 'fabrik',
      badge: 'Template',
      description: 'Un template React gratuit pour créer un vrai site.',
      useTemplate: 'Utiliser ce template',
      newRepo: 'Nouveau dépôt',
      nameLabel: 'Nom du dépôt',
      name: 'mon-portfolio',
      create: 'Créer le dépôt',
      created: 'Ton dépôt est prêt\u00a0: ton-nom/mon-portfolio',
    },
    terminal: {
      label: 'Lancer le site',
      clone: 'git clone github.com/ton-nom/mon-portfolio',
      cloned: 'Clonage de mon-portfolio… terminé.',
      install: 'cd mon-portfolio && npm install',
      installed: 'added 312 packages in 4s',
      dev: 'npm run dev',
      ready: 'VITE v8 ready → http://localhost:5173/',
    },
    chat: {
      placeholder: 'Décris ce que tu veux…',
      send: 'Envoyer',
    },
    steps: [
      {
        label: 'Première page',
        prompt:
          'Fais-moi une page portfolio : une intro, puis mes projets en grille',
        replies: [
          'Lecture de AGENTS.md et des skills…',
          '✓ Page d’accueil remplacée',
          '✓ 6 projets ajoutés en grille',
        ],
      },
      {
        label: 'Couleur',
        prompt: 'Change la couleur principale en bleu nuit',
        replies: [
          'Skill design-system\u00a0: couleur principale',
          '✓ Tout le site suit la nouvelle couleur',
        ],
      },
      {
        label: 'Mise en ligne',
        prompt: 'Mets le site en ligne',
        replies: ['✓ Envoyé sur GitHub', '✓ En ligne, prêt à partager'],
      },
    ],
    preview: {
      waiting: 'Ton site apparaîtra ici.',
      blankTitle: 'Let’s design.',
      blankText: 'Cette page est vide, et c’est voulu.',
      brand: 'Studio Lumen',
      nav: ['Projets', 'À propos', 'Contact'],
      title: 'Design produit, de l’idée à l’écran.',
      text: 'Je dessine des interfaces simples pour des équipes exigeantes.',
      projects: [
        'Application bancaire',
        'Identité Atelier Nord',
        'Tableau de bord',
        'Site de festival',
        'Appli de jardinage',
        'Design system',
      ],
      localUrl: 'localhost:5173',
      onlineUrl: 'ton-nom.github.io/mon-portfolio',
      online: 'En ligne',
    },
    controls: {
      play: 'Lire',
      pause: 'Pause',
      replay: 'Rejouer',
      steps: 'Étapes de la démo',
    },
  },
  changelog: {
    eyebrow: 'Journal',
    title: 'Les dernières nouveautés',
    intro:
      'Ce qui a changé dans Fabrik, du plus récent au plus ancien. Une ligne par jour, avec tout ce qui a changé ce jour-là.',
    entries: [
      {
        date: '2026-12-18',
        changes: [
          {
            title: 'Une page Démo',
            text: 'Un nouvel onglet montre tout le parcours\u00a0: récupérer le template sur GitHub, lancer le site, puis demander à l’assistant une page, une couleur et la mise en ligne.',
          },
          {
            title: 'Un terminal qui s’écrit tout seul',
            text: 'Sur la page d’accueil, les commandes se tapent lettre par lettre, comme dans un vrai terminal. L’animation se coupe si tu réduis les animations sur ton appareil.',
          },
          {
            title: 'Les skills à l’honneur',
            text: 'La page d’accueil présente les 17 skills inclus, ceux de Fabrik et ceux de la communauté.',
          },
          {
            title: 'Le starter démarre sur une page blanche',
            text: 'Plus de landing à effacer\u00a0: un nouveau projet s’ouvre sur «\u00a0Let’s design\u00a0», sans menu. Cette présentation vit désormais sur son propre site.',
          },
          {
            title: 'Six skills design de la communauté',
            text: 'Impeccable, les Web Interface Guidelines de Vercel, unslop, et trois skills d’Emil Kowalski sont inclus dans le starter.',
          },
          {
            title: 'Un journal des changements',
            text: 'Cette page\u00a0: les nouveautés de Fabrik en bref, avec un lien discret en bas de chaque page.',
          },
        ],
      },
      {
        date: '2026-11-23',
        changes: [
          {
            title: 'Nouvelle couleur\u00a0: vert sauge',
            text: 'Le thème passe à un vert sauge plus doux, en clair comme en sombre.',
          },
        ],
      },
      {
        date: '2026-11-18',
        changes: [
          {
            title: 'Le site parle anglais',
            text: 'Un sélecteur FR / EN dans l’en-tête, des textes rangés dans deux fichiers, et un README en anglais.',
          },
        ],
      },
      {
        date: '2026-11-13',
        changes: [
          {
            title: 'Pensé pour les designers',
            text: 'Nouveaux textes, guide pas à pas, skills design, page 404, démo en ligne et image de partage.',
          },
        ],
      },
    ],
  },
  home: {
    tagline: 'Template React gratuit, pensé pour les designers',
    titleStart: 'Un vrai site React,',
    titleAccent: 'même sans être développeur.',
    description:
      'Fabrik te donne une base déjà prête\u00a0: la mise en page, les composants, le mode sombre et la mise en ligne sont réglés. Tu décris ce que tu veux à ton assistant IA, il écrit le code en respectant le projet.',
    useTemplate: 'Utiliser ce template',
    viewOnGithub: 'Voir sur GitHub',
    projectName: 'mon-projet',
    terminal: {
      prompt: 'ajoute une page portfolio',
      reading: 'Lecture de AGENTS.md et des skills…',
      created: 'src/routes/portfolio.tsx créé',
      linked: 'lien ajouté dans la navigation',
    },
    features: {
      eyebrow: 'Ce qui est déjà prêt',
      title: 'Tout ce qui fait peur au début est déjà réglé.',
      text: 'Pas besoin de savoir configurer un projet. Tu commences directement par la partie que tu préfères\u00a0: le design.',
      items: [
        {
          title: 'Tu décris, l’IA code',
          text: 'Demande ce que tu veux à Claude, Cursor ou Codex en français. Le projet contient un mode d’emploi pour eux\u00a0: ils ajoutent tes pages proprement au lieu de tout casser.',
        },
        {
          title: 'Une bibliothèque de composants',
          text: 'Boutons, champs, fenêtres, cartes\u00a0: comme une librairie Figma, mais en vrai. Tu les vois tous sur la page Composants et tu les personnalises à ton goût.',
        },
        {
          title: 'Ton design system en variables',
          text: 'Couleurs, polices et arrondis sont réglés dans un seul fichier, comme des variables Figma. Tu changes la couleur principale, tout le site suit.',
        },
        {
          title: 'Mode clair et sombre',
          text: 'Les deux thèmes marchent dès le départ, sans rien faire. Le site se souvient même du choix de chaque visiteur.',
        },
        {
          title: 'Des garde-fous',
          text: 'Si quelque chose ne va pas dans le code, le projet te prévient avant que ce soit en ligne. Pas besoin de comprendre comment ça marche pour en profiter.',
        },
        {
          title: 'Un lien à partager',
          text: 'Ton site se publie tout seul et gratuitement sur GitHub Pages. Tu obtiens une vraie adresse à envoyer à un client ou à mettre dans ton portfolio.',
        },
      ],
    },
    skills: {
      eyebrow: 'Skills inclus',
      title: '17 recettes pour que l’IA travaille comme un pro.',
      text: 'Un skill, c’est une fiche que ton assistant lit avant d’agir. Fabrik en contient 17\u00a0: tu n’as pas à les connaître, il choisit tout seul la bonne selon ta demande.',
      own: {
        title: 'Les recettes de Fabrik',
        text: 'Écrites pour ce projet, en français.',
        items: [
          'Créer une page',
          'Intégrer une maquette Figma',
          'Ajouter un composant',
          'Faire un formulaire',
          'Afficher des données',
          'Respecter ton design system',
          'Peaufiner l’interface',
          'Animer avec goût',
          'Écrire des tests',
          'Mettre en ligne',
          'Renommer le projet',
        ],
      },
      community: {
        title: 'Les meilleurs skills design de la communauté',
        text: 'Choisis parmi les références, inclus avec leur licence.',
        by: 'par',
        items: [
          {
            name: 'Impeccable',
            author: 'Paul Bakaus',
            text: 'Critique, peaufine, rend plus audacieux',
          },
          {
            name: 'Web Interface Guidelines',
            author: 'Vercel',
            text: 'Vérifie l’accessibilité et l’ergonomie',
          },
          {
            name: 'unslop',
            author: 'Damir Sokolovsky',
            text: 'Efface le «\u00a0look IA\u00a0»',
          },
          {
            name: 'Design Engineering',
            author: 'Emil Kowalski',
            text: 'Soigne les détails haut de gamme',
          },
          {
            name: 'Apple Design',
            author: 'Emil Kowalski',
            text: 'Mouvement, matières, typographie',
          },
          {
            name: 'Break UI',
            author: 'Emil Kowalski',
            text: 'Teste avec des contenus extrêmes',
          },
        ],
      },
    },
    steps: {
      eyebrow: 'Démarrage',
      title: 'Comment ça marche',
      items: [
        {
          title: 'Récupère le template',
          text: 'Sur GitHub, clique sur «\u00a0Utiliser ce template\u00a0». C’est gratuit, il te faut juste un compte.',
        },
        {
          title: 'Ouvre-le avec ton assistant IA',
          text: 'Dans Claude Code, Cursor ou VS Code. Si c’est ta première fois, le guide du README t’accompagne pas à pas.',
        },
        {
          title: 'Décris ton premier écran',
          text: 'Ton projet s’ouvre sur une page blanche, «\u00a0Let’s design\u00a0». Tu écris «\u00a0Fais-moi une page portfolio avec mes projets en grille\u00a0», l’assistant la construit, tu ajustes le rendu.',
        },
      ],
    },
    cta: {
      title: 'Prêt à commencer\u00a0?',
      text: 'C’est gratuit et open source. Pour ton portfolio, un prototype à montrer ou le site d’un client.',
      components: 'Voir les composants',
    },
  },
  ui: {
    eyebrow: 'Composants',
    title: 'La boîte à outils',
    intro:
      'Tous les composants disponibles, en clair et en sombre. Pour en ajouter un, demande-le simplement à ton assistant IA («\u00a0ajoute un composant Tabs\u00a0») ou lance',
    command: 'npx shadcn@latest add <nom>',
    buttons: {
      default: 'Par défaut',
      secondary: 'Secondaire',
      outline: 'Contour',
      ghost: 'Fantôme',
      destructive: 'Supprimer',
      link: 'Lien',
    },
    badges: { new: 'Nouveau', draft: 'Brouillon', error: 'Erreur' },
    fields: { email: 'ton@email.com', idea: 'Décris ton idée…' },
    dialog: {
      open: 'Ouvrir la fenêtre',
      title: 'Nouveau projet',
      description: 'Donne un nom à ton projet pour commencer.',
      placeholder: 'mon-super-projet',
      cancel: 'Annuler',
      create: 'Créer',
    },
    cards: {
      plans: ['Starter', 'Pro', 'Équipe'],
      description: 'Exemple de carte de contenu.',
      price: (amount: number) => `${amount} €`,
      perMonth: '/mois',
      choose: 'Choisir',
    },
  },
  notFound: {
    title: 'Cette page n’a pas encore été fabriquée.',
    text: 'L’adresse est peut-être mal écrite, ou la page a été déplacée.',
    back: 'Retour à l’accueil',
  },
}

export type Dictionary = typeof fr
