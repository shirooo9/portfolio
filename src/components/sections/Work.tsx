import { useInView, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { useScrollSteps } from '../useScrollSteps'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { portfolio, workLabels, workLink, type Project } from '../../data/portfolio'
import ProjectGallery from '../ProjectGallery'
import Reveal from '../Reveal'

const fieldLabel = 'font-mono text-xs tracking-wider text-muted-foreground lowercase'

function ProjectLinks({ project }: { project: Project }) {
  const actions = (['github', 'caseStudy', 'demo'] as const).flatMap(key => {
    if (key === 'github' && /private|internal/i.test(project.repositoryStatus ?? '')) return []
    const url = project.links?.[key]?.trim()
    if (!url || !/^https?:\/\//i.test(url) || !URL.canParse(url)) return []
    return [{ key, url }]
  })

  if (!actions.length) return null

  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
      {actions.map(({ key, url }) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          {workLabels.links[key]}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

interface ProjectRowProps {
  project: Project
  expanded: boolean
  onToggle: (button: HTMLButtonElement) => void
}

function ProjectRow({ project, expanded, onToggle }: ProjectRowProps) {
  const panelId = `project-${project.index}`

  return (
    <li className="border-b border-border/80 last:border-0">
      <h3>
        <button
          type="button"
          id={`${panelId}-toggle`}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={event => onToggle(event.currentTarget)}
          className="group grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-3 py-5 text-left font-normal tracking-normal text-muted-foreground hover:text-foreground aria-expanded:text-foreground motion-safe:transition-colors sm:gap-x-5 md:py-7 lg:grid-cols-[auto_1fr_auto_auto]"
        >
          <span className="flex gap-0.5 font-mono text-sm font-semibold group-aria-expanded:text-accent sm:text-base">
            {project.index.split('').map((digit, position) => (
              <span key={position} className="relative grid h-6 w-4 place-items-center rounded-[3px] border border-border bg-muted/60 after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-background/60 sm:h-7 sm:w-5">
                {digit}
              </span>
            ))}
          </span>
          <span className="font-mono text-base leading-snug font-semibold tracking-tight text-pretty sm:text-lg lg:text-xl">
            {project.title}
          </span>
          <span className="col-span-2 col-start-1 row-start-2 flex flex-wrap items-center gap-3 font-mono text-[11px] sm:col-span-1 sm:col-start-2 lg:col-start-3 lg:row-start-1 lg:gap-5">
            <span className="rounded-full bg-accent/10 px-2.5 py-1 leading-normal text-accent">{project.category}</span>
          </span>
          <ArrowUpRight
            size={19}
            aria-hidden="true"
            className="col-start-3 row-start-1 group-aria-expanded:rotate-90 group-aria-expanded:text-accent motion-safe:transition-transform lg:col-start-4"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={`${panelId}-toggle`}
        hidden={!expanded}
      >
        <div className="grid gap-7 pt-2 pb-8 sm:pl-[3.875rem] md:pb-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
          <div>
            <h4 className={fieldLabel}>{workLabels.summary}</h4>
            <p className="mt-3 text-[15px] leading-relaxed text-pretty text-foreground/90 sm:text-base xl:text-lg">
              {project.summary}
            </p>
            <h4 className={`mt-6 ${fieldLabel}`}>{workLabels.stack}</h4>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.techStack.map(tool => (
                <li key={tool} className="rounded-full border border-border px-2.5 py-1 font-mono text-xs">
                  {tool}
                </li>
              ))}
            </ul>
            <ProjectLinks project={project} />
          </div>
          <div>
            <h4 className={fieldLabel}>{workLabels.highlights}</h4>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-pretty text-foreground/75 lg:text-base">
              {project.highlights.map(highlight => (
                <li key={highlight} className="flex gap-2">
                  <ChevronRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                  {highlight}
                </li>
              ))}
            </ul>
            {expanded && <ProjectGallery project={project} />}
          </div>
        </div>
      </div>
    </li>
  )
}

function ScrambledText({ heading }: { heading: string }) {
  const title = useRef<HTMLSpanElement>(null)
  const seen = useInView(title, { once: true, margin: '0px 0px -20% 0px' })
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = title.current
    if (!node || !seen || reduced) return
    let frame = 0
    const symbols = '01<>_#*+=/{}'
    const timer = window.setInterval(() => {
      const step = Math.floor(++frame * heading.length / 13)
      node.textContent = [...heading].map((letter, i) =>
        i < step || letter === ' ' ? letter : symbols[Math.floor(Math.random() * symbols.length)]
      ).join('')
      if (step >= heading.length) window.clearInterval(timer)
    }, 46)
    return () => {
      window.clearInterval(timer)
      node.textContent = heading
    }
  }, [seen, reduced, heading])

  return <span ref={title} aria-hidden="true">{heading}</span>
}

const projects = portfolio.projects

export default function Work() {
  const { section, pinned, active, select, progress } = useScrollSteps(projects.length)
  const list = useRef<HTMLOListElement>(null)
  const [openIndex, setOpenIndex] = useState<string | null>(projects[0]?.index ?? null)
  const pendingButton = useRef<HTMLButtonElement | null>(null)

  useLayoutEffect(() => {
    if (pinned) setOpenIndex(projects[active]?.index ?? null)
  }, [active, pinned])

  // Give tall projects the middle of their scroll interval to show the gallery.
  function positionList() {
    const viewport = list.current
    const row = viewport?.children[active] as HTMLElement | undefined
    if (!pinned || !viewport || !row || openIndex !== projects[active]?.index) return
    const portion = Math.max(0, Math.min(1, (progress.get() * projects.length - active - 0.1) / 0.78))
    viewport.scrollTop = row.offsetTop + Math.max(0, row.offsetHeight - viewport.clientHeight) * portion
  }

  useMotionValueEvent(progress, 'change', positionList)
  useLayoutEffect(() => {
    const viewport = list.current
    const row = viewport?.children[active]
    if (!viewport || !row || !pinned) return
    // Fit whole headings around the open project, including the last few steps.
    function fitRows() {
      if (!viewport || !(row instanceof HTMLElement)) return
      const limit = parseFloat(getComputedStyle(viewport).maxHeight)
      let first = row
      let last = row
      while (last.nextElementSibling instanceof HTMLElement) {
        const next = last.nextElementSibling
        if (next.offsetTop + next.offsetHeight - first.offsetTop > limit) break
        last = next
      }
      while (!last.nextElementSibling && first.previousElementSibling instanceof HTMLElement) {
        const prev = first.previousElementSibling
        if (last.offsetTop + last.offsetHeight - prev.offsetTop > limit) break
        first = prev
      }
      viewport.style.height = `${last.offsetTop + last.offsetHeight - first.offsetTop}px`
      if (openIndex === null) viewport.scrollTop = first.offsetTop
      else positionList()
    }
    fitRows()
    const observer = new ResizeObserver(fitRows)
    for (const item of viewport.children) observer.observe(item)
    window.addEventListener('resize', fitRows)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', fitRows)
      viewport.style.height = ''
    }
  }, [active, pinned, openIndex, progress])

  // Collapsing a tall row above the selection can move its heading behind the navbar.
  useLayoutEffect(() => {
    pendingButton.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    pendingButton.current = null
  }, [openIndex])

  return (
    <section
      ref={section}
      id={workLink.id}
      aria-labelledby="work-heading"
      className={pinned ? 'work-pinned' : 'section-gap'}
    >
      <div className="work-stage page-gutter">
        <Reveal distance={56} className="mx-auto flex max-w-6xl items-start gap-5">
          <span
            aria-hidden="true"
            className="sticky top-32 mt-12 hidden rotate-180 text-8xl leading-none font-extrabold tracking-[-0.06em] text-foreground/15 uppercase select-none [writing-mode:vertical-rl] xl:block min-[1400px]:-ml-[7.25rem]"
          >
            <ScrambledText heading={workLink.label} />
          </span>
          <div className="min-w-0 flex-1 overflow-hidden rounded-3xl border border-border bg-card/40">
            <h2 id="work-heading" className="sr-only">{workLink.label}</h2>
            <ol ref={list} className="relative px-4 sm:px-8 lg:px-10">
              {projects.map((project, index) => (
                <ProjectRow
                  key={project.index}
                  project={project}
                  expanded={openIndex === project.index}
                  onToggle={button => {
                    const opening = openIndex !== project.index
                    if (opening && pinned) select(index, 0.06, 'instant')
                    pendingButton.current = opening && !pinned ? button : null
                    setOpenIndex(opening ? project.index : null)
                  }}
                />
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
