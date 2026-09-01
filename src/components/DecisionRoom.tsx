import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from './ui/SectionHeading'
import { cn } from '../lib/cn'

const steps = [
  {
    img: '/assets/decision-room-1.png',
    alt: 'Decision Room: a short-response prompt framing the problem before analysis',
    title: 'Understand the Challenge',
    description:
      'Step into a realistic business scenario and understand the problem before jumping into the data. Explore the company context, identify the key business question, understand who is affected, and determine what you need to uncover to make an informed decision.',
  },
  {
    img: '/assets/decision-room-2.png',
    alt: 'Decision Room: a SQL dashboard comparing retention against a baseline',
    title: 'Analyze the Evidence',
    description:
      'Work with realistic datasets to investigate what is actually happening. Use SQL, tables, charts, and other analytical tools to explore the evidence, identify meaningful patterns, test your thinking, and separate useful insights from noise.',
  },
  {
    img: '/assets/decision-room-3.png',
    alt: 'Decision Room: recommended next steps with supporting evidence',
    title: 'Present Your Decision',
    description:
      'Bring your analysis together and turn your findings into a clear business recommendation. Explain the patterns you discovered, connect the evidence back to the original problem, justify your reasoning, and recommend what the organization should do next.',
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

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,457px)_1fr] lg:gap-16">
          {/* Text steps — scroll through these; each also carries its mockup on mobile. */}
          <div>
            {steps.map((s, i) => (
              <div
                key={s.title}
                ref={(el) => {
                  stepRefs.current[i] = el
                }}
                data-index={i}
                className="flex flex-col justify-center border-b border-border py-12 last:border-0 lg:min-h-[837px] lg:max-w-[457px] lg:border-0 lg:px-0 lg:pb-[296.1px] lg:pt-[296.09px]"
              >
                {/* Mobile: framed mockup stacked on top of the text. */}
                <div className="mb-6 lg:hidden">
                  <div className="rounded-2xl border border-[#EEEEEE] bg-gradient-to-b from-[#FCFCFC] to-[#FBFBFC] p-6 sm:p-8">
                    <img
                      src={s.img}
                      alt={s.alt}
                      width={1320}
                      height={810}
                      className="h-auto w-full rounded-xl"
                    />
                  </div>
                </div>

                <h3 className="text-[32px] font-semibold leading-tight tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-md text-[14px] font-normal leading-relaxed text-muted">
                  {s.description}
                </p>
              </div>
            ))}
          </div>

          {/* Sticky, gradient-framed mockup that crossfades as its step scrolls into view (desktop). */}
          <div className="hidden lg:block">
            <div className="sticky top-28 flex h-[80vh] items-center">
              <div className="w-full rounded-[24px] border border-[#EEEEEE] bg-gradient-to-b from-[#FCFCFC] to-[#FBFBFC] px-[56px] py-[80px]">
                <div className="relative aspect-[1320/810] w-full">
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
      </div>
    </section>
  )
}
