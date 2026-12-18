import {
  Bot,
  Check,
  Lock,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  SendHorizontal,
  SquareTerminal,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n/context'
import {
  type ClickTarget,
  type DemoEvent,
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

/** Le scénario complet, construit à partir des textes de la langue active. */
function useDemoSteps(): DemoStep[] {
  const { t } = useI18n()
  const d = t.demo

  return useMemo(() => {
    const g = d.github
    const term = d.terminal
    const [page, color, live] = d.steps

    const chatStep = (
      step: (typeof d.steps)[number],
      middle: DemoEvent[],
      last = false,
    ): DemoStep => {
      const [first, ...rest] = step.replies
      return {
        label: step.label,
        events: [
          { kind: 'set', patch: { panel: 'chat' } },
          { kind: 'type', into: 'chat', text: step.prompt },
          { kind: 'send' },
          { kind: 'say', text: first },
          ...middle,
          ...rest.map((text): DemoEvent => ({ kind: 'say', text })),
          { kind: 'wait', ms: last ? 1500 : 1800 },
        ],
      }
    }

    return [
      {
        label: g.label,
        events: [
          { kind: 'set', patch: { panel: 'github' } },
          { kind: 'wait', ms: 1200 },
          { kind: 'click', target: 'template' },
          { kind: 'set', patch: { github: 1 } },
          { kind: 'type', into: 'repo', text: g.name },
          { kind: 'click', target: 'create' },
          { kind: 'set', patch: { github: 2 } },
          { kind: 'wait', ms: 1600 },
        ],
      },
      {
        label: term.label,
        events: [
          { kind: 'set', patch: { panel: 'terminal' } },
          { kind: 'type', into: 'terminal', text: term.clone },
          { kind: 'run' },
          { kind: 'out', text: term.cloned },
          { kind: 'type', into: 'terminal', text: term.install },
          { kind: 'run' },
          { kind: 'out', text: term.installed },
          { kind: 'type', into: 'terminal', text: term.dev },
          { kind: 'run' },
          { kind: 'out', text: term.ready },
          { kind: 'set', patch: { site: true } },
          { kind: 'wait', ms: 2000 },
        ],
      },
      chatStep(page, [
        { kind: 'set', patch: { blocks: 1 } },
        { kind: 'set', patch: { blocks: 2 } },
        { kind: 'set', patch: { blocks: 3 } },
      ]),
      chatStep(color, [{ kind: 'set', patch: { theme: 'blue' } }]),
      chatStep(live, [{ kind: 'set', patch: { online: true } }], true),
    ]
  }, [d])
}

/**
 * Démo animée : à gauche ce que tu fais (GitHub, terminal, assistant IA),
 * à droite ce que tu obtiens. Les textes sont dans `demo` (src/i18n/).
 * Si le visiteur réduit les animations, rien ne se joue tout seul :
 * il avance avec les points d'étape.
 */
export function DemoPlayer() {
  const { t } = useI18n()
  const d = t.demo
  const steps = useDemoSteps()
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
        <LeftPanel state={state} />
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

function LeftPanel({ state }: { state: DemoState }) {
  const { t } = useI18n()
  const { panel } = state.scene
  const Icon =
    panel === 'github' ? Lock : panel === 'terminal' ? SquareTerminal : Bot

  return (
    <div className="flex h-80 min-w-0 flex-col border-b border-border lg:h-[28rem] lg:border-r lg:border-b-0">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-sm font-medium">
        <Icon className="size-4 text-brand" aria-hidden="true" />
        {panel === 'github' ? (
          <span className="truncate font-mono text-xs font-normal text-muted-foreground">
            {t.demo.github.url}
          </span>
        ) : (
          t.demo.panels[panel]
        )}
      </div>
      {/* `key` rejoue l'apparition à chaque changement de panneau. */}
      <div
        key={panel}
        className="flex min-h-0 flex-1 flex-col motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in"
      >
        {panel === 'github' && <GithubPanel state={state} />}
        {panel === 'terminal' && <TerminalPanel state={state} />}
        {panel === 'chat' && <ChatPanel state={state} />}
      </div>
    </div>
  )
}

/** Version simplifiée et stylisée de la page du template sur GitHub. */
function GithubPanel({ state }: { state: DemoState }) {
  const { t } = useI18n()
  const g = t.demo.github
  const stage = state.scene.github

  return (
    <div className="relative flex-1 overflow-hidden p-5">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted-foreground">{g.owner} /</span>
        <span className="font-semibold">{g.repo}</span>
        <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
          {g.badge}
        </span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{g.description}</p>

      <div className="mt-4">
        <FakeButton pressed={state.pressed} target="template">
          {g.useTemplate}
        </FakeButton>
      </div>

      <div className="mt-5 space-y-2" aria-hidden="true">
        {[70, 55, 80, 45].map((width) => (
          <div key={width} className="flex items-center gap-2">
            <span className="size-3 rounded-sm bg-foreground/10" />
            <span
              className="h-2 rounded-full bg-foreground/10"
              style={{ width: `${width}%` }}
            />
          </div>
        ))}
      </div>

      {stage >= 1 && (
        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border bg-background p-4 shadow-lg motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3">
          {stage === 1 ? (
            <>
              <p className="text-sm font-semibold">{g.newRepo}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                {g.nameLabel}
              </p>
              <p className="mt-1 min-h-8 rounded-lg border border-border px-2.5 py-1.5 font-mono text-xs">
                {state.drafts.repo}
              </p>
              <div className="mt-3">
                <FakeButton pressed={state.pressed} target="create">
                  {g.create}
                </FakeButton>
              </div>
            </>
          ) : (
            <p className="flex items-center gap-2 text-sm font-medium">
              <span className="grid size-5 place-items-center rounded-full bg-brand text-brand-foreground">
                <Check className="size-3" />
              </span>
              {g.created}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

function FakeButton({
  children,
  pressed,
  target,
}: {
  children: React.ReactNode
  pressed: ClickTarget | null
  target: ClickTarget
}) {
  const active = pressed === target
  return (
    <span
      className={cn(
        'relative inline-flex rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-brand-foreground transition-transform duration-150',
        active && 'scale-95 ring-4 ring-brand/25',
      )}
    >
      {children}
      {active && (
        <MousePointer2
          aria-hidden="true"
          className="absolute -right-3 -bottom-4 size-5 fill-foreground text-background"
        />
      )}
    </span>
  )
}

function TerminalPanel({ state }: { state: DemoState }) {
  return (
    <pre className="flex flex-1 flex-col justify-end overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_3rem)] p-5 font-mono text-xs leading-6">
      {state.terminal.map((line, i) => (
        <span
          key={i}
          className={cn(
            'block whitespace-pre-wrap',
            line.output && 'text-muted-foreground',
          )}
        >
          {!line.output && <span className="text-brand">$ </span>}
          {line.text}
        </span>
      ))}
      <span className="block whitespace-pre-wrap">
        <span className="text-brand">$ </span>
        {state.drafts.terminal}
        <span
          aria-hidden="true"
          className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-caret bg-brand motion-reduce:animate-none"
        />
      </span>
    </pre>
  )
}

function ChatPanel({ state }: { state: DemoState }) {
  const { t } = useI18n()
  const c = t.demo.chat
  const draft = state.drafts.chat

  return (
    <>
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
              !draft && 'text-muted-foreground',
            )}
          >
            {draft || c.placeholder}
          </p>
          <span
            aria-hidden="true"
            className={cn(
              'grid size-7 shrink-0 place-items-center rounded-full transition-colors',
              draft
                ? 'bg-brand text-brand-foreground'
                : 'bg-foreground/10 text-muted-foreground',
            )}
          >
            <SendHorizontal className="size-3.5" />
          </span>
          <span className="sr-only">{c.send}</span>
        </div>
      </div>
    </>
  )
}

function Preview({ state }: { state: DemoState }) {
  const { t } = useI18n()
  const p = t.demo.preview
  const { site, blocks, theme, online } = state.scene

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
        <div className="flex min-h-6 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
          {online && <Lock className="size-3 shrink-0 text-brand" />}
          {site && (
            <span className="truncate">
              {online ? `https://${p.onlineUrl}` : `http://${p.localUrl}`}
            </span>
          )}
        </div>
        {online && (
          <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-xs font-medium text-brand-foreground motion-safe:animate-in motion-safe:zoom-in-90 motion-safe:fade-in">
            {p.online}
          </span>
        )}
      </div>

      <div className="relative flex-1 overflow-hidden">
        {!site ? (
          <div className="grid h-full place-items-center p-8">
            <p className="rounded-2xl border border-dashed border-border px-5 py-3 text-sm text-muted-foreground">
              {p.waiting}
            </p>
          </div>
        ) : blocks === 0 ? (
          <Block className="flex h-full flex-col justify-center px-8">
            <p className="font-heading text-4xl font-semibold tracking-tight">
              {p.blankTitle}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{p.blankText}</p>
          </Block>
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

function Block({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:slide-in-from-bottom-2',
        className,
      )}
    >
      {children}
    </div>
  )
}
