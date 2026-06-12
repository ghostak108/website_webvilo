import { useEffect, useState } from 'react'
import Header      from './components/Header'
import Hero        from './components/Hero'
import Features    from './components/Features'
import Portfolio   from './components/Portfolio'
import Pricing     from './components/Pricing'
import Process     from './components/Process'
import Calculator  from './components/Calculator'
import Regional    from './components/Regional'
import Standards   from './components/Standards'
import Team        from './components/Team'
import FAQ         from './components/FAQ'
import Contact     from './components/Contact'
import Footer      from './components/Footer'
import Impressum   from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'

type Route = 'home' | 'impressum' | 'datenschutz'

/* Leichtgewichtiges Hash-Routing für die rechtlichen Unterseiten —
   Sektions-Anker (#contact, #pricing, …) bleiben davon unberührt. */
function getRoute(): Route {
  const hash = window.location.hash
  if (hash.startsWith('#/impressum'))   return 'impressum'
  if (hash.startsWith('#/datenschutz')) return 'datenschutz'
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute)

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (route === 'impressum') return <Impressum />
  if (route === 'datenschutz') return <Datenschutz />

  return (
    <div className="min-h-screen bg-white">
      <a href="#main-content" className="skip-link">
        Zum Hauptinhalt
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Features />
        <Portfolio />
        <Pricing />
        <Process />
        <Calculator />
        <Regional />
        <Standards />
        <Team />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
