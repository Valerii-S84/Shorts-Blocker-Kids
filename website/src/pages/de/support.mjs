import {
  organizationStructuredData,
  pageLayout,
  secondaryCta,
  sectionEyebrow,
} from "../../components.mjs";
import { siteConfig } from "../../config.mjs";

export function renderSupportPage() {
  const body = `<section class="legal-hero">
  <div class="container narrow">
    ${sectionEyebrow("Support")}
    <h1>Support</h1>
    <p class="lead">Hier finden Sie Hilfe zur Einrichtung von ${siteConfig.appName}, zu den Bedienungshilfen, zur Abrechnung, zu häufigen Problemen und zum Datenschutz.</p>
    <p><a class="button button-primary" href="mailto:${siteConfig.contactEmail}">Support per E-Mail kontaktieren</a></p>
  </div>
</section>
<section class="page-section">
  <div class="container support-grid">
    ${contactCard()}
    ${setupCard()}
    ${accessibilityCard()}
    ${billingCard()}
    ${commonIssuesCard()}
    ${privacyCard()}
  </div>
</section>`;

  return pageLayout({
    title: "Support",
    description:
      "Hilfe zu Einrichtung, Bedienungshilfen, Abrechnung und Datenschutz bei Shorts Blocker Kids.",
    path: "/de/support",
    activePath: "/de/support",
    body,
    jsonLd: organizationStructuredData("de"),
  });
}

function contactCard() {
  return `<article class="feature-card support-card">
  <h2>Kontakt</h2>
  <p>E-Mail: <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a></p>
  <p>Nennen Sie uns bitte Ihr Gerätemodell, die Android-Version und, falls sichtbar, die App-Version. Beschreiben Sie kurz, was Sie tun wollten und was passiert ist.</p>
</article>`;
}

function setupCard() {
  return `<article class="feature-card support-card">
  <h2>Hilfe bei der Einrichtung</h2>
  <ol>
    <li>Installieren Sie ${siteConfig.appName} über Google Play, sobald die App verfügbar ist.</li>
    <li>Öffnen Sie die App und legen Sie eine Eltern-PIN fest.</li>
    <li>Wählen Sie aus, welche Apps Sie schützen möchten: YouTube, TikTok, Instagram oder Facebook.</li>
    <li>Lesen Sie die Hinweise zum Zugriff auf die Bedienungshilfen.</li>
    <li>Aktivieren Sie in den Android-Einstellungen unter „Bedienungshilfen“ den Dienst „Shorts Blocker Kids Protection“.</li>
    <li>Kehren Sie zur App zurück und prüfen Sie, ob der Schutz eingeschaltet ist.</li>
    <li>Nach einem gesonderten Hinweis können Sie auf Wunsch den Manipulationsschutz über die Geräteverwaltung aktivieren.</li>
  </ol>
</article>`;
}

function accessibilityCard() {
  return `<article class="feature-card support-card">
  <h2>Zugriff auf die Bedienungshilfen</h2>
  <p>Die App benötigt Zugriff auf die Android-Bedienungshilfen, um unterstützte Kurzvideo-Feeds direkt auf dem Gerät zu erkennen und die Sperre einzublenden.</p>
  <p>Falls die Sperre ausbleibt, prüfen Sie, ob der Dienst und der Schutz noch aktiv sind und ob die Akkueinstellungen die App einschränken.</p>
</article>`;
}

function billingCard() {
  return `<article class="feature-card support-card">
  <h2>Fragen zur Abrechnung</h2>
  <p>Die Abrechnung der Abos ist über Google Play Billing vorgesehen. Diese Website erfasst keine Zahlungskartendaten und bietet für die über Google Play vertriebene App keinen separaten Zahlungsvorgang an.</p>
  <p>Über Google Play können Sie Ihr Abo kündigen oder ändern und eine Erstattung beantragen.</p>
</article>`;
}

function commonIssuesCard() {
  return `<article class="feature-card support-card">
  <h2>Häufige Probleme</h2>
  <h3>Die Sperre erscheint nicht</h3>
  <p>Prüfen Sie, ob der Schutz eingeschaltet ist, die Berechtigung für die Bedienungshilfen vorliegt, die Einrichtung durch die Eltern abgeschlossen ist und die verwendete App unterstützt wird.</p>
  <h3>Auch normale Videos werden gesperrt</h3>
  <p>Teilen Sie dem Support den Namen der App und die Gerätedaten mit und beschreiben Sie die Bildschirmanzeige. Senden Sie keine privaten Nachrichten, Kontodaten oder Daten Ihres Kindes mit.</p>
  <h3>Die PIN wird nicht akzeptiert</h3>
  <p>Prüfen Sie, ob Sie die richtige Eltern-PIN verwenden. Nach mehreren Fehlversuchen kann die Eingabe vorübergehend gesperrt werden.</p>
</article>`;
}

function privacyCard() {
  return `<article class="feature-card support-card">
  <h2>Kontakt zum Datenschutz</h2>
  <p>Bei Fragen zum Datenschutz oder zu Daten über Ihre Abo-Berechtigung schreiben Sie an <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a>.</p>
  <p>${secondaryCta("Datenschutzerklärung lesen", "/de/privacy")}</p>
</article>`;
}
