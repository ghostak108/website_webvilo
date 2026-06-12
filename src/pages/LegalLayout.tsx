import { type ReactNode, useEffect } from 'react'
import Brand from '../components/Brand'

interface LegalLayoutProps {
  title: string
  description: string
  children: ReactNode
}

/* Hinterlegt fehlende Pflichtangaben sichtbar in Gelb, damit die Seite
   nicht versehentlich mit Platzhaltern veröffentlicht wird. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="inline-block bg-amber-100 text-amber-900 border border-amber-300 rounded px-1.5 py-0.5 font-medium not-italic">
      [TODO: {children}]
    </mark>
  )
}

export default function LegalLayout({ title, description, children }: LegalLayoutProps) {
  useEffect(() => {
    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = descriptionMeta?.content
    const pageTitle = `${title} – WebVilo`
    const socialMeta = [
      document.querySelector<HTMLMetaElement>('meta[property="og:title"]'),
      document.querySelector<HTMLMetaElement>('meta[property="og:description"]'),
      document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]'),
      document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]'),
    ]
    const previousSocialContent = socialMeta.map((meta) => meta?.content)

    document.title = pageTitle
    window.scrollTo(0, 0)
    if (descriptionMeta) descriptionMeta.content = description
    socialMeta.forEach((meta, index) => {
      if (!meta) return
      meta.content = index % 2 === 0 ? pageTitle : description
    })

    return () => {
      document.title = 'WebVilo – Webdesign aus Freiburg & dem Schwarzwald'
      if (descriptionMeta && previousDescription) descriptionMeta.content = previousDescription
      socialMeta.forEach((meta, index) => {
        const previousContent = previousSocialContent[index]
        if (meta && previousContent) meta.content = previousContent
      })
    }
  }, [description, title])

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <a href="#main-content" className="skip-link">
        Zum Hauptinhalt
      </a>
      <header className="border-b border-gray-100 bg-white">
        <nav className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between" aria-label="Hauptnavigation">
          <a href="#/" className="flex items-center focus-visible:rounded" aria-label="WebVilo – zurück zur Startseite">
            <Brand />
          </a>
          <a
            href="#/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-primary-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Zurück zur Startseite
          </a>
        </nav>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10">{title}</h1>
        <div className="space-y-8 text-gray-700 leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-900 [&_h2]:mb-3 [&_h3]:font-semibold [&_h3]:text-gray-900 [&_h3]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
          {children}
        </div>
      </main>

      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} WebVilo. Alle Rechte vorbehalten.</p>
          <div className="flex gap-5">
            <a href="#/impressum" className="hover:text-gray-700 transition-colors">Impressum</a>
            <a href="#/datenschutz" className="hover:text-gray-700 transition-colors">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
