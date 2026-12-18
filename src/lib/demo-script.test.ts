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
  { label: 'Départ', events: [{ kind: 'wait', ms: 100 }] },
  {
    label: 'Page',
    events: [
      { kind: 'type', text: 'Salut' },
      { kind: 'send' },
      { kind: 'say', text: '✓ Fait' },
      { kind: 'preview', patch: { blocks: 3 } },
      { kind: 'wait', ms: 100 },
    ],
  },
]
const { events, starts } = flatten(steps)

describe('scénario de la démo', () => {
  it('tape le message lettre par lettre dans le champ', () => {
    const state = stateAt(events, { event: 1, chars: 3 })
    expect(state.draft).toBe('Sal')
    expect(state.messages).toEqual([])
  })

  it('envoie le message, affiche la réponse et change l’aperçu', () => {
    const state = stateAt(events, stepEnd(starts, events.length, 1))
    expect(state.draft).toBe('')
    expect(state.messages).toEqual([
      { from: 'user', text: 'Salut' },
      { from: 'assistant', text: '✓ Fait' },
    ])
    expect(state.preview.blocks).toBe(3)
  })

  it('avance lettre par lettre, puis d’événement en événement, puis s’arrête', () => {
    expect(nextPosition(events, { event: 1, chars: 2 })?.pos).toEqual({
      event: 1,
      chars: 3,
    })
    expect(nextPosition(events, { event: 1, chars: 5 })?.pos).toEqual({
      event: 2,
      chars: 0,
    })
    expect(nextPosition(events, { event: events.length - 1, chars: 0 })).toBe(
      null,
    )
  })

  it('retrouve l’étape d’un événement', () => {
    expect(stepOf(starts, 0)).toBe(0)
    expect(stepOf(starts, 3)).toBe(1)
  })
})

describe('textes de la démo', () => {
  it('ont les mêmes étapes et réponses en français et en anglais', () => {
    const shape = (s: typeof fr.demo.steps) =>
      s.map((step) => [Boolean(step.prompt), step.replies.length])
    expect(shape(en.demo.steps)).toEqual(shape(fr.demo.steps))
    expect(en.demo.preview.projects).toHaveLength(
      fr.demo.preview.projects.length,
    )
  })
})
