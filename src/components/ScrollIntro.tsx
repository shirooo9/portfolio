import { motion, useTransform, type MotionValue } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

interface ScrollIntroProps {
  label: string
  title: string
  subtitle: string
  progress: MotionValue<number>
  end: number
  opening: boolean
  onContinue: () => void
  children: ReactNode
}

export default function ScrollIntro({ label, title, subtitle, progress, end, opening, onContinue, children }: ScrollIntroProps) {
  // Use the same section coordinates as the active step, independent of CSS scroll padding.
  const phase = useTransform(() => progress.get() / end)
  const transform = useTransform(phase, [0.05, 0.85], ['translateY(0vh) scale(1)', 'translateY(-32vh) scale(0.27)'])
  const opacity = useTransform(phase, [0.48, 0.82], [1, 0])
  const rise = useTransform(phase, [0.64, 0.86, 1], ['translateY(21vh)', 'translateY(3vh)', 'translateY(0vh)'])
  const appear = useTransform(phase, [0.64, 0.94], [0, 1])

  return (
    <>
      <motion.div className="chapter-intro" style={{ transform, opacity }} inert={!opening}>
        {label && <p className="flex items-center gap-4 font-mono text-xs tracking-[0.28em] text-accent uppercase after:h-px after:w-12 after:bg-border md:text-sm">{label}</p>}
        <p className="chapter-title">{title}</p>
        <p className="max-w-2xl text-base leading-relaxed text-balance text-muted-foreground md:text-xl">{subtitle}</p>
        <button type="button" onClick={onContinue} aria-label={title} className="grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground hover:text-accent">
          <ChevronDown aria-hidden="true" />
        </button>
      </motion.div>
      <motion.div inert={opening} style={{ transform: rise, opacity: appear }} className="w-full">
        {children}
      </motion.div>
    </>
  )
}
