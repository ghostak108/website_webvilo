import LegalLayout, { Todo } from './LegalLayout'

/*
 * WICHTIG: Diese Seite enthält bewusst KEINE erfundenen Pflichtangaben.
 * Alle gelb markierten TODO-Felder müssen vor Veröffentlichung mit echten
 * Daten gefüllt werden. Rechtliche Prüfung durch eine fachkundige Stelle
 * (z. B. Anwalt, IHK) wird vor dem Go-Live empfohlen.
 */
export default function Impressum() {
  return (
    <LegalLayout title="Impressum">

      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          WebVilo<br />
          <Todo>Rechtsform ergänzen, z. B. „GbR – Gesellschafter: Nico Tritschler, Noah Sänger“ oder Einzelunternehmen</Todo><br />
          <Todo>Straße und Hausnummer</Todo><br />
          <Todo>PLZ</Todo> Freiburg im Breisgau
        </p>
        <p>
          Vertreten durch: <Todo>vertretungsberechtigte Person(en), z. B. die Gesellschafter</Todo>
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href="mailto:nico.tritschler@icloud.com" className="text-primary-700 hover:underline">nico.tritschler@icloud.com</a><br />
          Telefon: <Todo>Telefonnummer ergänzen oder Zeile entfernen</Todo>
        </p>
      </section>

      <section>
        <h2>Umsatzsteuer</h2>
        <p>
          <Todo>Falls vorhanden: Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG ergänzen.
          Falls Kleinunternehmerregelung (§ 19 UStG) gilt, kann dieser Abschnitt entfallen oder
          ein entsprechender Hinweis ergänzt werden.</Todo>
        </p>
      </section>

      <section>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>

      <section>
        <h2>Haftung für Inhalte</h2>
        <p>
          Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
          Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
          Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen
          Gesetzen verantwortlich.
        </p>
      </section>

      <section>
        <h2>Haftung für Links</h2>
        <p>
          Diese Website enthält gegebenenfalls Links zu externen Websites Dritter, auf deren
          Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der
          jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten
          wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft.
        </p>
      </section>

      <section className="bg-amber-50 border border-amber-200 rounded-xl p-5">
        <p className="text-amber-900 text-sm font-medium mb-0">
          Hinweis: Rechtliche Prüfung durch eine fachkundige Stelle empfohlen, bevor diese Seite
          veröffentlicht wird. Diese Vorlage ersetzt keine Rechtsberatung.
        </p>
      </section>

    </LegalLayout>
  )
}
