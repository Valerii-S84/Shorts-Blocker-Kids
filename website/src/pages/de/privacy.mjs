import {
  organizationStructuredData,
  pageLayout,
  secondaryCta,
  sectionEyebrow,
} from "../../components.mjs";
import { siteConfig } from "../../config.mjs";

export function renderPrivacyPage() {
  const body = `<section class="legal-hero">
  <div class="container narrow">
    ${sectionEyebrow("Datenschutz")}
    <h1>Datenschutzerklärung</h1>
    <p class="lead">Hier erfahren Sie, wie ${siteConfig.appName} Daten in der Android-App, auf dieser Website und beim Abschluss eines Abos über Google Play verarbeitet.</p>
    <p class="muted">Stand: 1. November 2026</p>
  </div>
</section>
<section class="legal-section">
  <div class="container narrow legal-copy">
    ${privacyToc()}
    ${identitySection()}
    ${overviewSection()}
    ${dataCollectedSection()}
    ${dataNotCollectedSection()}
    ${accessibilitySection()}
    ${tamperProtectionSection()}
    ${billingSection()}
    ${websiteStatisticsSection()}
    ${childrenSection()}
    ${sharingSection()}
    ${retentionSection()}
    ${securitySection()}
    ${rightsSection()}
    ${limitsSection()}
    ${contactSection()}
  </div>
</section>`;

  return pageLayout({
    title: "Datenschutzerklärung",
    description:
      "Datenschutzerklärung für Shorts Blocker Kids zu Bedienungshilfen, lokalen Einstellungen, Google Play Billing und der Website.",
    path: "/de/privacy",
    activePath: "/de/privacy",
    body,
    jsonLd: organizationStructuredData("de"),
  });
}

function identitySection() {
  return `<h2 id="who-we-are">Wer wir sind</h2>
<p><strong>App:</strong> ${siteConfig.appName}</p>
<p><strong>Anbieter:</strong> ${siteConfig.publisher}</p>
<p><strong>Website:</strong> <a href="${siteConfig.canonicalDomain}/de">${siteConfig.canonicalDomain}</a></p>
<p><strong>Kontakt:</strong> <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a></p>`;
}

function privacyToc() {
  return `<nav class="legal-toc" aria-label="Inhaltsverzeichnis">
  <a href="#who-we-are">Anbieter</a>
  <a href="#overview">Überblick</a>
  <a href="#data-stored">Gespeicherte Daten</a>
  <a href="#data-not-collected">Nicht erhobene Daten</a>
  <a href="#accessibility">Bedienungshilfen</a>
  <a href="#tamper-protection">Manipulationsschutz</a>
  <a href="#billing">Abrechnung</a>
  <a href="#website-statistics">Website-Statistik</a>
  <a href="#contact">Kontakt</a>
</nav>`;
}

function overviewSection() {
  return `<h2 id="overview">Überblick</h2>
<p>Mit ${siteConfig.appName} können Eltern auf dem Android-Smartphone ihres Kindes den Zugang zu bestimmten Kurzvideo-Feeds einschränken und dafür klare Regeln festlegen.</p>
<p>Der Schutz funktioniert direkt auf dem Gerät. Sie benötigen kein Benutzerkonto für die App. Die App prüft den Abo-Status über Google Play Billing.</p>`;
}

function dataCollectedSection() {
  return `<h2 id="data-stored">Welche Daten werden erhoben oder gespeichert?</h2>
<h3>Lokale App-Daten auf dem Gerät</h3>
<p>Die App speichert die für den Schutz nötigen Einstellungen. Dazu gehören der Schutzstatus, die ausgewählten Plattformen, die Dauer vorübergehender Freigaben, die Bestätigung der Hinweise zu den Bedienungshilfen, der Stand der kostenlosen Testphase, die Zugriffsberechtigung aus dem Abo und Daten zur Prüfung der Eltern-PIN.</p>
<p>Die App speichert die Eltern-PIN nicht im Klartext. Zur lokalen Prüfung speichert sie einen Hashwert und den zugehörigen Zufallswert (Salt).</p>
<h3>Technische Daten zur Abrechnung</h3>
<p>Google Play Billing wickelt den Abschluss von Abos ab. Die App speichert den für den Schutz erforderlichen Abo-Status lokal. Bei der Abrechnung verarbeitet sie folgende Daten:</p>
<ul>
  <li>den von Google Play gemeldeten Abo-Status,</li>
  <li>das Kauftoken für die Kaufbestätigung bei Google Play.</li>
</ul>
<h3>E-Mails an den Support</h3>
<p>Wenn Sie uns schreiben, verarbeiten wir Ihre Nachricht und Ihre E-Mail-Adresse, um Ihre Anfrage zu beantworten.</p>`;
}

function dataNotCollectedSection() {
  return `<h2 id="data-not-collected">Welche Daten werden nicht erhoben?</h2>
<p>${siteConfig.appName} erhebt, übermittelt oder verkauft keine Daten über Kinder oder deren Aktivitäten in den unterstützten Apps und gibt sie auch nicht weiter. Insbesondere erfasst die App keine der folgenden Daten:</p>
<ul>
  <li>Verlauf der angesehenen Videos,</li>
  <li>Videotitel, Videoinhalte, URLs oder Browserverlauf,</li>
  <li>Kommentare, private Nachrichten, Chats oder Kontonamen,</li>
  <li>Bildschirmaufnahmen, Screenshots, Tonaufnahmen, Mikrofon- oder Kameradaten,</li>
  <li>Standortdaten, Kontakte, Kalendereinträge, SMS oder Anrufdaten,</li>
  <li>Rohdatenabbilder der über die Bedienungshilfen zugänglichen Bildschirmstruktur,</li>
  <li>Analysedaten, Werbe-IDs oder Kinderprofile.</li>
</ul>
<p>Die App nutzt derzeit weder Benutzerkonten noch Werbung, Analyse-SDKs oder eine Cloud-Synchronisierung.</p>`;
}

function accessibilitySection() {
  return `<h2 id="accessibility">Nutzung des Android-Bedienungshilfedienstes (AccessibilityService)</h2>
<p>Über den Bedienungshilfedienst von Android erkennt ${siteConfig.appName}, ob YouTube Shorts, der Kurzvideo-Feed von TikTok, Instagram Reels oder Facebook Reels geöffnet ist. Bei aktiviertem Schutz blendet die App dann eine Sperre ein.</p>
<p>Android bietet Apps keine reguläre Schnittstelle, um diese Bereiche in anderen Apps zu erkennen. Der Bedienungshilfedienst ermöglicht es, den aktuellen Zustand der Benutzeroberfläche unterstützter Apps direkt auf dem Gerät auszuwerten.</p>
<p>Die Verarbeitung erfolgt lokal. Der Dienst wird weder zum Lesen privater Nachrichten noch zum Erfassen von Aktivitäten des Kindes, für Bildschirm- oder Tonaufnahmen oder zur Übermittlung von Inhalten aus den Bedienungshilfen an einen Server verwendet.</p>`;
}

function tamperProtectionSection() {
  return `<h2 id="tamper-protection">Manipulationsschutz über die Geräteverwaltung (Device Admin Tamper Protection)</h2>
<p>Der optionale Manipulationsschutz kann die Deinstallation von ${siteConfig.appName} erschweren, solange er aktiv ist. Eltern erhalten dazu einen gesonderten Hinweis und müssen die Aktivierung anschließend im Android-Dialog für Geräteadministratoren bestätigen.</p>
<p>Der Manipulationsschutz ersetzt den Bedienungshilfedienst nicht. Er sperrt weder die Android-Einstellungen noch den Bildschirm, löscht keine Gerätedaten, setzt keine Passwörter zurück, ändert keine verborgenen Systemeinstellungen und verwaltet keine anderen Apps. Bevor jemand die Geräteadministratorrechte deaktiviert, zeigt Android eine Warnung an.</p>`;
}

function billingSection() {
  return `<h2 id="billing">Zahlungen und Abrechnung</h2>
<p>Abos werden über Google Play Billing abgewickelt. Google Play kann Zahlungs- und Abodaten nach den eigenen Nutzungsbedingungen und Datenschutzbestimmungen von Google verarbeiten.</p>
<p>Die App speichert keine Zahlungskartendaten, Rechnungsadressen, Bankverbindungen oder Zugangsdaten zu Zahlungskonten.</p>
<p>Sie ruft über Google Play Billing Informationen zu abgeschlossenen Abos ab und speichert die daraus abgeleitete Zugriffsberechtigung lokal. Sie übermittelt keine Daten über Kinder oder Aktivitäten in unterstützten Apps an einen Abrechnungsserver.</p>`;
}

function websiteStatisticsSection() {
  return `<h2 id="website-statistics">Website-Statistik</h2>
<p>Dieser Abschnitt gilt ausschließlich für die Website. In der Android-App kommt Umami nicht zum Einsatz. Um zu verstehen, wie unsere Website genutzt wird, verwenden wir die quelloffene Webanalyse-Software Umami. Wir betreiben Umami selbst unter stats.deutschmit.de auf einem Server, den wir bei der Hetzner Online GmbH in Deutschland gemietet haben. Wir geben die Daten weder an die Entwickler von Umami noch an andere Dritte zur Nutzung für deren eigene Zwecke weiter.</p>
<p>Beim Aufruf einer Seite werden die Seitenadresse und der Seitentitel, die verweisende Seite, Browser, Betriebssystem, Gerätetyp, Bildschirmgröße, Sprache und der aus Ihrer IP-Adresse abgeleitete ungefähre Standort (Land, Region, Stadt) verarbeitet. Die IP-Adresse selbst wird nicht gespeichert. Um Besuche zu zählen, berechnet Umami mithilfe einer Einweg-Hashfunktion eine pseudonyme Kennung.</p>
<p>Umami setzt keine Cookies und verfolgt Sie nicht über andere Websites hinweg. Wir nutzen die Statistiken ausschließlich in zusammengefasster Form, etwa als Anzahl der Seitenaufrufe und Besucher. Die Statistiken bleiben gespeichert, bis wir sie löschen.</p>
<p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse besteht darin, die Nutzung der Website zu verstehen und die Website zu verbessern. Sie können der Verarbeitung jederzeit widersprechen, indem Sie uns unter <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a> kontaktieren oder Skripte von stats.deutschmit.de in Ihrem Browser blockieren.</p>`;
}

function childrenSection() {
  return `<h2>Daten von Kindern und Familien</h2>
<p>Eltern oder Erziehungsberechtigte richten die App auf dem Android-Smartphone ihres Kindes ein. Die App erstellt keine Kinderkonten, verkauft keine Kinderprofile und erhebt keine Angaben zur Identität des Kindes.</p>
<p>Erklären Sie Ihrem Kind, wie Sie die App einsetzen, und beachten Sie die Regeln Ihrer Familie sowie die örtlichen Vorschriften. Die App ersetzt weder die elterliche Aufsicht noch die Kinderschutzfunktionen der Plattformen.</p>`;
}

function sharingSection() {
  return `<h2>Weitergabe von Daten</h2>
<p>Die App verkauft keine personenbezogenen Daten. Sie gibt keine Daten über Kinder, Wiedergabeverläufe, Videotitel, URLs, Nachrichten, Kommentare, Kontonamen, Bildschirm- oder Tonaufnahmen, Standortdaten, Kontakte, Browserverläufe oder Abbilder der über die Bedienungshilfen zugänglichen Bildschirmstruktur an Dritte weiter.</p>
<p>Im Rahmen des Kaufvorgangs bei Google Play verarbeitet Google Play Billing Zahlungen und den Abo-Status.</p>`;
}

function retentionSection() {
  return `<h2>Speicherdauer</h2>
<p>Die lokalen Einstellungen, die Daten zur Prüfung der Eltern-PIN und der lokale Abo-Status bleiben auf dem Gerät, bis Sie die App-Daten löschen oder die App deinstallieren.</p>
<p>Wir können Support-E-Mails so lange aufbewahren, wie es für die Bearbeitung Ihrer Anfrage und die Dokumentation des bisherigen Schriftwechsels erforderlich ist.</p>`;
}

function securitySection() {
  return `<h2>Sicherheit</h2>
<p>Die Schutzeinstellungen bleiben auf dem Gerät. Die App speichert zur Prüfung der Eltern-PIN einen Hashwert und keinen Klartext.</p>
<p>Kein System kann absolute Sicherheit garantieren. Die App ist darauf ausgelegt, unnötige Datenerhebung zu vermeiden.</p>`;
}

function rightsSection() {
  return `<h2>Ihre Möglichkeiten und Rechte</h2>
<p>Sie können die lokalen Daten in den Android-Einstellungen löschen oder die App deinstallieren. Falls der Manipulationsschutz über die Geräteverwaltung aktiv ist, deaktivieren Sie ihn zuerst in den Android-Einstellungen. Bei Fragen zum Datenschutz oder zur App erreichen Sie uns unter <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a>.</p>
<p>Käufe, Kündigungen und Erstattungen werden über Google Play abgewickelt. Änderungen an Ihrem Abo können Sie, soweit verfügbar, in der Aboverwaltung von Google Play vornehmen.</p>`;
}

function limitsSection() {
  return `<h2>Wichtige Einschränkungen</h2>
<p>Die Sperre funktioniert nur, wenn die Einrichtung durch die Eltern abgeschlossen ist und sowohl der Schutz als auch der Android-Bedienungshilfedienst aktiviert sind. Der optionale Manipulationsschutz kann die Deinstallation erschweren. Wird die Berechtigung für die Bedienungshilfen entzogen, funktioniert die Sperre auch bei aktivem Manipulationsschutz nicht mehr.</p>
<p>Die Sperre gilt nur für unterstützte Kurzvideo-Feeds. Sie erfasst nicht alle Videos oder Apps.</p>`;
}

function contactSection() {
  return `<h2 id="contact">Kontakt</h2>
<div class="contact-block">
  <p><strong>Datenschutz und Support:</strong> <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a></p>
  <p><strong>Anbieter:</strong> ${siteConfig.publisher}</p>
  <p>${secondaryCta("Zum Support", "/de/support")}</p>
</div>`;
}
