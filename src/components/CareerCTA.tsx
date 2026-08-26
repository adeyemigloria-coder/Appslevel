import { motion } from 'framer-motion'
import { Button } from './Button'
import { fadeUp, stagger, viewportReveal } from '../lib/motion'

export function CareerCTA() {
  return (
    <section className="py-6 sm:py-10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-xl bg-accent px-6 py-20 text-center sm:px-12 sm:py-28">
          {/* Ticker: the CTA image scrolls horizontally in a seamless loop. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 flex h-full w-max cta-ticker">
            {[0, 1, 2].map((i) => (
              <img
                key={i}
                src="/assets/footer-cta.jpg"
                alt=""
                draggable={false}
                className="h-full w-auto max-w-none select-none"
              />
            ))}
          </div>

          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="relative mx-auto max-w-2xl"
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-[50px] sm:leading-[1.05]"
            >
              Ready to Advance
              <br /> Your Career?
            </motion.h2>

            <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-xl text-md text-white/75 sm:text-lg">
              Build the analytics skills that companies value most through real projects, real
              data, and a clear, practical learning system.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex justify-center">
              <Button href="#programs" size="lg" variant="white">
                Explore our Programs
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
