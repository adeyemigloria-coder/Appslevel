import { useEffect } from 'react'
import { Hero } from '../components/Hero'
import { ProgramFoundation } from '../components/ProgramFoundation'
import { CoreProgram } from '../components/CoreProgram'
import { DecisionFramework } from '../components/DecisionFramework'
import { DecisionRoom } from '../components/DecisionRoom'
import { IndustryTrack } from '../components/IndustryTrack'
import { HowItWorks } from '../components/HowItWorks'
import { FAQ } from '../components/FAQ'
import { scrollToHash } from '../lib/router'

export function LearningPage() {
  // When arriving via a "/learning#section" link, scroll to the target once mounted.
  useEffect(() => {
    if (window.location.hash) scrollToHash(window.location.hash)
  }, [])

  return (
    <main>
      <Hero />
      <ProgramFoundation />
      <CoreProgram />
      <DecisionFramework />
      <DecisionRoom />
      <IndustryTrack />
      <HowItWorks />
      <FAQ />
    </main>
  )
}
