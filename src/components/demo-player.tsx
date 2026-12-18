import { Lock, Pause, Play, RotateCcw, SendHorizontal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n/context'
import {
  type DemoPosition,
  type DemoState,
  type DemoStep,
  flatten,
  nextPosition,
  stateAt,
  stepEnd,
  stepOf,
} from '@/lib/demo-script'
import { cn } from '@/lib/utils'

/** Pause avant de reboucler, une fois la démo terminée. */
const LOOP_DELAY = 4000

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Démo animée : la conversation avec l'assistant à gauche, l'aperçu du site
 * à droite. Le scénario vient des textes `demo.steps` (src/i18n/).
 * Si le visiteur réduit les animations, rien ne se joue tout seul :
 * il avance avec les points d'étape.
 */
export function DemoPlayer() {
  const { t } = useI18n()
  const d = t.demo

  const steps: DemoStep[] = useMemo(
    () =>
      d.steps.map((step, i) => {
        if (i === 0) {
          return { label: step.label, events: [{ kind: 'wait', ms: 2200 }] }
        }
        const [first, ...rest] = step.replies
        const events: DemoStep['events'] = [
          { kind: 'type', text: step.prompt },
          { kind: 'send' },
          { kind: 'say', text: first },
        ]
        // Ce que chaque demande change dans l'aperçu.
        if (i === 1) {
          events.push(
            { kind: 'preview', patch: { blocks: 1 } },
            { kind: 'preview', patch: { blocks: 2 } },
            { kind: 'say', text: rest[0] },
            { kind: 'preview', patch: { blocks: 3 } },
          )
        } else if (i === 2) {
          events.push({ kind: 'preview', patch: { theme: 'blue' } })
        } else if (i === 3) {
          events.push({ kind: 'preview', patch: { online: true } })
        }
        for (const text of i === 1 ? rest.slice(1) : rest) {
          events.push({ kind: 'say', text })
        }
        events.push({
          kind: 'wait',
          ms: i === d.steps.length - 1 ? 1500 : 2200,
        })
        return { label: step.label, events }
      }),
    [d.steps],
  )
  const { events, starts } = useMemo(() => flatten(steps), [steps])

  const [reduced] = useState(prefersReducedMotion)
  const [playing, setPlaying] = useState(!reduced)
  const [pos, setPos] = useState<DemoPosition>(() =>
    reduced ? stepEnd(starts, events.length, 0) : { event: 0, chars: 0 },
  )

  useEffect(() => {
    if (!playing) return
    const next = nextPosition(events, pos)
    const id = window.setTimeout(
      () => setPos(next ? next.pos : { event: 0, chars: 0 }),
      next ? next.delay : LOOP_DELAY,
    )
    return () => window.clearTimeout(id)
  }, [playing, pos, events])

  const state = stateAt(events, pos)
  const currentStep = stepOf(starts, pos.event)

  function goToStep(step: number) {
    setPlaying(false)
    setPos(stepEnd(starts, events.length, step))
  }

  function replay() {
    setPos({ event: 0, chars: 0 })
    setPlaying(!reduced)
  }

  return (
    <div>
      <section
        aria-label={d.player}
        className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card shadow-2xl ring-1 shadow-foreground/10 ring-foreground/5 lg:grid-cols-[2fr_3fr]"
      >
        <Chat state={state} />
        <Preview state={state} />
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? d.controls.pause : d.controls.play}
            title={playing ? d.controls.pause : d.controls.play}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={replay}
            aria-label={d.controls.replay}
            title={d.controls.replay}
          >
            <RotateCcw />
          </Button>
        </div>

        <ol aria-label={d.controls.steps} className="flex flex-wrap gap-1">
          {steps.map((step, i) => (
            <li key={step.label}>
              <button
                type="button"
                onClick={() => goToStep(i)}
                aria-current={i === currentStep ? 'step' : undefined}
                className={cn(
                  'flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-colors',
                  i === currentStep
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'grid size-5 place-items-center rounded-full text-xs font-semibold tabular-nums',
                    i <= currentStep
                      ? 'bg-brand text-brand-foreground'
                      : 'bg-foreground/10',
                  )}
                >
                  {i + 1}
                </span>
                {step.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function Chat({ state }: { state: DemoState }) {
  const { t } = useI18n()
  const c = t.demo.chat

  return (
    <div className="flex h-80 min-w-0 flex-col border-b border-border lg:h-[28rem] lg:border-r lg:border-b-0">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-sm font-medium">
        <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
        {c.title}
      </div>

      {/* Les messages s'empilent par le bas : les plus anciens sortent par le haut. */}
      <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_3rem)] p-4">
        {state.messages.map((message, i) =>
          message.from === 'user' ? (
            <p
              key={i}
              className="mt-2 max-w-[85%] self-end rounded-2xl rounded-br-md bg-foreground px-3.5 py-2 text-sm text-background motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2"
            >
              {message.text}
            </p>
          ) : (
            <p
              key={i}
              className={cn(
                'font-mono text-xs motion-safe:animate-in motion-safe:fade-in',
                message.text.startsWith('✓')
                  ? 'text-foreground'
                  : 'text-muted-foreground',
              )}
            >
              {message.text.startsWith('✓') ? (
                <>
                  <span className="text-brand">✓</span>
                  {message.text.slice(1)}
                </>
              ) : (
                message.text
              )}
            </p>
          ),
        )}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 rounded-2xl border border-border bg-background px-3 py-2">
          <p
            className={cn(
              'min-h-5 flex-1 truncate text-sm',
              !state.draft && 'text-muted-foreground',
            )}
          >
            {state.draft || c.placeholder}
          </p>
          <span
            aria-hidden="true"
            className={cn(
              'grid size-7 shrink-0 place-items-center rounded-full transition-colors',
              state.draft
                ? 'bg-brand text-brand-foreground'
                : 'bg-foreground/10 text-muted-foreground',
            )}
          >
            <SendHorizontal className="size-3.5" />
          </span>
          <span className="sr-only">{c.send}</span>
        </div>
      </div>
    </div>
  )
}

function Preview({ state }: { state: DemoState }) {
  const { t } = useI18n()
  const p = t.demo.preview
  const { blocks, theme, online } = state.preview

  return (
    <div
      className={cn(
        'flex h-[26rem] min-w-0 flex-col bg-background lg:h-[28rem]',
        theme === 'blue' && 'demo-blue',
      )}
    >
      {/* Barre d'adresse du navigateur */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
          {online && <Lock className="size-3 shrink-0 text-brand" />}
          <span className="truncate">
            {online ? `https://${p.onlineUrl}` : `http://${p.localUrl}`}
          </span>
        </div>
        {online && (
          <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-xs font-medium text-brand-foreground motion-safe:animate-in motion-safe:zoom-in-90 motion-safe:fade-in">
            {p.online}
          </span>
        )}
      </div>

      <div className="relative flex-1 overflow-hidden">
        {blocks === 0 ? (
          <div className="flex h-full flex-col justify-center px-8">
            <p className="font-heading text-4xl font-semibold tracking-tight">
              {p.blankTitle}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{p.blankText}</p>
          </div>
        ) : (
          <div className="px-6 py-5">
            <Block>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <span className="size-4 rounded-md bg-brand transition-colors duration-500" />
                  {p.brand}
                </span>
                <span className="hidden gap-3 text-xs text-muted-foreground sm:flex">
                  {p.nav.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </span>
              </div>
            </Block>

            {blocks >= 2 && (
              <Block>
                <p className="mt-6 max-w-sm font-heading text-2xl leading-tight font-semibold tracking-tight">
                  {p.title}
                </p>
                <p className="mt-2 max-w-sm text-xs text-muted-foreground">
                  {p.text}
                </p>
              </Block>
            )}

            {blocks >= 3 && (
              <div className="mt-5 grid grid-cols-3 gap-x-2.5 gap-y-2">
                {p.projects.map((project, i) => (
                  <div
                    key={project}
                    className="fill-mode-both motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2"
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    <div
                      className="aspect-[2/1] rounded-lg bg-brand transition-colors duration-500"
                      style={{ opacity: 0.18 + (i % 3) * 0.14 }}
                    />
                    <p className="mt-1.5 truncate text-[11px] text-muted-foreground">
                      {project}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Block({ children }: { children: React.ReactNode }) {
  return (
    <div className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:slide-in-from-bottom-2">
      {children}
    </div>
  )
}
