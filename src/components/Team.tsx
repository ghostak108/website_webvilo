import useReveal from '../hooks/useReveal'

const team = [
  {
    name: 'Nico Tritschler',
    role: 'Mitgründer · Projektleitung & Entwicklung',
    bio: 'Studiert Sustainable Systems Engineering an der Universität Freiburg. Verantwortet Konzeption, Kundenkontakt und technische Umsetzung — Ihr direkter Ansprechpartner von der ersten Idee bis zum Go-Live.',
    initials: 'NT',
    gradient: 'from-primary-800 to-primary-950',
  },
  {
    name: 'Noah Sänger',
    role: 'Mitgründer · Technik & Konzeption',
    bio: 'Studiert Mikrosystemtechnik an der Universität Freiburg. Bringt technisches Verständnis und strukturiertes Arbeiten in jedes Projekt — von der Architektur bis zum letzten Detail.',
    initials: 'NS',
    gradient: 'from-forest-700 to-forest-900',
  },
  {
    name: 'Lias Bischof',
    role: 'Entwicklung',
    bio: 'Student mit Schwerpunkt IT und Programmierung. Setzt Designs in sauberen, schnellen Code um und sorgt dafür, dass technisch alles rund läuft.',
    initials: 'LB',
    gradient: 'from-gray-700 to-gray-900',
  },
  {
    name: 'Kai Lampel',
    role: 'Entwicklung',
    bio: 'Student mit Schwerpunkt IT und Programmierung. Kümmert sich um Umsetzung, Tests und Performance — damit Ihre Website auf jedem Gerät zuverlässig funktioniert.',
    initials: 'KL',
    gradient: 'from-forest-800 to-gray-900',
  },
  {
    name: 'Habib Bashar',
    role: 'Social Media & Kommunikation',
    bio: 'Verantwortet unsere Kanäle und unterstützt Kunden dabei, ihre neue Website auch in den sozialen Medien sichtbar zu machen.',
    initials: 'HB',
    gradient: 'from-primary-900 to-gray-900',
  },
]

export default function Team() {
  const sectionRef = useReveal<HTMLElement>()

  return (
    <section id="team" ref={sectionRef} className="py-24 bg-white" aria-labelledby="team-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16 opacity-0" data-animate>
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-4">
            Die Menschen hinter WebVilo
          </span>
          <h2 id="team-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Jung, technisch stark, persönlich
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-500">
            Fünf Köpfe aus Freiburg und dem Schwarzwald — mit aktuellem Know-how aus Studium und
            Praxis. Bei uns sprechen Sie direkt mit den Menschen, die Ihre Website bauen.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {team.map((member) => (
            <article
              key={member.name}
              data-animate
              className="opacity-0 group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-hidden w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] max-w-sm"
            >
              {/* Platz für echte Team-Fotos: <img> statt Initialen-Kachel einsetzen
                  (Dateien in src/assets/images/team/ ablegen) */}
              <div className={`relative h-40 bg-gradient-to-br ${member.gradient} flex items-center justify-center`}>
                <div className="w-20 h-20 rounded-2xl bg-white/15 border-2 border-white/25 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <span className="text-2xl font-bold text-white" aria-hidden="true">{member.initials}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-primary-700 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
