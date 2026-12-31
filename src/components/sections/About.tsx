import { useRef, type ReactNode } from 'react'
import { useInView } from 'framer-motion'
import { useScrollSteps } from '../useScrollSteps'
import { ChevronDown } from 'lucide-react'
import { aboutLabels, aboutLink, portfolio } from '../../data/portfolio'

const { about, identity } = portfolio
const labelStyle = 'font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground'
const now = [
  [aboutLabels.building, about.building],
  [aboutLabels.focus, about.focus],
  [aboutLabels.status, identity.status],
] as const

function AboutRow({ title, children }: { title: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null)
  const seen = useInView(row, { once: true, amount: 0.25 })
  return (
    <div ref={row} data-seen={seen} className="dossier-row border-t border-border/60 pt-4">
      <h3 className={`mb-3 flex items-center justify-between ${labelStyle}`}>
        {title}
        <span aria-hidden="true" className="text-accent">/</span>
      </h3>
      {children}
    </div>
  )
}

export default function About() {
  const { section, active } = useScrollSteps(4)
  const statement = useRef<HTMLParagraphElement>(null)
  const seen = useInView(statement, { once: true, amount: 0.6 })

  return (
    <section
      ref={section}
      data-step={active}
      id={aboutLink.id}
      aria-labelledby="about-heading"
      className="dossier"
    >
      <div className="dossier-stage page-gutter isolate overflow-clip pb-16 md:pt-4 md:pb-20">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 text-center text-[29vw] leading-none font-extrabold tracking-[-0.06em] text-transparent uppercase opacity-[0.05] select-none [-webkit-text-stroke:0.006em_var(--color-foreground)]"
        >
          {aboutLink.label}
        </span>
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <h2 id="about-heading" className={labelStyle}>
              <span className="sr-only">{aboutLink.label} </span>{aboutLabels.identity}
            </h2>
            <p ref={statement} data-seen={seen} className="dossier-statement mt-6 max-w-[11ch] text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.07] font-extrabold tracking-[-0.05em] text-balance">
              {about.statement.split(' ').map((word, index) => (
                <span key={index} style={{ transitionDelay: `${index * 75}ms` }}>{word}{' '}</span>
              ))}
            </p>
            <p className="mt-8 flex items-center gap-3 font-mono text-[10px] leading-relaxed tracking-[0.16em] text-muted-foreground uppercase lg:text-[11px]">
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-card/40 tracking-normal text-foreground">
                {identity.fullName.split(' ').map(word => word[0]).join('')}
              </span>
              <span>{identity.roleHeadline.split(' · ')[0]} · <span className="whitespace-nowrap">{identity.location}</span></span>
            </p>
            <details className="group mt-3 max-w-md">
              <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase hover:text-foreground">
                {aboutLabels.certifications}
                <ChevronDown aria-hidden="true" size={14} className="group-open:rotate-180 motion-safe:transition-transform" />
              </summary>
              <ul className="space-y-3 pt-2 text-sm leading-relaxed text-pretty text-foreground/85">
                {about.certifications.map(certificate => <li key={certificate}>{certificate}</li>)}
              </ul>
            </details>
          </div>

          <div className="space-y-6">
            <AboutRow title={aboutLabels.intro}>
              <p className="leading-relaxed text-pretty lg:text-lg">{about.intro}</p>
            </AboutRow>
            <AboutRow title={aboutLabels.now}>
              <dl className="space-y-2 text-sm">
                {now.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[auto_1fr] gap-5">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-mono text-xs leading-relaxed font-medium text-balance lg:text-sm">{value}</dd>
                  </div>
                ))}
              </dl>
            </AboutRow>
            <AboutRow title={aboutLabels.focus}>
              <ul className="flex flex-wrap gap-2">
                {about.tags.map(tag => (
                  <li key={tag} className="rounded-full border border-border/70 px-3 py-1 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                    {tag}
                  </li>
                ))}
              </ul>
            </AboutRow>
            <AboutRow title={aboutLabels.ethos}>
              <p className="font-serif text-lg leading-snug text-pretty text-foreground/90">{about.ethos}</p>
            </AboutRow>
          </div>
        </div>
      </div>
    </section>
  )
}
