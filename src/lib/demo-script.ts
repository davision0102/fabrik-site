/**
 * Scénario de la page Démo : une suite d'événements rejoués dans l'ordre.
 * Ce fichier ne contient que la logique (testée) ; l'affichage est dans
 * src/components/demo-player.tsx et les textes dans src/i18n/.
 */

/** Ce qui est affiché à l'écran, hors textes tapés. */
export type Scene = {
  /** Panneau de gauche : ce que tu fais. */
  panel: 'github' | 'terminal' | 'chat'
  /** GitHub : 0 = page du template, 1 = création du dépôt, 2 = dépôt créé. */
  github: 0 | 1 | 2
  /** Le site tourne-t-il (après `npm run dev`) ? */
  site: boolean
  /** Nombre de blocs du portfolio affichés (0 = page blanche « Let's design »). */
  blocks: number
  theme: 'green' | 'blue'
  online: boolean
}

export type ChatMessage = { from: 'user' | 'assistant'; text: string }
export type TerminalLine = { text: string; output?: boolean }
export type TypeTarget = 'repo' | 'terminal' | 'chat'
/** Bouton sur lequel le curseur clique. */
export type ClickTarget = 'template' | 'create'

export type DemoEvent =
  | { kind: 'wait'; ms: number }
  | { kind: 'type'; into: TypeTarget; text: string }
  | { kind: 'send' }
  | { kind: 'run' }
  | { kind: 'out'; text: string }
  | { kind: 'say'; text: string }
  | { kind: 'click'; target: ClickTarget }
  | { kind: 'set'; patch: Partial<Scene> }

export type DemoState = {
  scene: Scene
  /** Textes en cours de frappe, par champ. */
  drafts: Record<TypeTarget, string>
  terminal: TerminalLine[]
  messages: ChatMessage[]
  /** Bouton en train d'être cliqué. */
  pressed: ClickTarget | null
}

/** Une étape vue par le visiteur (un point sous le lecteur). */
export type DemoStep = { label: string; events: DemoEvent[] }

/** Position dans le scénario : l'événement en cours et les lettres tapées. */
export type DemoPosition = { event: number; chars: number }

export const initialScene: Scene = {
  panel: 'github',
  github: 0,
  site: false,
  blocks: 0,
  theme: 'green',
  online: false,
}

/** Durées en millisecondes. */
export const timing = {
  char: 30,
  afterType: 300,
  send: 400,
  run: 350,
  out: 450,
  say: 500,
  click: 450,
  set: 450,
}

export function flatten(steps: DemoStep[]) {
  const events: DemoEvent[] = []
  const starts: number[] = []
  for (const step of steps) {
    starts.push(events.length)
    events.push(...step.events)
  }
  return { events, starts }
}

/** L'état affiché à une position donnée, en rejouant les événements depuis le début. */
export function stateAt(events: DemoEvent[], pos: DemoPosition): DemoState {
  const state: DemoState = {
    scene: { ...initialScene },
    drafts: { repo: '', terminal: '', chat: '' },
    terminal: [],
    messages: [],
    pressed: null,
  }

  const end = Math.min(pos.event, events.length - 1)
  for (let i = 0; i <= end; i++) {
    const event = events[i]
    const current = i === pos.event
    switch (event.kind) {
      case 'type':
        state.drafts[event.into] = current
          ? event.text.slice(0, pos.chars)
          : event.text
        break
      case 'send':
        if (!current) {
          state.messages.push({ from: 'user', text: state.drafts.chat })
          state.drafts.chat = ''
        }
        break
      case 'run':
        if (!current) {
          state.terminal.push({ text: state.drafts.terminal })
          state.drafts.terminal = ''
        }
        break
      case 'out':
        state.terminal.push({ text: event.text, output: true })
        break
      case 'say':
        state.messages.push({ from: 'assistant', text: event.text })
        break
      case 'click':
        if (current) state.pressed = event.target
        break
      case 'set':
        Object.assign(state.scene, event.patch)
        break
      case 'wait':
        break
    }
  }
  return state
}

/**
 * La position suivante et le temps à attendre avant d'y passer.
 * `null` à la fin du scénario.
 */
export function nextPosition(
  events: DemoEvent[],
  pos: DemoPosition,
): { pos: DemoPosition; delay: number } | null {
  const event = events[pos.event]
  if (!event) return null

  if (event.kind === 'type' && pos.chars < event.text.length) {
    return {
      pos: { event: pos.event, chars: pos.chars + 1 },
      delay: timing.char,
    }
  }
  if (pos.event + 1 >= events.length) return null

  const delay =
    event.kind === 'wait'
      ? event.ms
      : event.kind === 'type'
        ? timing.afterType
        : timing[event.kind]
  return { pos: { event: pos.event + 1, chars: 0 }, delay }
}

/** Fin d'une étape : tout ce qu'elle contient est appliqué. */
export function stepEnd(starts: number[], total: number, step: number) {
  const next = starts[step + 1] ?? total
  return { event: next - 1, chars: Infinity }
}

/** L'étape à laquelle appartient un événement. */
export function stepOf(starts: number[], event: number) {
  let step = 0
  starts.forEach((start, i) => {
    if (event >= start) step = i
  })
  return step
}
