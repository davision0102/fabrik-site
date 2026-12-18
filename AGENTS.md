# AGENTS.md

Instructions pour les assistants IA (Claude Code, Codex, Cursor, Copilot…) qui travaillent dans ce projet.
Format ouvert : https://agents.md

## Le projet

Le public visé comprend des designers et des personnes qui ne codent pas : explique simplement ce que tu fais, sans jargon, et propose de vérifier le rendu dans le navigateur.

Ce dépôt est **la vitrine de Fabrik** (`fabrik-site`) : le site qui présente le starter, avec sa landing, la démo animée `/demo` (scénario dans `src/lib/demo-script.ts`, textes dans `demo` des fichiers i18n), la page `/ui` et le journal `/changelog`. Le starter lui-même est un autre dépôt (`davision0102/fabrik`) ; `site.repo` pointe vers lui pour les boutons « Utiliser ce template » et « GitHub ».
Le nom et les liens du projet sont centralisés dans `src/config/site.ts`. Le site est bilingue (français et anglais, sélecteur FR / EN dans l'en-tête) : tous les textes visibles sont dans `src/i18n/fr.ts` et `src/i18n/en.ts`.

## Stack

- React 19 + TypeScript (strict)
- Vite 8
- Tailwind CSS 4 (configuration dans `src/index.css`, pas de `tailwind.config`)
- shadcn/ui sur Base UI (`@base-ui/react`), icônes `lucide-react`
- TanStack Router, routes générées depuis les fichiers
- Vitest + Testing Library

## Commandes

| Commande         | Rôle                                       |
| ---------------- | ------------------------------------------ |
| `npm run dev`    | serveur de développement (localhost:5173)  |
| `npm run build`  | vérification TypeScript + build production |
| `npm run lint`   | ESLint                                     |
| `npm run format` | Prettier (trie aussi les classes Tailwind) |
| `npm test`       | tests Vitest                               |

Avant de dire qu'une tâche est finie : `npm run lint`, `npm test` et `npm run build` doivent passer.

## Structure

```
src/
  config/site.ts      identité du projet (nom, liens)
  i18n/               textes du site : fr.ts (référence), en.ts, sélecteur de langue
  routes/             une page = un fichier (TanStack Router)
  components/         composants de l'app
  components/ui/      composants shadcn — générés, modifiables
  components/not-found.tsx  page 404
  hooks/              hooks React réutilisables
  lib/utils.ts        cn() pour fusionner les classes
  index.css           thème : couleurs, polices, rayons
.agents/skills/       skills (recettes pas à pas) — .claude/skills pointe ici
```

## Conventions

- **Imports** : toujours via l'alias `@/` (`@/components/ui/button`).
- **Pages** : un fichier dans `src/routes/` ; ne jamais modifier `src/routeTree.gen.ts`, il est régénéré automatiquement.
- **Couleurs** : uniquement les tokens du thème (`bg-background`, `text-muted-foreground`, `text-brand`…), jamais de couleurs Tailwind brutes (`bg-blue-500`) ni d'hexadécimal. Le mode sombre en dépend.
- **Composants UI** : ajouter avec `npx shadcn@latest add <nom>`, puis l'exposer sur la page `/ui`.
- **Liens** : `<Link>` de TanStack Router pour la navigation interne, `<a>` pour l'externe.
- **Textes** : jamais écrits en dur dans les composants. Ajoute chaque texte dans `src/i18n/fr.ts` **et** `src/i18n/en.ts` (TypeScript signale une traduction manquante), puis lis-le avec `const { t } = useI18n()`. Le nom du projet vient de `site.name`.
- **Journal** : après un changement visible du site ou du template, ajoute le changement dans `changelog.entries` de `fr.ts` **et** `en.ts` (titre court, une phrase). Une seule entrée par jour : si la date du jour existe déjà en tête, ajoute le changement à sa liste `changes` ; sinon crée une entrée en tête avec la date `AAAA-MM-JJ`. La page `/changelog` et la date du pied de page se mettent à jour seules ; un test vérifie que les deux langues ont les mêmes jours et le même nombre de changements.
- **Simplicité** : pas de nouvelle dépendance sans raison claire, pas de fichiers inutiles.

## Skills disponibles

Recettes dans `.agents/skills/` — lis la bonne avant de commencer :

- `add-page` — créer une nouvelle page et l'ajouter à la navigation
- `add-component` — installer un composant shadcn/ui
- `design-system` — couleurs, polices et règles visuelles du thème
- `rebrand` — renommer le projet et changer son identité
- `add-test` — écrire un test Vitest + Testing Library
- `add-form` — formulaire avec validation (react-hook-form + zod)
- `fetch-data` — charger des données d'une API
- `deploy` — mettre le site en ligne (GitHub Pages déjà configuré)
- `from-figma` — intégrer une maquette (lien Figma, capture) fidèlement
- `polish-ui` — passe de finition : états, responsive, mode sombre, accessibilité
- `add-motion` — animations utiles, bonnes durées, respect de reduced-motion

## Outils MCP

`.mcp.json` déclare le serveur MCP shadcn : il permet de chercher et d'installer des composants depuis le registre shadcn.
