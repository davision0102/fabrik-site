import { createFileRoute } from '@tanstack/react-router'
import { DemoPlayer } from '@/components/demo-player'
import { useI18n } from '@/i18n/context'

export const Route = createFileRoute('/demo')({
  component: DemoPage,
})

function DemoPage() {
  const { t } = useI18n()
  const d = t.demo

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-sm font-medium text-brand">{d.eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        {d.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{d.intro}</p>

      <div className="mt-12">
        <DemoPlayer />
      </div>
    </section>
  )
}
