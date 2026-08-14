import { useEffect } from 'react'
import { motion } from 'framer-motion'

export interface LegalBlock {
  type: 'p' | 'subheading' | 'list'
  text?: string
  items?: string[]
}

export interface LegalSection {
  heading: string
  blocks: LegalBlock[]
}

interface LegalLayoutProps {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}

export function LegalLayout({ title, updated, intro, sections }: LegalLayoutProps) {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <main>
      {/* Container starts just below the nav and ends above the CTA footer (pb gap). */}
      <div className="container-page pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1172px] rounded-[24px] bg-[#FAFBFA] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          <div className="mx-auto max-w-3xl">
            {/* Centered title + last updated */}
            <div className="text-center">
              <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[48px]">
                {title}
              </h1>
              <p className="mt-4 text-sm font-medium text-muted-2">Last updated: {updated}</p>
            </div>

            <p className="mt-8 text-md leading-relaxed text-muted">{intro}</p>

            <div className="mt-10 space-y-10">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.blocks.map((block, i) => {
                      if (block.type === 'subheading') {
                        return (
                          <h3 key={i} className="pt-1 text-md font-semibold text-foreground">
                            {block.text}
                          </h3>
                        )
                      }
                      if (block.type === 'list') {
                        return (
                          <ul key={i} className="space-y-2.5">
                            {block.items?.map((item) => (
                              <li
                                key={item}
                                className="flex gap-3 text-md leading-relaxed text-muted"
                              >
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )
                      }
                      return (
                        <p key={i} className="text-md leading-relaxed text-muted">
                          {block.text}
                        </p>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
