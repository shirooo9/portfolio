import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { contactLink, portfolio, workAction } from '../../data/portfolio'
import Reveal from '../Reveal'

const { identity, stats } = portfolio
const [role = '', specialty] = identity.roleHeadline.split(' · ')
const splitAt = role.lastIndexOf(' ')
const [wave, ...greeting] = identity.greeting.split(' ')

export default function Hero() {
  const reducedMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const tilt = useTransform(scrollY, [0, 240], [12, 0])
  const offset = useTransform(scrollY, [0, 240], [-32, 0])

  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="page-gutter section-gap overflow-clip pt-32 md:pt-[clamp(9rem,21svh,15rem)]"
    >
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase md:mb-9 md:text-sm">
          <span aria-hidden="true" className="hero-wave text-base tracking-normal">{wave}</span>
          {greeting.join(' ')}
        </p>
        <p className="w-full">
          <span className="hero-script block">{role.slice(0, splitAt)}</span>{' '}
          <span className="hero-outline block uppercase">{role.slice(splitAt + 1)}</span>
        </p>
      </Reveal>

      <div className="mx-auto mt-9 max-w-5xl md:-mt-5 md:perspective-[1100px]">
        <motion.div
          style={reducedMotion ? undefined : { rotateX: tilt, y: offset }}
          className="relative motion-reduce:transform-none! max-md:transform-none! md:rounded-[30px] md:border md:border-border/50 md:bg-card/60 md:p-5 lg:p-6"
        >
          <div className="md:overflow-hidden md:rounded-[22px] md:border md:border-border/50 md:bg-background/60">
            <div aria-hidden="true" className="flex gap-1.5 border-b border-border/60 pb-3 md:gap-2 md:px-6 md:py-3">
              <span className="size-2 rounded-full bg-accent/40 md:size-3" />
              <span className="size-2 rounded-full bg-accent/65 md:size-3" />
              <span className="size-2 rounded-full bg-accent md:size-3" />
            </div>

            <div className="grid items-center gap-8 pt-8 md:px-9 md:py-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-10 lg:px-12 lg:py-20">
              <div>
                <p className="font-mono text-[11px] leading-relaxed font-medium tracking-[0.14em] text-balance text-accent uppercase sm:text-xs sm:tracking-[0.18em]">
                  {specialty}
                </p>
                <h1 id="hero-name" className="mt-4 text-[clamp(2.5rem,12vw,5.5rem)] tracking-[-0.05em] [word-spacing:0.09em] md:text-[clamp(4rem,7vw,5.5rem)]">
                  {identity.fullName}
                </h1>
                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-pretty text-muted-foreground lg:text-lg">
                  {identity.tagline}
                </p>
                <ul className="mt-6 flex flex-wrap gap-1.5 max-[360px]:grid max-[360px]:grid-cols-2 max-[360px]:text-center sm:gap-2">
                  {identity.focusTags.map(tag => (
                    <li key={tag} className="rounded-full border border-border/70 px-2 py-1 font-mono text-[10px] text-muted-foreground uppercase sm:px-3 sm:text-[11px] sm:tracking-wider">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#work"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-sm font-bold text-background hover:opacity-90 motion-safe:transition-opacity"
                  >
                    {workAction}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                  <a
                    href={`#${contactLink.id}`}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-sm font-semibold hover:bg-muted motion-safe:transition-colors"
                  >
                    <Mail size={16} aria-hidden="true" />
                    {contactLink.label}
                  </a>
                </div>

                <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] tracking-wider uppercase sm:text-xs">
                  <span className="inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 font-medium text-success">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-current motion-safe:animate-pulse" />
                    {identity.status}
                  </span>
                  <span className="text-muted-foreground">{identity.location}</span>
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60">
                {stats.map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-3 bg-card p-5 lg:px-4 lg:py-8">
                    <dt className="font-mono text-xs leading-snug tracking-wider text-muted-foreground">{label}</dt>
                    <dd className="order-first text-3xl leading-none font-medium tracking-tight tabular-nums lg:text-4xl">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
