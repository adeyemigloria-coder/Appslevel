import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { ProgramFoundation } from './components/ProgramFoundation'
import { CoreProgram } from './components/CoreProgram'
import { IndustryTrack } from './components/IndustryTrack'
import { HowItWorks } from './components/HowItWorks'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <ProgramFoundation />
        <CoreProgram />
        <IndustryTrack />
        <HowItWorks />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
