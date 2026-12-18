import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '@/i18n/context'
import { formatDate } from '@/lib/format-date'

export const Route = createFileRoute('/changelog')({
  component: ChangelogPage,
})

/**
 * Journal des changements. Les entrées sont dans `changelog.entries`
 * de src/i18n/fr.ts et en.ts : une entrée par jour, la plus récente en
 * premier, avec tous les changements du jour dans `changes`.
 */
function ChangelogPage() {
  const { t, lang } = useI18n()
  const c = t.changelog

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-sm font-medium text-brand">{c.eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        {c.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{c.intro}</p>

      <ol className="mt-12 max-w-3xl border-t border-border/60">
        {c.entries.map((entry) => (
          <li
            key={entry.date}
            className="grid gap-1 border-b border-border/60 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6"
          >
            <time
              dateTime={entry.date}
              className="text-sm text-muted-foreground tabular-nums sm:pt-0.5"
            >
              {formatDate(entry.date, lang)}
            </time>
            <ul className="space-y-4">
              {entry.changes.map((change) => (
                <li key={change.title}>
                  <h2 className="font-medium">{change.title}</h2>
                  <p className="mt-1 text-muted-foreground">{change.text}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
