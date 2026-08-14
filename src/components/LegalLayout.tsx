import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, stagger } from '../lib/motion'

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
      <section className="pb-8 pt-32 sm:pt-40 lg:pt-44">
        <div className="container-page">
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            animate="show"
            className="mx-auto max-w-3xl"
          >
            <motion.h1
              variants={fadeUp}
              className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[48px]"
            >
              {title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-sm font-medium text-muted-2">
              Last updated: {updated}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-6 text-md leading-relaxed text-muted">
              {intro}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="container-page">
          <div className="mx-auto max-w-3xl space-y-10">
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
      </section>
    </main>
  )
}
