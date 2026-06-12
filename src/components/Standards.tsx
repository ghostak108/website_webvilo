import useReveal from '../hooks/useReveal'

/* Ersetzt die frühere Testimonial-Sektion: Statt erfundener Kundenstimmen
   stehen hier überprüfbare Zusagen. Echte Kundenstimmen können später
   (mit Einverständnis) als eigene Sektion ergänzt werden. */
const promises = [
  {
    title: 'Festpreis ohne Überraschungen',
    text: 'Das Angebot, das Sie erhalten, ist der Preis, den Sie zahlen. Zusatzwünsche besprechen wir vorher — nie hinterher auf der Rechnung.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    title: 'Design-Freigabe vor Entwicklung',
    text: 'Sie sehen einen klickbaren Design-Entwurf und geben ihn frei, bevor wir mit der Umsetzung beginnen. Keine bösen Überraschungen beim Go-Live.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Messbar schnell',
    text: 'Wir übergeben Ihre Website mit einem Google-Lighthouse-Performance-Ziel von 90+ — und zeigen Ihnen das Ergebnis transparent im Abschlussgespräch.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Antwort innerhalb von 24 Stunden',
    text: 'Ob Anfrage, Frage oder Änderungswunsch: Sie erreichen uns direkt und bekommen werktags innerhalb eines Tages eine Antwort — vom Menschen, nicht vom Bot.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function Standards() {
  const sectionRef = useReveal<HTMLElement>()

  return (
    <section id="standards" ref={sectionRef} className="py-24 bg-gray-50" aria-labelledby="standards-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16 opacity-0" data-animate>
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-medium mb-4">
            Unser Anspruch
          </span>
          <h2 id="standards-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Worauf Sie sich verlassen können
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-500">
            Wir machen keine leeren Versprechen — sondern Zusagen, an denen Sie uns messen können.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {promises.map((p) => (
            <article
              key={p.title}
              data-animate
              className="opacity-0 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-forest-50 text-forest-700 mb-5">
                {p.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.text}</p>
            </article>
          ))}
        </div>

        {/* Gründer-Statement statt erfundener Kundenstimmen */}
        <div data-animate className="opacity-0 mt-14">
          <figure className="max-w-3xl mx-auto bg-forest-900 rounded-2xl p-8 sm:p-10 text-center">
            <blockquote className="text-white text-lg sm:text-xl leading-relaxed font-medium">
              „Wir sind ein junges Team — und genau das ist unser Vorteil: aktuelles technisches
              Know-how, moderne Designsprache und die Motivation, jedes Projekt zu unserem
              Aushängeschild zu machen. Ihre Website ist bei uns keine Auftragsnummer.“
            </blockquote>
            <figcaption className="mt-6 text-forest-300 text-sm font-medium">
              Nico Tritschler &amp; Noah Sänger — Gründer von WebVilo
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
