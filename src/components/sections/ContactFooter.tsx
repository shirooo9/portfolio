import { useEffect, useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { contactLabels, contactLink, navigation, portfolio } from '../../data/portfolio'
import Reveal from '../Reveal'

const { identity, contact } = portfolio
const accentStart = contact.heading.lastIndexOf(' ') + 1
const profiles = [
  { label: contactLabels.github, href: identity.github },
  { label: contactLabels.linkedin, href: identity.linkedin },
]
const emailLink = `mailto:${identity.email}`
const linkClass = 'inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-mono text-xs font-medium tracking-widest text-foreground/80 uppercase underline decoration-accent/70 underline-offset-8 hover:text-foreground hover:decoration-accent motion-safe:transition-colors sm:text-sm'
const footerTitle = 'mb-4 font-mono text-xs font-medium tracking-[0.18em] uppercase'
const footerLink = 'flex min-h-10 items-center text-sm font-medium hover:text-foreground motion-safe:transition-colors md:text-base'

function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copying' | 'copied' | 'manual'>('idle')
  const copied = status === 'copied'

  useEffect(() => {
    if (!copied) return
    const reset = window.setTimeout(() => setStatus('idle'), 2500)
    return () => window.clearTimeout(reset)
  }, [copied])

  async function copyEmail() {
    if (status === 'copying') return
    setStatus('copying')
    try {
      await navigator.clipboard.writeText(identity.email)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        aria-disabled={status === 'copying'}
        className={linkClass}
      >
        {copied ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}
        {copied ? contactLabels.copied : contactLabels.copy}
      </button>
      <p role="status" className={status === 'manual' ? 'w-full text-sm text-foreground' : 'sr-only'}>
        {copied && contactLabels.copied}
        {status === 'manual' && (
          <>{contactLabels.manual} <span className="block cursor-text font-mono select-all">{identity.email}</span></>
        )}
      </p>
    </>
  )
}

const canTilt = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
const spring = { duration: 0.45, bounce: 0.05 }

function ContactCard() {
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  const tilt = useTransform(() => `perspective(1200px) rotateX(${-y.get() * 8}deg) rotateY(${x.get() * 10}deg)`)
  const light = useTransform(() => `translate(${x.get() * 100}%, ${y.get() * 100 / 1.9}%)`)

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <div
      className="contact-area"
      onPointerMove={event => {
        if (event.pointerType === 'touch' || !canTilt.matches) return
        const rect = event.currentTarget.getBoundingClientRect()
        x.set((event.clientX - rect.left) / rect.width - 0.5)
        y.set((event.clientY - rect.top) / rect.height - 0.5)
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <motion.div
        style={{ transform: tilt }}
        className="relative isolate flex min-h-[min(59svh,34rem)] flex-col items-center justify-center overflow-hidden rounded-3xl border border-border/65 bg-card/20 px-5 py-16 text-center motion-reduce:transform-none! md:rounded-[2.5rem] md:py-20"
      >
        <motion.div aria-hidden="true" className="contact-light" style={{ transform: light }} />
        <h2 id="contact-heading" className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.08] tracking-[-0.065em]">
          {contact.heading.slice(0, accentStart)}
          <span className="text-accent">{contact.heading.slice(accentStart)}</span>
        </h2>
        <p className="mt-6 text-base leading-relaxed text-balance text-foreground/65 md:text-xl">{contact.subtext}</p>
        <a href={emailLink} className="group mt-10 inline-flex h-14 w-full max-w-80 items-center justify-center gap-3 rounded-full bg-foreground px-6 font-bold text-background motion-safe:transition-transform md:mt-14 md:h-16 motion-safe:active:scale-95">
          {contactLabels.send}
          <ArrowUpRight aria-hidden="true" size={20} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
        </a>
        <div className="mt-10 flex flex-wrap justify-center gap-x-4 md:mt-14 md:gap-x-9">
          {profiles.map(({ label, href }) => <a key={href} href={href} className={linkClass}>{label}</a>)}
          <CopyEmail />
        </div>
      </motion.div>
    </div>
  )
}

export default function ContactFooter() {
  return (
    <>
      <section id={contactLink.id} aria-labelledby="contact-heading" className="page-gutter grid min-h-[85svh] items-center overflow-clip py-20">
        <Reveal className="mx-auto w-full max-w-[68rem]" distance={40}>
          <ContactCard />
        </Reveal>
      </section>

      <footer className="page-gutter pb-8 md:pb-14">
        <Reveal className="mx-auto max-w-[87.5rem] rounded-3xl border border-border/65 px-6 py-8 text-muted-foreground sm:p-10 lg:rounded-[2.5rem] lg:p-16">
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-[1.65fr_1fr_1fr_auto] lg:gap-12">
            <div className="col-span-2 lg:col-span-1">
              <a href="#top" className="inline-flex items-center gap-3 font-extrabold text-foreground">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl border border-border/70 bg-card/60 pr-0.5 font-serif text-xl italic tracking-[-0.12em]">
                  {identity.fullName.split(' ').map(word => word[0]).join('')}
                </span>
                {identity.fullName}
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-pretty md:text-base">{identity.tagline}</p>
            </div>
            <nav aria-label="Footer">
              <h3 className={footerTitle}>{contactLabels.sections}</h3>
              {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} className={footerLink}>{label}</a>)}
            </nav>
            <div>
              <h3 className={footerTitle}>{contactLabels.elsewhere}</h3>
              {profiles.map(({ label, href }) => <a key={href} href={href} className={footerLink}>{label}</a>)}
              <a href={emailLink} className={footerLink}>{contactLabels.email}</a>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <h3 className={footerTitle}>{contactLabels.together}</h3>
              <a href={`#${contactLink.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-muted px-6 text-sm font-bold text-foreground hover:bg-accent/20 motion-safe:transition-colors">
                {contactLabels.getInTouch}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5 font-mono text-xs md:mt-16 md:pt-8">
            <p className="leading-relaxed">{identity.roleHeadline.split(' · ')[0]} · <span className="whitespace-nowrap">© {new Date().getFullYear()} {identity.fullName}</span></p>
            <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-foreground motion-safe:transition-colors">
              {contactLabels.top}<ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </footer>
    </>
  )
}
