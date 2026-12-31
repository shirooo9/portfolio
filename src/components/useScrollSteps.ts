import { useRef, useState, useSyncExternalStore } from 'react'
import { useMotionValueEvent, useScroll, useTransform } from 'framer-motion'

const query = window.matchMedia('(min-height: 40rem) and (min-width: 22rem) and (prefers-reduced-motion: no-preference)')

function subscribe(handler: () => void) {
  query.addEventListener('change', handler)
  return () => query.removeEventListener('change', handler)
}

export function useScrollSteps(count: number, intro = 0) {
  const section = useRef<HTMLElement>(null)
  const pinned = useSyncExternalStore(subscribe, () => query.matches)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const progress = useTransform(scrollYProgress, [intro, 1], [0, 1])
  const [active, setActive] = useState(0)
  const [opening, setOpening] = useState(intro > 0)

  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (!pinned) return
    setOpening(value < intro * 0.77)
    const step = Math.floor((value - intro) / (1 - intro) * count)
    setActive(Math.max(0, Math.min(count - 1, step)))
  })

  function select(index: number, offset = 0.5, behavior: ScrollBehavior = 'auto') {
    if (index < 0 || index >= count) return
    const track = section.current
    if (!pinned || !track) {
      setActive(index)
      return
    }
    const start = track.getBoundingClientRect().top + window.scrollY
    const range = track.offsetHeight - window.innerHeight
    const target = intro + (1 - intro) * (index + offset) / count
    window.scrollTo({ top: start + range * target, behavior })
  }

  return { section, pinned, active, select, progress, scrollYProgress, opening: pinned && opening }
}
