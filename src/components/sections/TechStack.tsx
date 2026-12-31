import { useRef } from 'react'
import ScrollIntro from '../ScrollIntro'
import { useScrollSteps } from '../useScrollSteps'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { portfolio, skillLabels, stackHeading, stackLink } from '../../data/portfolio'

const groups = portfolio.techStack
const intro = 0.24
const logos = import.meta.glob<string>('../../assets/skills/*.svg', {
  eager: true, import: 'default', query: '?url',
})
const logoNames: Record<string, string> = {
  'RabbitMQ (AMQP)': 'rabbitmq',
  'Go (Gin)': 'go',
  'Node.js': 'nodedotjs',
  'Ubuntu Linux': 'ubuntu',
}

function SkillTag({ name }: { name: string }) {
  const slug = logoNames[name] ?? name.toLowerCase().replace(/[ -]/g, '')
  const logo = logos[`../../assets/skills/${slug}.svg`]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-2.5 py-1 font-mono text-[11px] text-foreground/90 lg:text-xs">
      {logo && (
        <span
          aria-hidden="true"
          className="size-3.5 shrink-0 bg-current"
          style={{ mask: `url("${logo}") center / contain no-repeat` }}
        />
      )}
      {name}
    </span>
  )
}

function WindowDots() {
  return (
    <span aria-hidden="true" className="flex gap-1.5">
      <span className="size-2 rounded-full bg-current" />
      <span className="size-2 rounded-full bg-current" />
      <span className="size-2 rounded-full bg-current" />
    </span>
  )
}

export default function TechStack() {
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const { section, active, pinned, select, opening, scrollYProgress } = useScrollSteps(groups.length, intro)
  const last = groups.length - 1
  const group = groups[active]
  if (!group) return null

  const layout = (
    <div className="skills-layout">
      <h2 id="stack-heading" className="skills-heading">{skillLabels.heading}</h2>
      <div
        className="skills-viewport"
        data-start={active === 0}
        data-end={active === last}
        onTouchStart={({ touches }) => {
          const touch = touches[0]
          touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null
        }}
        onTouchEnd={({ changedTouches }) => {
          const start = touchStart.current
          const end = changedTouches[0]
          if (!start || !end) return
          const dx = end.clientX - start.x
          if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.y))) {
            select(active + (dx < 0 ? 1 : -1))
          }
        }}
        onKeyDown={event => {
          if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
          event.preventDefault()
          const next = active + (event.key === 'ArrowRight' ? 1 : -1)
          select(next)
          event.currentTarget.querySelectorAll('button')[next]?.focus({ preventScroll: true })
        }}
      >
        {/* Travel only the width outside the viewport, keeping both end cards fully visible. */}
        <div className="skills-rail" style={{ translate: `calc((100cqw - 100%) * ${last ? active / last : 0}) 0` }}>
          {groups.map(({ category, items, summary }, index) => (
            <button
              key={category}
              type="button"
              aria-label={category}
              aria-pressed={index === active}
              aria-controls="skill-details"
              aria-describedby={`skill-tools-${index}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => select(index)}
              className="skill-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/80 bg-background text-left hover:border-accent/60 focus-visible:outline-offset-[-4px] aria-pressed:border-accent/60"
            >
              <span className="flex w-full items-center justify-between border-b border-border/60 bg-card px-5 py-2 font-mono text-xs text-border group-aria-pressed:bg-accent/10 group-aria-pressed:text-accent md:py-3">
                <WindowDots />
                <span className="text-muted-foreground group-aria-pressed:text-accent">{String(index + 1).padStart(2, '0')}</span>
              </span>
              <span className="skill-body flex w-full flex-1 flex-col items-start">
                <span className="text-xl leading-tight font-extrabold tracking-[-0.035em] text-balance lg:text-2xl xl:text-3xl">{category}</span>
                <span className={`mt-4 text-sm leading-relaxed text-pretty text-muted-foreground ${items.length > 5 ? 'max-md:hidden' : ''}`}>{summary}</span>
                <span id={`skill-tools-${index}`} className="mt-3 flex flex-wrap gap-1.5 md:mt-5">
                  {items.map(item => <SkillTag name={item} key={item} />)}
                </span>
                <ArrowUpRight aria-hidden="true" className="mt-auto hidden self-end text-muted-foreground group-aria-pressed:text-accent md:block" size={18} />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="skills-terminal flex min-w-0 flex-col rounded-2xl border border-border bg-background font-mono">
        <div className="skills-meta relative items-center justify-between border-b border-border/70 bg-card/60 px-5 py-3 text-xs text-muted-foreground">
          <span className="text-border"><WindowDots /></span>
          <span className="absolute left-1/2 -translate-x-1/2 lowercase">{skillLabels.heading}</span>
          <span>{String(active + 1).padStart(2, '0')} / {String(groups.length).padStart(2, '0')}</span>
        </div>
        <div key={active} id="skill-details" aria-live="polite" aria-atomic="true" className="skill-body flex-1">
          <h3 className="hidden items-start gap-2 text-base leading-snug font-semibold tracking-normal md:flex lg:text-lg">
            <ChevronRight className="mt-0.5 shrink-0 text-accent" size={20} aria-hidden="true" />
            {group.category}
          </h3>
          <dl className="space-y-5 text-xs leading-relaxed lg:text-sm">
            <div className="skills-context mt-5 gap-5">
              <dt className="text-muted-foreground lowercase">{skillLabels.context}</dt>
              <dd className="text-accent">{group.context}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground lowercase">{skillLabels.applied}</dt>
              <dd>
                <ul className="mt-2 space-y-2 md:mt-3 md:space-y-2.5">
                  {group.applications.map(line => (
                    <li key={line} className="flex gap-2 text-pretty text-foreground/85">
                      <ChevronRight className="mt-0.5 shrink-0 text-accent" size={15} aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
        <div className="flex items-center justify-between border-t border-border/60 px-3 py-1">
          <button type="button" onClick={() => select(active - 1)} disabled={active === 0} aria-label={skillLabels.previous} className="grid size-11 cursor-pointer place-items-center rounded-full hover:text-accent disabled:cursor-default disabled:text-muted-foreground/40">
            <ArrowLeft size={18} />
          </button>
          <div aria-hidden="true" className="flex gap-2">
            {groups.map(({ category }, i) => <span key={category} className={`h-1 rounded-full ${i === active ? 'w-6 bg-accent' : 'w-2 bg-border'}`} />)}
          </div>
          <button type="button" onClick={() => select(active + 1)} disabled={active === last} aria-label={skillLabels.next} className="grid size-11 cursor-pointer place-items-center rounded-full hover:text-accent disabled:cursor-default disabled:text-muted-foreground/40">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <section ref={section} id={stackLink.id} aria-labelledby="stack-heading" className={pinned ? 'skills-pinned' : 'section-gap'}>
      <div className="skills-stage overflow-clip">
        {pinned ? (
          <ScrollIntro
            label={stackHeading}
            title={skillLabels.heading}
            subtitle={skillLabels.subtitle}
            progress={scrollYProgress}
            end={intro}
            opening={opening}
            onContinue={() => select(0)}
          >
            {layout}
          </ScrollIntro>
        ) : layout}
      </div>
    </section>
  )
}
