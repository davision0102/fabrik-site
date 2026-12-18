import type { Dictionary } from './fr'

/** Textes du site en anglais. Mêmes clés que fr.ts. */
export const en: Dictionary = {
  nav: {
    home: 'Home',
    demo: 'Demo',
    homeLabel: 'home',
    components: 'Components',
    github: 'Source code on GitHub',
    language: 'Language',
  },
  languages: { fr: 'Français', en: 'English' },
  theme: {
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
  },
  copy: { copy: 'Copy command', copied: 'Command copied' },
  footer: {
    license: 'open source under the MIT license',
    code: 'View the code on GitHub →',
    updated: 'Updated',
  },
  demo: {
    eyebrow: 'Demo',
    title: 'Watch Fabrik in action.',
    intro:
      'A conversation with your AI assistant on the left, your site on the right. In four requests, the blank page becomes a live portfolio.',
    player: 'Animated demo of Fabrik',
    chat: {
      title: 'AI assistant',
      placeholder: 'Describe what you want…',
      send: 'Send',
    },
    steps: [
      {
        label: 'Blank page',
        prompt: '',
        replies: [],
      },
      {
        label: 'First page',
        prompt:
          'Make me a portfolio page: a short intro, then my projects in a grid',
        replies: [
          'Reading AGENTS.md and the skills…',
          '✓ Home page replaced',
          '✓ 6 projects added in a grid',
        ],
      },
      {
        label: 'Color',
        prompt: 'Change the main color to midnight blue',
        replies: [
          'design-system skill: main color',
          '✓ The whole site follows the new color',
        ],
      },
      {
        label: 'Go live',
        prompt: 'Put the site online',
        replies: ['✓ Pushed to GitHub', '✓ Live, ready to share'],
      },
    ],
    preview: {
      blankTitle: 'Let’s design.',
      blankText: 'This page is empty on purpose.',
      brand: 'Studio Lumen',
      nav: ['Work', 'About', 'Contact'],
      title: 'Product design, from idea to screen.',
      text: 'I design simple interfaces for demanding teams.',
      projects: [
        'Banking app',
        'Atelier Nord identity',
        'Dashboard',
        'Festival website',
        'Gardening app',
        'Design system',
      ],
      localUrl: 'localhost:5173',
      onlineUrl: 'studio-lumen.github.io',
      online: 'Live',
    },
    controls: {
      play: 'Play',
      pause: 'Pause',
      replay: 'Replay',
      steps: 'Demo steps',
    },
  },
  changelog: {
    eyebrow: 'Changelog',
    title: 'What’s new',
    intro:
      'What changed in Fabrik, newest first. One line per day, with everything that changed that day.',
    entries: [
      {
        date: '2026-12-18',
        changes: [
          {
            title: 'A Demo page',
            text: 'A new tab shows Fabrik in action: a conversation with the assistant on the left, the site building itself on the right.',
          },
          {
            title: 'A terminal that types itself',
            text: 'On the home page, commands are typed letter by letter, like in a real terminal. The animation turns off if you reduce motion on your device.',
          },
          {
            title: 'Skills in the spotlight',
            text: 'The home page now presents the 17 included skills, Fabrik’s own and the community’s.',
          },
          {
            title: 'The starter opens on a blank page',
            text: 'No landing page to delete: a new project opens on "Let’s design", with no menu. This presentation now lives on its own site.',
          },
          {
            title: 'Six community design skills',
            text: 'Impeccable, Vercel’s Web Interface Guidelines, unslop, and three of Emil Kowalski’s skills now ship with the starter.',
          },
          {
            title: 'A changelog',
            text: 'This page: Fabrik’s latest changes at a glance, with a discreet link at the bottom of every page.',
          },
        ],
      },
      {
        date: '2026-11-23',
        changes: [
          {
            title: 'New color: sage green',
            text: 'The theme moves to a softer sage green, in both light and dark mode.',
          },
        ],
      },
      {
        date: '2026-11-18',
        changes: [
          {
            title: 'The site speaks English',
            text: 'An FR / EN switch in the header, text stored in two files, and an English README.',
          },
        ],
      },
      {
        date: '2026-11-13',
        changes: [
          {
            title: 'Made for designers',
            text: 'New copy, a step-by-step guide, design skills, a 404 page, a live demo and a share image.',
          },
        ],
      },
    ],
  },
  home: {
    tagline: 'Free React template, made for designers',
    titleStart: 'A real React website,',
    titleAccent: 'even if you’re not a developer.',
    description:
      'Fabrik gives you a ready-made base: layout, components, dark mode and hosting are all set up. You describe what you want to your AI assistant, and it writes the code following the project’s rules.',
    useTemplate: 'Use this template',
    viewOnGithub: 'View on GitHub',
    projectName: 'my-project',
    terminal: {
      prompt: 'add a portfolio page',
      reading: 'Reading AGENTS.md and skills…',
      created: 'src/routes/portfolio.tsx created',
      linked: 'link added to the navigation',
    },
    features: {
      eyebrow: 'What’s already set up',
      title: 'Everything that’s scary at first is already handled.',
      text: 'No need to know how to configure a project. You start straight with the part you enjoy most: the design.',
      items: [
        {
          title: 'You describe, the AI codes',
          text: 'Ask Claude, Cursor or Codex for what you want, in plain English. The project includes instructions for them, so they add your pages cleanly instead of breaking everything.',
        },
        {
          title: 'A component library',
          text: 'Buttons, inputs, dialogs, cards: like a Figma library, but real. You can see them all on the Components page and tweak them to your taste.',
        },
        {
          title: 'Your design system in variables',
          text: 'Colors, fonts and corner radius live in a single file, like Figma variables. Change the main color, and the whole site follows.',
        },
        {
          title: 'Light and dark mode',
          text: 'Both themes work from the start, with nothing to do. The site even remembers each visitor’s choice.',
        },
        {
          title: 'Safety nets',
          text: 'If something’s wrong in the code, the project warns you before it goes live. You don’t need to understand how it works to benefit from it.',
        },
        {
          title: 'A link to share',
          text: 'Your site is published automatically and for free on GitHub Pages. You get a real address to send to a client or add to your portfolio.',
        },
      ],
    },
    skills: {
      eyebrow: 'Built-in skills',
      title: '17 recipes so your AI works like a pro.',
      text: 'A skill is a guide your assistant reads before it acts. Fabrik ships with 17: you don’t need to know them, it picks the right one based on what you ask.',
      own: {
        title: 'Fabrik’s own recipes',
        text: 'Written for this project.',
        items: [
          'Create a page',
          'Build a Figma design',
          'Add a component',
          'Make a form',
          'Show data',
          'Follow your design system',
          'Polish the interface',
          'Animate with taste',
          'Write tests',
          'Go live',
          'Rename the project',
        ],
      },
      community: {
        title: 'The best design skills from the community',
        text: 'Hand-picked references, included with their license.',
        by: 'by',
        items: [
          {
            name: 'Impeccable',
            author: 'Paul Bakaus',
            text: 'Critiques, polishes, makes it bolder',
          },
          {
            name: 'Web Interface Guidelines',
            author: 'Vercel',
            text: 'Checks accessibility and usability',
          },
          {
            name: 'unslop',
            author: 'Damir Sokolovsky',
            text: 'Removes the “AI look”',
          },
          {
            name: 'Design Engineering',
            author: 'Emil Kowalski',
            text: 'Cares for high-end details',
          },
          {
            name: 'Apple Design',
            author: 'Emil Kowalski',
            text: 'Motion, materials, typography',
          },
          {
            name: 'Break UI',
            author: 'Emil Kowalski',
            text: 'Stress-tests with extreme content',
          },
        ],
      },
    },
    steps: {
      eyebrow: 'Getting started',
      title: 'How it works',
      items: [
        {
          title: 'Grab the template',
          text: 'On GitHub, click “Use this template”. It’s free, you just need an account.',
        },
        {
          title: 'Open it with your AI assistant',
          text: 'In Claude Code, Cursor or VS Code. If it’s your first time, the README guide walks you through it step by step.',
        },
        {
          title: 'Describe your first screen',
          text: 'Your project opens on a blank “Let’s design” page. Write “Make me a portfolio page with my projects in a grid”, the assistant builds it, you fine-tune the result.',
        },
      ],
    },
    cta: {
      title: 'Ready to start?',
      text: 'It’s free and open source. For your portfolio, a prototype to show, or a client’s website.',
      components: 'See the components',
    },
  },
  ui: {
    eyebrow: 'Components',
    title: 'The toolbox',
    intro:
      'Every available component, in light and dark mode. To add one, just ask your AI assistant (“add a Tabs component”) or run',
    command: 'npx shadcn@latest add <name>',
    buttons: {
      default: 'Default',
      secondary: 'Secondary',
      outline: 'Outline',
      ghost: 'Ghost',
      destructive: 'Delete',
      link: 'Link',
    },
    badges: { new: 'New', draft: 'Draft', error: 'Error' },
    fields: { email: 'you@email.com', idea: 'Describe your idea…' },
    dialog: {
      open: 'Open the dialog',
      title: 'New project',
      description: 'Give your project a name to get started.',
      placeholder: 'my-great-project',
      cancel: 'Cancel',
      create: 'Create',
    },
    cards: {
      plans: ['Starter', 'Pro', 'Team'],
      description: 'Example content card.',
      price: (amount: number) => `€${amount}`,
      perMonth: '/month',
      choose: 'Choose',
    },
  },
  notFound: {
    title: 'This page hasn’t been built yet.',
    text: 'The address may be misspelled, or the page has moved.',
    back: 'Back to home',
  },
}
