/**
 * Scénario de la page Démo : une suite d'événements rejoués dans l'ordre.
 * Ce fichier ne contient que la logique (testée) ; l'affichage est dans
 * src/components/demo-player.tsx et les textes dans src/i18n/.
 */

export type PreviewState = {
  /** Nombre de blocs du portfolio affichés (0 = page blanche « Let's design »). */
  blocks: number
  /** Couleur principale de l'aperçu. */
  theme: 'green' | 'blue'
  /** Le site est-il en ligne (barre d'adresse publique) ? */
  online: boolean
}

export type ChatMessage = { from: 'user' | 'assistant'; text: string }

export type DemoEvent =
  | { kind: 'wait'; ms: number }
  | { kind: 'type'; text: string }
  | { kind: 'send' }
  | { kind: 'say'; text: string }
  | { kind: 'preview'; patch: Partial<PreviewState> }

export type DemoState = {
  /** Texte en cours de frappe dans le champ du chat. */
  draft: string
  messages: ChatMessage[]
  preview: PreviewState
}

/** Une étape vue par le visiteur (un point sous le lecteur). */
export type DemoStep = { label: string; events: DemoEvent[] }

/** Position dans le scénario : l'événement en cours et les lettres tapées. */
export type DemoPosition = { event: number; chars: number }

export const initialPreview: PreviewState = {
  blocks: 0,
  theme: 'green',
  online: false,
}

/** Durées en millisecondes. */
export const timing = {
  char: 32,
  afterType: 350,
  send: 450,
  say: 650,
  preview: 550,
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
    draft: '',
    messages: [],
    preview: { ...initialPreview },
  }

  const end = Math.min(pos.event, events.length)
  for (let i = 0; i <= end && i < events.length; i++) {
    const event = events[i]
    const current = i === pos.event
    switch (event.kind) {
      case 'type':
        state.draft = current ? event.text.slice(0, pos.chars) : event.text
        break
      case 'send':
        if (!current) {
          state.messages.push({ from: 'user', text: state.draft })
          state.draft = ''
        }
        break
      case 'say':
        state.messages.push({ from: 'assistant', text: event.text })
        break
      case 'preview':
        Object.assign(state.preview, event.patch)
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
