import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { workLabels, type Project } from '../data/portfolio'

const photos = import.meta.glob<string>(
  '../assets/projects/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' },
)

const files = Object.keys(photos).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))

export default function ProjectGallery({ project }: { project: Project }) {
  const images = files.filter(path => path.startsWith(`../assets/projects/${project.imageFolder}/`))
  if (!images.length) return null
  return <Slideshow images={images} title={project.title} />
}

function Slideshow({ images, title }: { images: string[]; title: string }) {
  const gallery = useRef<HTMLElement>(null)
  const inView = useInView(gallery, { amount: 0.25 })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState<string[]>([])
  const available = images.filter(path => !failed.includes(path))
  const count = available.length
  const current = index < count ? index : 0
  const path = available[current]

  useEffect(() => {
    if (count < 2 || paused || !inView) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number
    function schedule() {
      window.clearTimeout(timer)
      if (!reducedMotion.matches && !document.hidden) {
        timer = window.setTimeout(() => setIndex((current + 1) % count), 5000)
      }
    }
    schedule()
    reducedMotion.addEventListener('change', schedule)
    document.addEventListener('visibilitychange', schedule)
    return () => {
      window.clearTimeout(timer)
      reducedMotion.removeEventListener('change', schedule)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [count, current, inView, paused])

  if (!path) return null
  const imageLabel = (i: number) => `${title} — ${workLabels.image} ${i + 1} / ${count}`

  return (
    <figure ref={gallery} aria-label={title} className="mt-6">
      <img
        key={path}
        src={photos[path]}
        alt={imageLabel(current)}
        onError={() => setFailed(previous => [...previous, path])}
        className="aspect-video w-full rounded-2xl border border-border/80 bg-background object-contain"
      />
      {count > 1 && (
        <figcaption className="mt-2 grid grid-cols-[2.75rem_1fr_2.75rem] items-center">
          <span aria-hidden="true" className="font-mono text-[11px] text-muted-foreground">
            {current + 1}/{count}
          </span>
          <div className="flex flex-wrap justify-center">
            {available.map((file, i) => (
              <button
                key={file}
                type="button"
                aria-current={current === i ? 'true' : undefined}
                aria-label={imageLabel(i)}
                onClick={() => setIndex(i)}
                className="group grid h-11 w-8 cursor-pointer place-items-center rounded-full"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 group-hover:bg-accent group-aria-[current]:w-5 group-aria-[current]:bg-accent motion-safe:transition-[width,background-color]" />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={paused ? workLabels.play : workLabels.pause}
            onClick={() => setPaused(value => !value)}
            className="grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground hover:text-accent motion-reduce:hidden"
          >
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
        </figcaption>
      )}
    </figure>
  )
}
