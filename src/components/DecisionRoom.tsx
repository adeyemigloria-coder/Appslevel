import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from './ui/SectionHeading'
import { Button } from './Button'
import { learningRoutes } from '../lib/links'
import { cn } from '../lib/cn'

const steps = [
  {
    img: '/assets/decision-room-1.png',
    w: 1311,
    h: 894,
    alt: 'Decision Room short-response assessment framing the problem before analysis',
    title: 'Understand the Challenge',
    description:
      'Understand the business context, identify the real challenge, and frame the questions that will guide your analysis.',
  },
  {
    img: '/assets/decision-room-2.png',
    w: 1311,
    h: 993,
    alt: 'Decision Room SQL dashboard visualizing users by platform',
    title: 'Analyze the Evidence',
    description:
      'Use SQL, tables, and visualizations to investigate the data, uncover patterns, and determine what the evidence is telling you.',
  },
  {
    img: '/assets/decision-room-3.png',
    w: 1308,
    h: 993,
    alt: 'Decision Room analysis screen with business data for presenting a recommendation',
    title: 'Present Your Decision',
    description:
      'Connect your findings to the business problem, explain your reasoning, and recommend a clear next step with measurable impact.',
    cta: 'Get Started Now',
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
          descriptionMaxWidth="max-w-2xl"
          description="Work through a realistic business situation from understanding the problem to analyzing the evidence and recommending what should happen next."
        />

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-[400px_1fr] lg:gap-8">
          {/* Text steps — scroll through these; each also carries its mockup on mobile. */}
          <div>
            {steps.map((s, i) => (
              <div
                key={s.title}
                ref={(el) => {
                  stepRefs.current[i] = el
                }}
                data-index={i}
                className="flex flex-col justify-center py-12 lg:min-h-[837px] lg:max-w-[400px] lg:px-0 lg:pb-[296.1px] lg:pt-[296.09px]"
              >
                {/* Mobile/tablet: framed mockup stacked on top of the text; scales responsively. */}
                <div className="mb-6 lg:hidden">
                  <div className="mx-auto w-full max-w-[500px] rounded-2xl border border-[#EEEEEE] bg-gradient-to-b from-[#FCFCFC] to-[#FBFBFC] p-6 sm:max-w-none sm:p-8">
                    <img
                      src={s.img}
                      alt={s.alt}
                      width={s.w}
                      height={s.h}
                      className="h-auto w-full rounded-xl"
                    />
                  </div>
                </div>

                <span className="block text-[32px] font-semibold leading-tight text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-[32px] font-semibold leading-tight tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-[16px] font-normal leading-relaxed text-muted lg:max-w-md">
                  {s.description}
                </p>
                {s.cta && (
                  <div className="mt-8">
                    <Button href={learningRoutes.signUp} size="lg" newTab>
                      {s.cta}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Sticky, gradient-framed mockup that crossfades as its step scrolls into view (desktop). */}
          <div className="hidden lg:block">
            <div className="sticky top-28 flex h-[80vh] items-center justify-end">
              <div className="h-[564px] w-[656px] rounded-[10px] bg-gradient-to-b from-[#FCFCFC] to-[#FBFBFC] px-[56px] py-[80px]">
                <div className="relative h-full w-full">
                  {steps.map((s, i) => (
                    <img
                      key={s.img}
                      src={s.img}
                      alt={s.alt}
                      width={s.w}
                      height={s.h}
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
