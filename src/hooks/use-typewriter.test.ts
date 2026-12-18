import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTypewriter } from './use-typewriter'

const timing = { start: 100, char: 10, enter: 50, line: 20 }

function mockReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({ matches: reduce })
}

describe('useTypewriter', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('tape les commandes lettre par lettre, puis affiche les réponses', () => {
    mockReducedMotion(false)
    // une commande de 3 lettres, puis une réponse
    const { result } = renderHook(() => useTypewriter([3, null], timing))

    expect(result.current.line).toBe(-1)

    act(() => vi.advanceTimersByTime(100))
    expect(result.current).toMatchObject({ line: 0, chars: 0 })

    act(() => vi.advanceTimersByTime(10))
    act(() => vi.advanceTimersByTime(10))
    expect(result.current).toMatchObject({ line: 0, chars: 2 })

    act(() => vi.advanceTimersByTime(10))
    act(() => vi.advanceTimersByTime(50))
    expect(result.current).toMatchObject({ line: 1, done: true })
  })

  it('affiche tout directement si le visiteur réduit les animations', () => {
    mockReducedMotion(true)
    const { result } = renderHook(() => useTypewriter([3, null, 4], timing))

    expect(result.current.line).toBe(2)
    expect(result.current.done).toBe(true)
  })
})
