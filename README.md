# WebVilo Website

Statische Unternehmenswebsite für WebVilo, umgesetzt mit React, TypeScript,
Vite und Tailwind CSS.

## Voraussetzungen

- Node.js 20.19 oder neuer
- npm

## Entwicklung

```bash
npm ci
npm run dev
```

Verfügbare Checks:

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` führt zuerst den TypeScript-Compiler und anschließend den
Vite-Produktionsbuild aus. Ein automatisiertes Test-Script ist derzeit nicht
vorhanden.

## Struktur

- `src/components`: Sektionen und wiederverwendbare UI-Komponenten
- `src/config`: zentrale, öffentlich sichtbare Unternehmensdaten
- `src/hooks`: Interaktions- und Animation-Hooks
- `src/pages`: Impressum und Datenschutzerklärung
- `src/utils`: kleine, frameworkunabhängige Hilfsfunktionen
- `src/assets`: lokale Fonts und Bilder
- `public`: unverändert ausgelieferte Social- und Browser-Assets

Die Startseite verwendet Abschnittsanker. Impressum und Datenschutz werden
ohne zusätzliche Router-Abhängigkeit über `#/impressum` und `#/datenschutz`
aufgerufen.

## Datenschutz

Die Website setzt aktuell keine Cookies und nutzt kein Tracking, keine
externen Fonts und keine eingebetteten Drittanbieter-Inhalte. Das
Kontaktformular übermittelt keine Daten an einen Webserver, sondern bereitet
einen lokalen E-Mail-Entwurf vor.

## Deployment

1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. Inhalt von `dist/` bei einem statischen Hoster veröffentlichen
5. HTTPS inklusive Weiterleitung von HTTP aktivieren
6. Produktionsdomain in Canonical-, Open-Graph-, `robots.txt`- und
   Sitemap-Angaben ergänzen
7. Alle gelb markierten Pflichtangaben in Impressum und Datenschutz mit
   echten Daten ersetzen und fachkundig prüfen lassen

Die Website ist nicht rechtlich launchbereit, solange diese Pflichtangaben
fehlen.
