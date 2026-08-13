import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { ContactPage } from './pages/ContactPage'
import { useLocation } from './lib/router'

export default function App() {
  const path = useLocation()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      {path === '/contact' ? <ContactPage /> : <HomePage />}
      <Footer />
    </div>
  )
}
