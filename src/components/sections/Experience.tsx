import ScrollIntro from '../ScrollIntro'
import { useScrollSteps } from '../useScrollSteps'
import { experienceLink, portfolio } from '../../data/portfolio'

const { heading, subtitle, roles } = portfolio.experience

const intro = 0.36

export default function Experience() {
  const { section, active, pinned, select, opening, scrollYProgress } = useScrollSteps(roles.length, intro)

  const trajectory = (
    <>
      <h2 id="experience-heading" className="font-mono text-[11px] font-medium tracking-[0.28em] text-muted-foreground uppercase">
        {experienceLink.label}
        <span className="mt-4 block font-sans text-3xl font-extrabold tracking-[-0.05em] normal-case lg:text-4xl">{heading}</span>
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-balance text-muted-foreground md:text-base">
        {subtitle}
      </p>

      <div className="mx-auto mt-9 grid w-full max-w-6xl gap-16">
        {roles.map((role, index) => (
          <article
            key={role.company}
            data-position={index === active ? 'active' : index < active ? 'before' : 'after'}
            className="experience-role relative flex flex-col items-center"
          >
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-1/2 scale-x-110 text-[min(36vw,27rem)] leading-none font-extrabold tracking-[-0.07em] text-foreground/[0.07] select-none md:scale-x-115">
              {role.start.slice(-4)}
            </span>
            <p className="font-mono text-xs tracking-[0.15em] text-accent uppercase">
              {role.start} → {role.end}
            </p>
            <h3 className="mt-5 text-[clamp(1.875rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.055em]">
              {role.title}
            </h3>
            <p className="mt-5 font-mono text-xs leading-relaxed tracking-[0.14em] text-balance text-accent uppercase md:text-sm">
              {role.company}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
              {role.description}
            </p>
          </article>
        ))}
      </div>

      <div className="experience-controls mt-10 justify-center">
        {roles.map((role, index) => (
          <button
            key={role.company}
            type="button"
            aria-label={role.company}
            aria-current={active === index ? 'step' : undefined}
            onClick={() => select(index)}
            className="group grid size-11 cursor-pointer place-items-center rounded-full"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/45 motion-safe:transition-[width,background-color] duration-300 group-hover:bg-accent group-aria-[current]:w-7 group-aria-[current]:bg-accent" />
          </button>
        ))}
      </div>
    </>
  )

  return (
    <section ref={section} id={experienceLink.id} aria-labelledby="experience-heading" className={pinned ? 'experience' : ''}>
      <div className="experience-stage page-gutter section-gap isolate overflow-clip text-center">
        {pinned ? (
          <ScrollIntro
            label={experienceLink.label}
            title={heading}
            subtitle={subtitle}
            progress={scrollYProgress}
            end={intro}
            opening={opening}
            onContinue={() => select(0)}
          >
            {trajectory}
          </ScrollIntro>
        ) : trajectory}
      </div>
    </section>
  )
}
