import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from './ui/SectionHeading'
import { cn } from '../lib/cn'

const steps = [
  {
    img: '/assets/decision-room-1.png',
    alt: 'Decision Room: a short-response prompt framing the problem before analysis',
    title: 'Frame the problem before reaching for a tool',
    description:
      "Define what's happening and the outcome that needs to improve, then turn it into questions data can actually answer.",
  },
  {
    img: '/assets/decision-room-2.png',
    alt: 'Decision Room: a SQL dashboard comparing retention against a baseline',
    title: 'Query the data to uncover what is happening',
    description:
      'Use the relevant metrics and attributes to surface the patterns behind the numbers.',
  },
  {
    img: '/assets/decision-room-3.png',
    alt: 'Decision Room: recommended next steps with supporting evidence',
    title: 'Recommend clear next steps and evidence',
    description:
      'Bring the evidence together, explain your reasoning, and turn your findings into a recommendation the business can act on.',
  },
]

export function DecisionRoom() {
  // Which step's image is shown in the sticky column (desktop).
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    // A step becomes active as it crosses the vertical centre of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index))
          }
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )
    stepRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="See the Framework in Action"
          title="Step inside the Decision Room"
          description="Learn what to investigate, how to analyze it, and how to turn what you discover into a better decision."
        />

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Text steps — scroll through these; each also carries its image on mobile. */}
          <div>
            {steps.map((s, i) => (
              <div
                key={s.title}
                ref={(el) => {
                  stepRefs.current[i] = el
                }}
                data-index={i}
                className="flex flex-col justify-center border-b border-border py-12 last:border-0 lg:min-h-[80vh] lg:border-0 lg:py-0"
              >
                {/* Mobile: image stacked on top of the text. */}
                <div className="mb-6 lg:hidden">
                  <img
                    src={s.img}
                    alt={s.alt}
                    width={1320}
                    height={810}
                    className="h-auto w-full max-w-[480px] rounded-2xl"
                  />
                </div>

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[24px] font-semibold leading-tight tracking-tight text-foreground sm:text-[28px]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-md text-md leading-relaxed text-muted">{s.description}</p>
              </div>
            ))}
          </div>

          {/* Sticky image that crossfades as the matching step scrolls into view (desktop). */}
          <div className="hidden lg:block">
            <div className="sticky top-28 flex h-[80vh] items-center">
              <div className="relative mx-auto aspect-[1320/810] w-full max-w-[520px]">
                {steps.map((s, i) => (
                  <img
                    key={s.img}
                    src={s.img}
                    alt={s.alt}
                    width={1320}
                    height={810}
                    className={cn(
                      'absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ease-out',
                      active === i ? 'opacity-100' : 'opacity-0',
                    )}
                    aria-hidden={active !== i}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
