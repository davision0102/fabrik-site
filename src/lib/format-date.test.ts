import { describe, expect, it } from 'vitest'
import { en } from '@/i18n/en'
import { fr } from '@/i18n/fr'
import { formatDate } from './format-date'

describe('formatDate', () => {
  it('écrit la date dans la langue du site, sans décalage de jour', () => {
    expect(formatDate('2026-12-01', 'fr')).toBe('1 décembre 2026')
    expect(formatDate('2026-12-01', 'en')).toBe('December 1, 2026')
  })
})

describe('journal des changements', () => {
  const dates = (entries: { date: string }[]) => entries.map((e) => e.date)

  it('a les mêmes entrées en français et en anglais', () => {
    expect(dates(en.changelog.entries)).toEqual(dates(fr.changelog.entries))
  })

  it('range les entrées de la plus récente à la plus ancienne', () => {
    const list = dates(fr.changelog.entries)
    expect(list).toEqual([...list].sort().reverse())
    for (const date of list) expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('regroupe les changements d’un même jour sur une seule ligne', () => {
    const list = dates(fr.changelog.entries)
    expect(new Set(list).size).toBe(list.length)
  })

  it('a autant de changements par jour dans les deux langues', () => {
    const counts = (entries: { changes: unknown[] }[]) =>
      entries.map((e) => e.changes.length)
    expect(counts(en.changelog.entries)).toEqual(counts(fr.changelog.entries))
  })
})
