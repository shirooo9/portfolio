import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { contactLink, navigation, portfolio } from '../../data/portfolio'
import logo from '../../assets/imam-logo.png'

const { fullName } = portfolio.identity

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = navigation.flatMap(({ id }) => {
      const section = document.getElementById(id)
      return section ? [section] : []
    })
    if (!sections.length) return

    function update() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
      const current = atBottom
        ? sections.at(-1)
        : sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.35).at(-1)
      setActive(current?.id ?? '')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return active
}

type NavbarProps = {
  light: boolean
  onToggleTheme: () => void
}

export default function Navbar({ light, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const { scrollYProgress } = useScroll()
  const menuButton = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 48rem)')
    const close = () => setOpen(false)
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !bar.current?.contains(event.target)) close()
    }
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  return (
    <header className="page-gutter fixed inset-x-0 top-0 z-50 pt-4 max-md:bg-linear-to-b max-md:from-background max-md:from-50% max-md:to-transparent sm:pt-6">
      <motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left bg-accent motion-reduce:hidden" style={{ scaleX: scrollYProgress }} />
      <nav
        ref={bar}
        aria-label="Primary"
        onKeyDown={event => {
          if (open && event.key === 'Escape') {
            setOpen(false)
            menuButton.current?.focus()
          }
        }}
        className="relative mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-border/70 bg-background/85 px-3 backdrop-blur-xl sm:h-16 sm:rounded-3xl sm:px-5"
      >
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
          <img src={logo} alt="" aria-hidden="true" className="size-9 rounded-xl object-cover" />
          <span>
            <span className="text-[13px] font-extrabold sm:text-sm">{fullName}</span>
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-3 md:order-last">
          <button
            type="button"
            aria-label={light ? 'Use dark theme' : 'Use light theme'}
            onClick={onToggleTheme}
            className="grid size-10 cursor-pointer place-items-center rounded-full text-muted-foreground hover:text-foreground"
          >
            {light ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a
            href={`#${contactLink.id}`}
            aria-current={active === 'contact' ? 'location' : undefined}
            className="hidden items-center gap-2 rounded-full bg-foreground px-5 py-2 text-xs font-bold text-background hover:opacity-90 aria-[current]:ring-2 aria-[current]:ring-accent md:flex"
          >
            {contactLink.label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            ref={menuButton}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="section-links"
            onClick={() => setOpen(!open)}
            className="grid size-10 cursor-pointer place-items-center rounded-xl md:hidden"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <div
          id="section-links"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-7rem)] flex-col overflow-auto rounded-2xl border border-border/70 bg-background p-3 md:static md:mt-0 md:flex md:flex-row md:gap-1 md:border-0 md:bg-transparent md:p-0`}
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
              className="group rounded-lg px-3 py-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase motion-safe:transition-colors hover:text-foreground focus-visible:outline-offset-[-2px] aria-[current]:text-foreground md:text-[11px] md:last:hidden md:max-lg:px-1.5 md:max-lg:tracking-widest"
            >
              <span className="border-b-2 border-transparent pb-1.5 motion-safe:transition-colors motion-safe:duration-300 group-aria-[current]:border-accent">{label}</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
