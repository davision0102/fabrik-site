import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Bot,
  Layers,
  MoonStar,
  Palette,
  Rocket,
  ShieldCheck,
} from 'lucide-react'
import { CopyCommand } from '@/components/copy-command'
import { GithubIcon } from '@/components/github-icon'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/config/site'
import { useTypewriter } from '@/hooks/use-typewriter'
import { useI18n } from '@/i18n/context'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const featureIcons = [Bot, Layers, Palette, MoonStar, ShieldCheck, Rocket]

const stack = [
  'React 19',
  'TypeScript',
  'Vite 8',
  'Tailwind CSS 4',
  'shadcn/ui',
  'TanStack Router',
  'Vitest',
]

function HomePage() {
  return (
    <>
      <Hero />
      <Stack />
      <Features />
      <Skills />
      <Steps />
      <FinalCta />
    </>
  )
}

function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(var(--color-border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] [background-size:22px_22px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 md:pt-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0 animate-in duration-700 fade-in slide-in-from-bottom-3 motion-reduce:animate-none">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="size-1.5 rounded-full bg-brand" />
            {t.home.tagline}
          </span>

          <h1 className="mt-6 text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-[4rem]">
            {t.home.titleStart}{' '}
            <span className="text-brand">{t.home.titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            {t.home.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.templateUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5')}
            >
              {t.home.useTemplate}
              <ArrowRight data-icon="inline-end" />
            </a>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'h-11 px-5',
              )}
            >
              <GithubIcon data-icon="inline-start" className="size-4" />
              {t.home.viewOnGithub}
            </a>
          </div>

          <CopyCommand
            command={`npx degit ${site.repo} ${t.home.projectName}`}
            className="mt-6 max-w-lg"
          />
        </div>

        <TerminalPreview />
      </div>
    </section>
  )
}

type TerminalLine =
  { command: string } | { output: React.ReactNode; muted?: boolean }

function TerminalPreview() {
  const { t } = useI18n()
  const term = t.home.terminal

  const lines: TerminalLine[] = [
    { command: 'npm install' },
    { output: 'added 312 packages in 4s', muted: true },
    { command: 'npm run dev' },
    {
      output: (
        <>
          <span className="text-brand">VITE v8</span>{' '}
          <span className="text-muted-foreground">ready in 380 ms</span>
        </>
      ),
    },
    { output: '➜ Local: http://localhost:5173/', muted: true },
    { output: '\u00a0' },
    { command: `claude "${term.prompt}"` },
    { output: term.reading, muted: true },
    {
      output: (
        <>
          <span className="text-brand">✓</span> {term.created}
        </>
      ),
    },
    {
      output: (
        <>
          <span className="text-brand">✓</span> {term.linked}
        </>
      ),
    },
    // Invite finale, vide, où le curseur clignote une fois tout tapé.
    { command: '' },
  ]

  const typewriter = useTypewriter(
    lines.map((line) => ('command' in line ? line.command.length : null)),
  )

  return (
    <div className="min-w-0 animate-in delay-150 duration-700 fill-mode-both fade-in slide-in-from-bottom-6 motion-reduce:animate-none">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl ring-1 shadow-foreground/10 ring-foreground/5">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-foreground/15" />
          <span className="size-3 rounded-full bg-foreground/15" />
          <span className="size-3 rounded-full bg-foreground/15" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            {t.home.projectName} · zsh
          </span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
          <code>
            {lines.map((line, i) => {
              // Tout le texte reste dans la page (lecteurs d'écran, taille
              // stable) : ce qui n'est pas encore « tapé » est juste transparent.
              const hidden = i > typewriter.line
              const active = i === typewriter.line
              if ('command' in line) {
                const typed = active ? typewriter.chars : Infinity
                return (
                  <Line key={i} prompt hidden={hidden}>
                    {line.command.slice(0, typed)}
                    {active && <Caret />}
                    <span className="opacity-0">
                      {line.command.slice(typed)}
                    </span>
                  </Line>
                )
              }
              return (
                <Line key={i} muted={line.muted} hidden={hidden}>
                  {line.output}
                </Line>
              )
            })}
          </code>
        </pre>
      </div>
    </div>
  )
}

function Caret() {
  return (
    <span
      aria-hidden="true"
      className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-caret bg-brand motion-reduce:animate-none"
    />
  )
}

function Line({
  children,
  prompt,
  muted,
  hidden,
}: {
  children: React.ReactNode
  prompt?: boolean
  muted?: boolean
  hidden?: boolean
}) {
  return (
    <span
      className={cn(
        'block',
        muted && 'text-muted-foreground',
        hidden && 'opacity-0',
      )}
    >
      {prompt && <span className="text-brand select-none">$ </span>}
      {children}
    </span>
  )
}

function Stack() {
  return (
    <section className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-6 sm:px-6">
        {stack.map((item) => (
          <span
            key={item}
            className="font-heading text-sm font-medium text-muted-foreground"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}

function Features() {
  const { t } = useI18n()
  const f = t.home.features

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow={f.eyebrow} title={f.title} text={f.text} />

      <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {f.items.map(({ title, text }, i) => {
          const Icon = featureIcons[i]
          return (
            <div
              key={title}
              className="group bg-card p-7 transition-colors hover:bg-secondary/40"
            >
              <div className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand transition-transform duration-300 group-hover:-rotate-6">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Skills() {
  const { t } = useI18n()
  const s = t.home.skills

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} text={s.text} />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border p-7">
          <h3 className="text-lg font-semibold">{s.own.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{s.own.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.own.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border p-7">
          <h3 className="text-lg font-semibold">{s.community.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {s.community.text}
          </p>
          <ul className="mt-6 divide-y divide-border/60">
            {s.community.items.map((item) => (
              <li key={item.name} className="py-3 first:pt-0 last:pb-0">
                <p className="text-sm">
                  <span className="font-medium">{item.name}</span>{' '}
                  <span className="text-muted-foreground">
                    {s.community.by} {item.author}
                  </span>
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Steps() {
  const { t } = useI18n()
  const s = t.home.steps

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} />
      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {s.items.map((step, i) => (
          <li
            key={step.title}
            className="relative rounded-3xl border border-border p-7"
          >
            <span className="font-heading text-5xl font-semibold text-brand/30">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function FinalCta() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-foreground px-8 py-16 text-center text-background sm:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl"
        />
        <h2 className="relative text-3xl font-semibold tracking-tight sm:text-5xl">
          {t.home.cta.title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-lg text-background/70">
          {t.home.cta.text}
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={site.templateUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'h-11 bg-brand px-5 text-brand-foreground hover:bg-brand/90',
            )}
          >
            {t.home.useTemplate}
            <ArrowRight data-icon="inline-end" />
          </a>
          <Link
            to="/ui"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'lg' }),
              'h-11 px-5 text-background hover:bg-background/10 hover:text-background',
            )}
          >
            {t.home.cta.components}
          </Link>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text?: string
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium text-brand">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </div>
  )
}
