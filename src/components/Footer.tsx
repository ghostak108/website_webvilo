import logoImg from '../assets/images/logo.png'

const footerLinks = {
  Leistungen: [
    { label: 'Webdesign',            href: '#services' },
    { label: 'SEO & Google',         href: '#services' },
    { label: 'Online-Shops',         href: '#pricing' },
    { label: 'Preise',               href: '#pricing' },
  ],
  Unternehmen: [
    { label: 'Über uns',             href: '#regional' },
    { label: 'Team',                 href: '#team' },
    { label: 'Designbeispiele',      href: '#portfolio' },
    { label: 'FAQ',                  href: '#faq' },
  ],
  Rechtliches: [
    { label: 'Impressum',            href: '#/impressum' },
    { label: 'Datenschutz',          href: '#/datenschutz' },
  ],
}

const handleScroll = (href: string) => (e: React.MouseEvent) => {
  // Nur Anker auf der Startseite abfangen — Routen wie #/impressum normal navigieren lassen
  if (!href.startsWith('#') || href.startsWith('#/')) return
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer
      className="text-gray-400"
      style={{ background: 'linear-gradient(180deg, #071510 0%, #040d09 100%)' }}
      aria-label="Seitenfooter"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top area */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              onClick={handleScroll('#home')}
              className="inline-flex items-center mb-5 focus-visible:rounded"
              aria-label="WebVilo – zurück zur Startseite"
            >
              <img
                src={logoImg}
                alt="WebVilo Logo"
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-14 w-14 brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              />
              <span className="ml-1 text-xl font-bold tracking-tight text-white">WebVilo</span>
            </a>
            <p className="text-sm leading-relaxed mb-5 text-gray-500">
              Professionelle Websites für Unternehmen in Freiburg und dem Schwarzwald.
              Modern, schnell, persönlich betreut.
            </p>

            {/* Location + Mail */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              <svg className="w-4 h-4 text-primary-700 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Freiburg im Breisgau, Deutschland
            </div>
            <a
              href="mailto:nico.tritschler@icloud.com"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 text-primary-700 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              nico.tritschler@icloud.com
            </a>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <nav key={section} aria-label={section}>
              <h3 className="text-white font-semibold text-sm mb-5">{section}</h3>
              <ul className="space-y-3" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={handleScroll(link.href)}
                      className="text-sm hover:text-white transition-colors focus-visible:rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} WebVilo. Alle Rechte vorbehalten.</p>
          <p>
            Gebaut mit Leidenschaft <span aria-label="Herz" role="img">♥</span> im Schwarzwald
          </p>
        </div>
      </div>
    </footer>
  )
}
