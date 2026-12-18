import { useEffect, useState } from 'react'

type Timing = {
  /** Attente avant la première ligne (laisse le temps à la page d'apparaître). */
  start: number
  /** Temps entre deux lettres tapées. */
  char: number
  /** Pause après une commande, comme quand on appuie sur Entrée. */
  enter: number
  /** Temps entre deux lignes de réponse. */
  line: number
}

const defaultTiming: Timing = { start: 700, char: 45, enter: 380, line: 200 }

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Fait « taper » un terminal ligne par ligne.
 *
 * `lines` donne, pour chaque ligne, le nombre de lettres à taper
 * (une commande) ou `null` (une réponse, qui apparaît d'un coup).
 * Renvoie la ligne en cours et le nombre de lettres déjà tapées.
 * Si le visiteur a demandé moins d'animations, tout s'affiche directement.
 */
export function useTypewriter(
  lines: (number | null)[],
  timing: Timing = defaultTiming,
) {
  const last = lines.length - 1
  const [pos, setPos] = useState(() =>
    prefersReducedMotion()
      ? { line: last, chars: Infinity }
      : { line: -1, chars: 0 },
  )

  const current = pos.line >= 0 ? lines[pos.line] : null
  const typing = current !== null && pos.chars < current
  const done = pos.line === last && !typing

  useEffect(() => {
    if (done) return

    let delay: number
    let next: { line: number; chars: number }
    if (pos.line < 0) {
      delay = timing.start
      next = { line: 0, chars: 0 }
    } else if (typing) {
      delay = timing.char
      next = { line: pos.line, chars: pos.chars + 1 }
    } else {
      delay = current === null ? timing.line : timing.enter
      next = { line: pos.line + 1, chars: 0 }
    }

    const id = window.setTimeout(() => setPos(next), delay)
    return () => window.clearTimeout(id)
  }, [pos, typing, done, current, timing])

  return { line: pos.line, chars: pos.chars, done }
}
