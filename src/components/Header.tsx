import { useEffect, useRef, useState } from 'react'
import Brand from './Brand'
import { scrollToSection } from '../utils/navigation'

const navLinks = [
  { label: 'Leistungen', href: '#services' },
  { label: 'Preise',     href: '#pricing' },
  { label: 'Beispiele',  href: '#portfolio' },
  { label: 'Über uns',  href: '#regional' },
  { label: 'FAQ',        href: '#faq' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    // Initialzustand direkt setzen — sonst zeigt der Header nach einem Reload
    // mitten auf der Seite den transparenten Zustand (weißes Logo auf Weiß)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      mobileMenuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    }, 0)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  useEffect(() => {
    const desktopMedia = window.matchMedia('(min-width: 768px)')
    const closeDesktopMenu = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    desktopMedia.addEventListener('change', closeDesktopMenu)
    return () => desktopMedia.removeEventListener('change', closeDesktopMenu)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    window.requestAnimationFrame(() => scrollToSection(href))
  }

  // Die Wortmarke wechselt passend zum Hintergrund; die Bildmarke bleibt
  // unverändert in einer kontrastreichen Fläche und kann nicht ausblenden.
  const onDark = !isScrolled && !menuOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || menuOpen
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Hauptnavigation">
        <div className="flex items-center justify-between h-16 md:h-20">

          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
            className="flex items-center focus-visible:rounded"
            aria-label="WebVilo – zurück zur Startseite"
          >
            <Brand textClassName={onDark ? 'text-white' : 'text-gray-900'} />
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:rounded-lg ${
                    onDark
                      ? 'text-white/80 hover:text-white hover:bg-white/10'
                      : 'text-gray-600 hover:text-primary-800 hover:bg-primary-50'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                className="ml-3 px-5 py-2.5 rounded-lg bg-primary-700 text-white text-sm font-semibold hover:bg-primary-800 transition-colors focus-visible:rounded-lg shadow-sm"
              >
                Erstgespräch buchen
              </a>
            </li>
          </ul>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            className={`md:hidden p-2 rounded-lg transition-colors focus-visible:rounded-lg ${
              onDark ? 'text-white hover:bg-white/10' : 'text-gray-700 hover:bg-gray-100'
            }`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            ref={mobileMenuRef}
            id="mobile-menu"
            className="max-h-[calc(100vh-4rem)] overflow-y-auto md:hidden bg-white border-t border-gray-100 rounded-b-2xl shadow-lg pb-4"
          >
            <ul className="flex flex-col gap-1 pt-2" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-primary-800 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 px-4">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                  className="block w-full text-center px-5 py-3 rounded-lg bg-primary-700 text-white text-sm font-semibold hover:bg-primary-800 transition-colors"
                >
                  Erstgespräch buchen
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
