import {
  organizationStructuredData,
  pageLayout,
  sectionEyebrow,
} from "../../components.mjs";
import { siteConfig } from "../../config.mjs";

export function renderTermsPage() {
  const body = `<section class="legal-hero">
  <div class="container narrow">
    ${sectionEyebrow("Nutzungsbedingungen")}
    <h1>Nutzungsbedingungen</h1>
    <p class="lead">Diese Bedingungen regeln die Nutzung von ${siteConfig.appName} und dieser Website. Sie geben praktische Hinweise zum Produkt und ersetzen keine Rechtsberatung.</p>
    <p class="muted">Stand: 17. Juli 2026</p>
  </div>
</section>
<section class="legal-section">
  <div class="container narrow legal-copy">
    <h2>Nutzung der App</h2>
    <p>${siteConfig.appName} hilft Eltern, den Zugriff auf unterstützte Kurzvideo-Feeds unter Android einzuschränken. Die Einrichtung muss durch einen Elternteil oder eine erziehungsberechtigte Person erfolgen, die dazu befugt ist, das Gerät zu verwalten.</p>

    <h2>Keine heimliche Überwachung</h2>
    <p>Die App ist weder zur heimlichen Überwachung noch zum Ausspionieren bestimmt. Eltern sollten ihre Kinder über die Nutzung informieren und die geltenden Vorschriften beachten.</p>

    <h2>Grenzen des Schutzes</h2>
    <p>Die Sperre gilt für die unterstützten Kurzvideo-Feeds. Sie funktioniert nur, wenn die App installiert ist, die Eltern die Einrichtung abgeschlossen haben, der Schutz eingeschaltet ist und der Android-Bedienungshilfedienst aktiviert bleibt.</p>

    <h2>Abonnements</h2>
    <p>Für die über Google Play vertriebene App ist die Abrechnung von Abonnements über Google Play Billing vorgesehen. Google Play legt die jeweiligen Abläufe für Kauf, Kündigung, Erstattung und Verwaltung von Abonnements fest.</p>

    <h2>Website</h2>
    <p>Auf dieser Website finden Sie Informationen zum Produkt, zum Datenschutz und zum Support. Für die öffentliche Bereitstellung der App ist weiterhin Google Play vorgesehen.</p>

    <h2>Änderungen</h2>
    <p>Im Zuge der Produktbetreuung und öffentlicher Tests können sich die App und die Website ändern. Änderungen mit Auswirkungen auf den Datenschutz sollen in der Datenschutzerklärung berücksichtigt werden.</p>

    <h2>Kontakt</h2>
    <p>Bei Fragen zur App oder zu diesen Nutzungsbedingungen schreiben Sie an <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a>.</p>
  </div>
</section>`;

  return pageLayout({
    title: "Nutzungsbedingungen",
    description:
      "Nutzungsbedingungen für Shorts Blocker Kids und die Website shortsblockerkids.de.",
    path: "/de/terms",
    activePath: "/de/terms",
    body,
    jsonLd: organizationStructuredData("de"),
  });
}
