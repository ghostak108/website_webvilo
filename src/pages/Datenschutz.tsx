import LegalLayout, { Todo } from './LegalLayout'
import { siteConfig } from '../config/site'

/*
 * Diese Datenschutzerklärung bildet die TATSÄCHLICHE technische Umsetzung ab:
 * - statische Website ohne Cookies, ohne Tracking, ohne Analyse-Tools
 * - Schriften lokal eingebunden (keine Google-Fonts-Server)
 * - Kontakt ausschließlich per E-Mail (mailto-Formular, kein Server-Versand)
 * Wird später ein Backend, Analytics o. Ä. ergänzt, MUSS diese Seite
 * angepasst werden. Rechtliche Prüfung vor Go-Live empfohlen.
 */
export default function Datenschutz() {
  return (
    <LegalLayout
      title="Datenschutzerklärung"
      description="Datenschutzerklärung von WebVilo mit Angaben zu Hosting, Server-Logfiles und Kontaktaufnahme per E-Mail."
    >

      <section>
        <h2>1. Verantwortlicher</h2>
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist:
        </p>
        <p>
          WebVilo<br />
          <Todo>Name der verantwortlichen Person(en)</Todo><br />
          <Todo>Straße und Hausnummer</Todo><br />
          <Todo>PLZ</Todo> Freiburg im Breisgau<br />
          E-Mail: <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary-700 hover:underline">{siteConfig.contactEmail}</a>
        </p>
      </section>

      <section>
        <h2>2. Allgemeines zur Datenverarbeitung</h2>
        <p>
          Diese Website ist bewusst datensparsam gestaltet: Es werden keine Cookies gesetzt,
          keine Analyse- oder Tracking-Dienste eingesetzt und keine Inhalte von Drittanbietern
          (z. B. Google Fonts, Maps, YouTube) nachgeladen. Schriftarten sind lokal auf dem
          Server dieser Website eingebunden.
        </p>
      </section>

      <section>
        <h2>3. Hosting und Server-Logfiles</h2>
        <p>
          Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter automatisch Informationen,
          die Ihr Browser übermittelt (sogenannte Server-Logfiles). Dies sind in der Regel:
        </p>
        <ul>
          <li>IP-Adresse des anfragenden Geräts</li>
          <li>Datum und Uhrzeit des Zugriffs</li>
          <li>aufgerufene Seite bzw. Datei</li>
          <li>Browsertyp und -version, Betriebssystem</li>
          <li>Referrer-URL</li>
        </ul>
        <p>
          Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser
          berechtigtes Interesse liegt in der technisch fehlerfreien Bereitstellung und der
          Sicherheit der Website.
        </p>
        <p>
          Hosting-Anbieter: <Todo>Name und Anschrift des Hosters ergänzen, sobald das Hosting
          feststeht; ggf. Vertrag zur Auftragsverarbeitung (AVV) abschließen und hier erwähnen</Todo>
        </p>
      </section>

      <section>
        <h2>4. Kontaktaufnahme per E-Mail</h2>
        <p>
          Das Kontaktformular auf dieser Website versendet keine Daten an unseren Server.
          Beim Absenden öffnet sich Ihr eigenes E-Mail-Programm mit einer vorbereiteten
          Nachricht; die Übermittlung erfolgt erst, wenn Sie die E-Mail selbst absenden.
        </p>
        <p>
          Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir die von Ihnen mitgeteilten
          Daten (Name, E-Mail-Adresse, ggf. Telefonnummer und Inhalt Ihrer Nachricht)
          ausschließlich zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. b DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO
          (berechtigtes Interesse an der Beantwortung von Anfragen).
        </p>
        <p>
          Ihre Daten werden gelöscht, sobald sie für die Bearbeitung nicht mehr erforderlich
          sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
        <p>
          Die veröffentlichte Kontaktadresse nutzt iCloud Mail. Beim Versand einer E-Mail werden
          die für die Kommunikation erforderlichen Daten daher auch durch den E-Mail-Anbieter
          technisch verarbeitet.
        </p>
        <p>
          <Todo>Vor Veröffentlichung die für das verwendete iCloud-Mail-Konto geltenden
          Datenschutz- und Vertragsangaben fachkundig prüfen und bei Bedarf konkretisieren.</Todo>
        </p>
      </section>

      <section>
        <h2>5. Ihre Rechte</h2>
        <p>Ihnen stehen als betroffene Person folgende Rechte zu:</p>
        <ul>
          <li>Auskunft über die verarbeiteten personenbezogenen Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
        </ul>
        <p>
          Zur Ausübung Ihrer Rechte genügt eine formlose E-Mail an die oben genannte Adresse.
          Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
          beschweren. Zuständig für Baden-Württemberg ist der Landesbeauftragte für den
          Datenschutz und die Informationsfreiheit Baden-Württemberg.
        </p>
      </section>

      <section>
        <h2>6. SSL-/TLS-Verschlüsselung</h2>
        <p>
          <Todo>Nach dem Deployment bestätigen, dass die Website ausschließlich über HTTPS
          erreichbar ist und HTTP automatisch auf HTTPS weiterleitet.</Todo>
        </p>
      </section>

      <section>
        <h2>7. Aktualität dieser Erklärung</h2>
        <p>
          Stand: 12. Juni 2026. Sollte sich die technische Umsetzung dieser Website ändern
          (z. B. durch ein serverseitiges Kontaktformular, Analyse-Tools oder eingebettete
          Inhalte), wird diese Datenschutzerklärung entsprechend angepasst.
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
