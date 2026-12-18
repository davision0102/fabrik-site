import { describe, expect, it } from 'vitest'
import { en } from '@/i18n/en'
import { fr } from '@/i18n/fr'
import {
  type DemoStep,
  flatten,
  nextPosition,
  stateAt,
  stepEnd,
  stepOf,
} from './demo-script'

const steps: DemoStep[] = [
  {
    label: 'GitHub',
    events: [
      { kind: 'click', target: 'template' },
      { kind: 'set', patch: { github: 1 } },
      { kind: 'type', into: 'repo', text: 'site' },
      { kind: 'wait', ms: 100 },
    ],
  },
  {
    label: 'Terminal',
    events: [
      { kind: 'set', patch: { panel: 'terminal' } },
      { kind: 'type', into: 'terminal', text: 'npm run dev' },
      { kind: 'run' },
      { kind: 'out', text: 'ready' },
      { kind: 'set', patch: { site: true } },
      { kind: 'wait', ms: 100 },
    ],
  },
  {
    label: 'Chat',
    events: [
      { kind: 'set', patch: { panel: 'chat' } },
      { kind: 'type', into: 'chat', text: 'Salut' },
      { kind: 'send' },
      { kind: 'say', text: '✓ Fait' },
      { kind: 'set', patch: { blocks: 3 } },
      { kind: 'wait', ms: 100 },
    ],
  },
]
const { events, starts } = flatten(steps)

describe('scénario de la démo', () => {
  it('montre le clic sur un bouton seulement pendant le clic', () => {
    expect(stateAt(events, { event: 0, chars: 0 }).pressed).toBe('template')
    expect(stateAt(events, { event: 1, chars: 0 }).pressed).toBe(null)
  })

  it('tape le nom du dépôt lettre par lettre', () => {
    const state = stateAt(events, { event: 2, chars: 2 })
    expect(state.drafts.repo).toBe('si')
    expect(state.scene.github).toBe(1)
  })

  it('lance la commande dans le terminal, puis le site apparaît', () => {
    const state = stateAt(events, stepEnd(starts, events.length, 1))
    expect(state.scene.panel).toBe('terminal')
    expect(state.terminal).toEqual([
      { text: 'npm run dev' },
      { text: 'ready', output: true },
    ])
    expect(state.drafts.terminal).toBe('')
    expect(state.scene.site).toBe(true)
  })

  it('envoie le message à l’assistant et construit la page', () => {
    const state = stateAt(events, stepEnd(starts, events.length, 2))
    expect(state.messages).toEqual([
      { from: 'user', text: 'Salut' },
      { from: 'assistant', text: '✓ Fait' },
    ])
    expect(state.scene.blocks).toBe(3)
  })

  it('avance lettre par lettre, puis d’événement en événement, puis s’arrête', () => {
    expect(nextPosition(events, { event: 2, chars: 1 })?.pos).toEqual({
      event: 2,
      chars: 2,
    })
    expect(nextPosition(events, { event: 2, chars: 4 })?.pos).toEqual({
      event: 3,
      chars: 0,
    })
    expect(nextPosition(events, { event: events.length - 1, chars: 0 })).toBe(
      null,
    )
  })

  it('retrouve l’étape d’un événement', () => {
    expect(stepOf(starts, 0)).toBe(0)
    expect(stepOf(starts, starts[2] + 1)).toBe(2)
  })
})

describe('textes de la démo', () => {
  it('ont les mêmes étapes et réponses en français et en anglais', () => {
    const shape = (s: typeof fr.demo.steps) =>
      s.map((step) => step.replies.length)
    expect(shape(en.demo.steps)).toEqual(shape(fr.demo.steps))
    expect(en.demo.preview.projects).toHaveLength(
      fr.demo.preview.projects.length,
    )
  })
})
