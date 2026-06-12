import useReveal from '../hooks/useReveal'
import { scrollToSection } from '../utils/navigation'

/**
 * Echte Projekt-Screenshots einbinden:
 * 1. Screenshot (ideal 1200×900, WebP/PNG) in src/assets/images/portfolio/ ablegen
 * 2. Oben importieren:  import gastroShot from '../assets/images/portfolio/gastro.webp'
 * 3. Im jeweiligen Item `image: gastroShot` und `imageAlt: '…'` setzen —
 *    die generische Mockup-Grafik wird dann automatisch ersetzt.
 * 4. Sobald echte Kundenprojekte gezeigt werden, Badge/Texte unten anpassen
 *    („Designbeispiele“ → echte Projektnamen, nur mit Einverständnis des Kunden).
 */
interface ShowcaseItem {
  category: string
  title: string
  description: string
  tags: string[]
  theme: {
    hero: string
    accent: string
    chip: string
  }
  image?: string
  imageAlt?: string
}

const items: ShowcaseItem[] = [
  {
    category: 'Gastronomie',
    title: 'Restaurant & Gasthaus',
    description: 'Speisekarte, Online-Reservierung und stimmungsvolle Bildwelt — damit aus Besuchern Gäste werden.',
    tags: ['Reservierung', 'Speisekarte', 'Google Maps'],
    theme: {
      hero: 'from-amber-700 via-amber-800 to-stone-900',
      accent: 'bg-amber-400',
      chip: 'bg-amber-50 text-amber-800',
    },
  },
  {
    category: 'Handwerk',
    title: 'Handwerksbetrieb',
    description: 'Leistungen, Referenzbilder und schnelle Kontaktaufnahme — die digitale Visitenkarte, die Aufträge bringt.',
    tags: ['Leistungskatalog', 'Projektgalerie', 'Anfrageformular'],
    theme: {
      hero: 'from-sky-800 via-slate-800 to-slate-900',
      accent: 'bg-sky-400',
      chip: 'bg-sky-50 text-sky-800',
    },
  },
  {
    category: 'Gesundheit',
    title: 'Praxis & Therapie',
    description: 'Vertrauensvoller Auftritt mit Team-Vorstellung, Leistungsspektrum und Online-Terminbuchung.',
    tags: ['Terminbuchung', 'Teamseite', 'Barrierearm'],
    theme: {
      hero: 'from-teal-700 via-teal-800 to-emerald-950',
      accent: 'bg-teal-300',
      chip: 'bg-teal-50 text-teal-800',
    },
  },
  {
    category: 'Einzelhandel',
    title: 'Boutique & Laden',
    description: 'Sortiment präsentieren, Öffnungszeiten kommunizieren und Stammkunden gewinnen — online wie im Laden.',
    tags: ['Produktgalerie', 'Öffnungszeiten', 'Instagram-Anbindung'],
    theme: {
      hero: 'from-rose-700 via-rose-900 to-stone-950',
      accent: 'bg-rose-300',
      chip: 'bg-rose-50 text-rose-800',
    },
  },
]

/* Stilisierte Website-Vorschau im Browserfenster — Platzhalter, bis echte
   Screenshots vorliegen (siehe Kommentar oben) */
function MockupScene({ item }: { item: ShowcaseItem }) {
  return (
    <div className="absolute inset-0 flex flex-col" aria-hidden="true">
      {/* Browser-Leiste */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-800/90">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
        <span className="ml-3 flex-1 max-w-[60%] h-4 rounded-md bg-gray-700/80" />
      </div>
      {/* Mini-Hero */}
      <div className={`flex-1 bg-gradient-to-br ${item.theme.hero} p-5 flex flex-col justify-center transition-transform duration-500 group-hover:scale-[1.04] origin-bottom`}>
        <div className="w-16 h-1.5 rounded-full bg-white/40 mb-3" />
        <div className="w-4/5 h-3 rounded-md bg-white/90 mb-2" />
        <div className="w-3/5 h-3 rounded-md bg-white/70 mb-4" />
        <div className="w-2/3 h-2 rounded-md bg-white/30 mb-1.5" />
        <div className="w-1/2 h-2 rounded-md bg-white/30 mb-4" />
        <div className="flex gap-2">
          <span className={`w-20 h-6 rounded-md ${item.theme.accent}`} />
          <span className="w-20 h-6 rounded-md border border-white/40" />
        </div>
      </div>
      {/* Content-Andeutung */}
      <div className="bg-white px-5 py-4 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-1.5">
            <div className="h-8 rounded-md bg-gray-100" />
            <div className="h-1.5 w-4/5 rounded-full bg-gray-200" />
            <div className="h-1.5 w-3/5 rounded-full bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Portfolio() {
  const sectionRef = useReveal<HTMLElement>()

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(170deg, #071510 0%, #0d2818 55%, #112e1d 100%)' }}
      aria-labelledby="portfolio-heading"
    >
      {/* Glow-Akzente */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #2d6a4f 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #9b1c1c 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16 opacity-0" data-animate>
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-forest-200 text-sm font-medium mb-4">
            Designbeispiele
          </span>
          <h2 id="portfolio-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
            So kann Ihre Website aussehen
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-forest-200/70">
            Vier Designkonzepte für typische Branchen aus der Region — entwickelt, um zu zeigen,
            wie wir arbeiten. Ihr Projekt gestalten wir individuell für Ihr Unternehmen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {items.map((item) => (
            <article
              key={item.title}
              data-animate
              className="opacity-0 group bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-2xl hover:shadow-black/40"
            >
              {/* Vorschau */}
              <div className="relative aspect-[4/3] overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? `Website-Design für ${item.title}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <MockupScene item={item} />
                )}
              </div>

              {/* Beschreibung */}
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.theme.chip}`}>
                    {item.category}
                  </span>
                  <span className="text-forest-300/80 text-xs font-medium uppercase tracking-wide">
                    Designkonzept
                  </span>
                </div>
                <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-forest-200/70 text-sm leading-relaxed mb-4">{item.description}</p>
                <ul className="flex flex-wrap gap-2" role="list">
                  {item.tags.map((tag) => (
                    <li key={tag} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-forest-200/80 text-xs">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Hinweis + CTA */}
        <div data-animate className="opacity-0 mt-14 text-center">
          <p className="text-forest-200/75 text-sm mb-6 max-w-xl mx-auto">
            Bei den gezeigten Layouts handelt es sich um Designbeispiele, keine Kundenprojekte.
            Gerne zeigen wir Ihnen im Erstgespräch, wie Ihr individuelles Konzept aussehen kann.
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollToSection('#contact') }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-700 text-white font-bold hover:bg-primary-800 transition-all duration-200 shadow-lg shadow-primary-950/40 hover:-translate-y-0.5 focus-visible:rounded-xl"
          >
            Eigenes Projekt besprechen
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
