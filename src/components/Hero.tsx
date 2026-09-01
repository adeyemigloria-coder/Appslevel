import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Button } from './Button'
import { easeOut } from '../lib/motion'

// Two drop shadows from the Framer design:
//  1) Y 11, blur 24, #000000 @ 5%   2) Y 43, blur 43, #000000 @ 4%
const heroShadow = '0px 11px 24px rgba(0,0,0,0.05), 0px 43px 43px rgba(0,0,0,0.04)'

// Framer spring physics for the scroll transform (stiffness 400, damping 100, mass 1).
const springPhysics = { stiffness: 400, damping: 100, mass: 1 }

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll transform: progress runs 0 at the top of the page (section start aligned
  // to viewport top) toward 1 as the hero scrolls up out of view. The image scales
  // up from 0.8 -> 1 over the first 40% of that range, then holds.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.4], [0.8, 1]), springPhysics)

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden pt-36 pb-24 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32"
    >
      <div className="container-page">
        <motion.div
          className="mx-auto max-w-[62rem] text-center"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.h1
            variants={item}
            className="text-[38px] font-medium leading-[1.1] tracking-[-0.055em] text-foreground sm:text-[56px] lg:text-[64px]"
          >
            Decision-Driven Analytics
            <br className="hidden sm:block" /> for Real-World Problems
          </motion.h1>

          <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-md text-muted sm:text-lg">
            Learn how analysts think, measure, and make decisions using realistic data, real
            scenarios, and guided simulations.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex justify-center">
            <Button href="#programs" size="lg" fullWidthMobile>
              Explore our Programs
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll transform on the hero ImageWrapper: scale up 0.8 -> 1 as the section
            scrolls, smoothed with the Framer spring physics. */}
        <motion.div
          className="relative mx-auto mt-14 max-w-5xl sm:mt-16"
          style={{ scale }}
        >
          {/* White frame: 16px padding, 16px radius, shadow on the frame */}
          <div
            className="rounded-xl bg-white p-4"
            style={{ boxShadow: heroShadow }}
          >
            <video
              src="/assets/introduction.mp4"
              poster="/assets/hero-video-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="AppsLevel introduction: an overview of the Core Program learning journey"
              className="w-full rounded-xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
