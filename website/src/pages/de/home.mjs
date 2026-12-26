import {
  appStructuredData,
  faqStructuredData,
  pageLayout,
  primaryCta,
  secondaryCta,
  sectionEyebrow,
  statusBadge,
} from "../../components.mjs";
import { protectedPlatforms, siteConfig } from "../../config.mjs";

const faqItems = [
  {
    question: "Was blockiert Shorts Blocker Kids?",
    answer:
      `Die App blockiert unterstützte Kurzvideo-Feeds wie Shorts, Reels und den TikTok-Feed, in denen man endlos weiterscrollen kann. Wenn sich der Feed vom Rest der App unterscheiden lässt, bleiben die übrigen Funktionen zugänglich.`,
  },
  {
    question: "Welche Apps werden unterstützt?",
    answer:
      `Shorts Blocker Kids unterstützt YouTube Shorts, TikTok, Instagram Reels und Facebook Reels. Wie zuverlässig die Erkennung funktioniert, hängt von der jeweiligen App-Version und von Android ab. Die Sperre gilt nur für die unterstützten Kurzvideo-Feeds.`,
  },
  {
    question: "Warum braucht die App Zugriff auf die Bedienungshilfen?",
    answer:
      `Android bietet keine Standardeinstellung, um Shorts, Reels oder ähnliche Feeds in anderen Apps zu erkennen. Über die Bedienungshilfen kann Shorts Blocker Kids diese Bereiche direkt auf dem Gerät erkennen und bei aktiviertem Schutz den Sperrbildschirm einblenden.`,
  },
  {
    question: "Liest die App private Nachrichten?",
    answer:
      `Nein. Die App ist nicht dafür ausgelegt, private Nachrichten, Chats, Kommentare, Kontonamen oder andere persönliche Mitteilungen zu lesen.`,
  },
  {
    question: "Überwacht die App mein Kind?",
    answer:
      `Nein. Die App kommt ohne Benutzerkonten, Werbung, Nutzungsanalysen und Cloud-Synchronisierung aus. Sie erfasst weder angesehene Videos, Videotitel, URLs oder Nachrichten noch Tonaufnahmen, Bildschirmaufnahmen, Standortdaten, Kontakte oder den Browserverlauf.`,
  },
  {
    question: "Kann mein Kind den Schutz ausschalten?",
    answer:
      `Wer das Gerät benutzt, kann den Bedienungshilfedienst in Android deaktivieren. Die Einstellungen in Shorts Blocker Kids und die vorübergehende Freigabe sind durch die Eltern-PIN geschützt. Nach einem gesonderten Hinweis für Eltern können Sie zusätzlich den Manipulationsschutz über die Geräteverwaltung aktivieren. Er erschwert die Deinstallation.`,
  },
  {
    question: "Ist eine Internetverbindung erforderlich?",
    answer:
      `Die Sperre funktioniert direkt auf dem Smartphone. Für die Abrechnung über Google Play und die Überprüfung des Abos ist eine Internetverbindung erforderlich.`,
  },
  {
    question: "Wie funktioniert das Abo?",
    answer:
      `Die Verwaltung der Abos ist über Google Play Billing vorgesehen. Diese Website erfasst keine Kreditkartendaten und bietet für die über Google Play vertriebene App keinen eigenen Zahlungsvorgang an.`,
  },
  {
    question: "Wie erreiche ich den Support?",
    answer:
      `Bei Fragen zur Einrichtung, Abrechnung oder zum Datenschutz schreiben Sie an ${siteConfig.contactEmail}.`,
  },
];

export function renderHomePage() {
  const body = `${heroSection()}
${problemSection()}
${solutionSection()}
${howItWorksSection()}
${supportedAppsSection()}
${trustSection()}
${demoSection()}
${feedbackSection()}
${faqSection()}
${finalCtaSection()}`;

  return pageLayout({
    title: siteConfig.appName,
    description:
      "Mit Shorts Blocker Kids können Eltern endlose Kurzvideo-Feeds in unterstützten Android-Apps auf dem Smartphone ihres Kindes sperren.",
    path: "/de",
    activePath: "/de",
    body,
    jsonLd: [appStructuredData("de"), faqStructuredData(faqItems)],
  });
}

function heroSection() {
  return `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <div class="hero-brandmark">
        <img src="/assets/app-icon.png" alt="App-Symbol von ${siteConfig.appName}" width="68" height="68">
        <span>${siteConfig.appName}</span>
      </div>
      ${sectionEyebrow("Kinderschutz für Android")}
      <h1>Helfen Sie Ihrem Kind, weniger durch Kurzvideos zu scrollen.</h1>
      <p class="lead">Mit ${siteConfig.appName} können Sie Shorts, Reels, den TikTok-Feed und weitere unterstützte Kurzvideo-Feeds auf Android gezielt sperren. Wo sich die Feeds separat erkennen lassen, kann Ihr Kind die übrigen Funktionen der App weiter nutzen.</p>
      <div class="hero-actions">
        ${primaryCta("main", "de")}
        ${secondaryCta("Datenschutzerklärung lesen", "/de/privacy")}
      </div>
      <div class="hero-note">
        ${statusBadge("Eltern-PIN")}
        ${statusBadge("Keine Werbung")}
        ${statusBadge("Kein Konto nötig")}
      </div>
    </div>
    ${appMockup()}
  </div>
</section>`;
}

function appMockup() {
  return `<div class="device-showcase" aria-label="Vorschau der App Shorts Blocker Kids">
  <div class="phone-frame">
    <div class="phone-speaker"></div>
    <div class="mock-screen">
      <div class="mock-app-header">
        <img src="/assets/app-icon.png" alt="" width="34" height="34">
        <div>
          <strong>${siteConfig.appName}</strong>
          <span>Kindersicherung</span>
        </div>
      </div>
      <section class="mock-card">
        <h2>Kurzvideosperre</h2>
        <div class="mock-row">
          <span>Kurzvideosperre</span>
          <strong>EIN</strong>
        </div>
        <div class="mock-platform-list">
          <div><span>YouTube Shorts</span><strong>geschützt</strong></div>
          <div><span>TikTok</span><strong>geschützt</strong></div>
          <div><span>Instagram Reels</span><strong>geschützt</strong></div>
          <div><span>Facebook Reels</span><strong>geschützt</strong></div>
        </div>
        <div class="mock-row">
          <span>PIN</span>
          <strong>erstellt</strong>
        </div>
        <div class="mock-row">
          <span>Schutzstatus</span>
          <strong>aktiv</strong>
        </div>
        <button type="button" class="mock-primary">Bedienungshilfen öffnen</button>
        <button type="button" class="mock-secondary">Datenschutzerklärung</button>
      </section>
      <section class="mock-blocker">
        <strong>Kurzvideo gesperrt</strong>
        <span>Für die Freigabe von Kurzvideos oder Änderungen am Schutz ist die Eltern-PIN erforderlich.</span>
        <div class="mock-blocker-actions">
          <button type="button">Zum Startbildschirm</button>
          <button type="button">PIN eingeben</button>
        </div>
      </section>
    </div>
  </div>
</div>`;
}

function problemSection() {
  return `<section class="page-section">
  <div class="container section-grid">
    <div>
      ${sectionEyebrow("Das Problem")}
      <h2>Shorts, Reels und TikTok laden Kinder zum Weiterscrollen ein.</h2>
    </div>
    <div class="feature-grid three">
      <article class="feature-card">
        <h3>Endlose Feeds</h3>
        <p>Bei Shorts, Reels und TikTok bleibt es selten beim kurzen Blick aufs Handy. Auf jedes Video folgt sofort das nächste.</p>
      </article>
      <article class="feature-card">
        <h3>Aufhören fällt schwer</h3>
        <p>Vielen Kindern hilft eine klare Grenze vor dem nächsten Wischen mehr als eine Erinnerung, wenn sie schon mitten im Feed sind.</p>
      </article>
      <article class="feature-card">
        <h3>Einfache Regeln für Eltern</h3>
        <p>Eltern möchten gezielt Grenzen setzen, ohne dafür das ganze Smartphone überwachen zu müssen.</p>
      </article>
    </div>
  </div>
</section>`;
}

function solutionSection() {
  const items = [
    ["Kurzvideo-Feeds sperren", "Beim Öffnen von Shorts, Reels, dem TikTok-Feed oder ähnlichen unterstützten Bereichen erscheint ein Sperrbildschirm."],
    ["Schutz selbst festlegen", "Im Elternbereich legen Sie fest, für welche Apps der Schutz gilt."],
    ["Einstellungen mit PIN schützen", "Mit Ihrer Eltern-PIN können Sie Einstellungen ändern und den Zugriff vorübergehend erlauben."],
    ["Zugriff auf Zeit erlauben", "Sie können Kurzvideos bei Bedarf für eine begrenzte Zeit freigeben. Danach greift die Sperre automatisch wieder."],
  ];

  return `<section class="page-section section-alt" id="solution">
  <div class="container">
    ${sectionEyebrow("Die Lösung")}
    <h2>Klare Grenzen, ohne das ganze Smartphone zu sperren.</h2>
    <div class="feature-grid four">
      ${items
        .map(
          ([title, text]) => `<article class="feature-card">
        <h3>${title}</h3>
        <p>${text}</p>
      </article>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function howItWorksSection() {
  const steps = [
    ["App installieren", "Wir bereiten die Veröffentlichung bei Google Play vor. Dort können Sie die App installieren, sobald sie verfügbar ist."],
    ["Eltern-PIN festlegen", "Legen Sie Ihre PIN für geschützte Einstellungen und zeitlich begrenzte Freigaben fest."],
    ["Apps auswählen", "Aktivieren Sie den Schutz für YouTube Shorts, TikTok, Instagram Reels und Facebook Reels."],
    ["Bedienungshilfen aktivieren", "Lesen Sie die Hinweise zur Berechtigung und aktivieren Sie in den Android-Einstellungen den Dienst „Shorts Blocker Kids Protection“."],
    ["Optionaler Manipulationsschutz", "Nach dem gesonderten Hinweis für Eltern können Sie den Manipulationsschutz über die Geräteverwaltung aktivieren."],
    ["Der Schutz ist aktiv", "Sobald Ihr Kind einen unterstützten Kurzvideo-Feed öffnet, erscheint die Sperre und fragt nach der Eltern-PIN."],
  ];

  return `<section class="page-section" id="how-it-works">
  <div class="container">
    ${sectionEyebrow("So funktioniert es")}
    <h2>Einmal einrichten, dann greift die Sperre automatisch.</h2>
    <div class="steps">
      ${steps
        .map(
          ([title, text], index) => `<article class="step">
        <span>${index + 1}</span>
        <h3>${title}</h3>
        <p>${text}</p>
      </article>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function supportedAppsSection() {
  const supportedCards = protectedPlatforms
    .map(
      (platform) => `<article class="platform-card">
      <div>
        <h3>${platform.name}</h3>
        <span class="platform-status">Unterstützt</span>
      </div>
      <p>Die App sperrt den Kurzvideo-Feed. Andere Funktionen bleiben verfügbar, soweit sie sich vom Feed unterscheiden lassen.</p>
    </article>`,
    )
    .join("");

  return `<section class="page-section section-alt" id="supported-apps">
  <div class="container split-heading">
    <div>
      ${sectionEyebrow("Unterstützte Plattformen")}
      <h2>Diese Kurzvideo-Feeds können Sie sperren.</h2>
    </div>
    <p class="section-intro">Auf Android kann Ihr Kind die übrigen Funktionen der unterstützten Apps nach Möglichkeit weiter nutzen.</p>
  </div>
  <div class="container platform-grid">${supportedCards}</div>
</section>`;
}

function trustSection() {
  return `<section class="page-section" id="trust">
  <div class="container trust-grid">
    <div>
      ${sectionEyebrow("Datenschutz und Vertrauen")}
      <h2>Grenzen setzen und die Privatsphäre Ihres Kindes wahren.</h2>
      <p class="lead small-lead">Die App sperrt Kurzvideo-Feeds direkt auf dem Smartphone. Sie kommt ohne Konten, Werbung und Nutzungsanalysen aus und vermeidet es, unnötig Daten über Ihr Kind zu erheben.</p>
      <div class="hero-actions">
        ${secondaryCta("Datenschutzerklärung", "/de/privacy")}
        ${secondaryCta("Support", "/de/support")}
      </div>
    </div>
    <div class="trust-list">
      <div><strong>Sperre direkt auf dem Gerät</strong><span>Bei aktiviertem Schutz erkennt die App die unterstützten Bereiche auf dem Gerät und blendet die Sperre ein.</span></div>
      <div><strong>Keine Werbung or account</strong><span>Die App enthält keine Werbe- oder Analyse-SDKs und nutzt weder Benutzerkonten noch Cloud-Synchronisierung.</span></div>
      <div><strong>Eltern-PIN</strong><span>Änderungen an den Einstellungen und zeitlich begrenzte Freigaben erfordern die Eltern-PIN.</span></div>
      <div><strong>Abrechnung über Google Play</strong><span>Die Abrechnung der Abos ist über Google Play Billing vorgesehen.</span></div>
    </div>
  </div>
</section>`;
}

function demoSection() {
  return `<section class="page-section" id="demo">
  <div class="container video-grid">
    <div>
      ${sectionEyebrow("Demo")}
      <h2>So funktioniert Shorts Blocker Kids im Alltag.</h2>
      <p>Das Video zeigt auf einem Android-Gerät, wie Sie die App einrichten und den Bedienungshilfedienst aktivieren. Sie sehen, wie normale YouTube-Videos abgespielt und Shorts gesperrt werden.</p>
      <p id="demo-description" class="muted small">1 Min. 26 Sek. · Englischer Kommentar und englische Texteinblendungen am Beispiel von YouTube.</p>
      <p><a href="${siteConfig.demoVideoUrl}">Demovideo öffnen</a></p>
    </div>
    <div class="demo-player">
      <video controls playsinline preload="none" width="720" height="1680"
        poster="/assets/demo/poster-en.jpg" aria-label="Anleitung zu Shorts Blocker Kids für Android"
        aria-describedby="demo-description">
        <source src="${siteConfig.demoVideoUrl}" type="video/mp4">
        <p>Ihr Browser unterstützt keine eingebetteten Videos. <a href="${siteConfig.demoVideoUrl}">Demovideo öffnen</a>.</p>
      </video>
    </div>
  </div>
</section>`;
}

function feedbackSection() {
  return `<section class="page-section section-alt" id="feedback">
  <div class="container feedback-empty">
    ${sectionEyebrow("Stimmen von Eltern")}
    <h2>Nach dem öffentlichen Test finden Sie hier Erfahrungsberichte von Eltern.</h2>
    <p>Wir veröffentlichen nur echte Rückmeldungen, für die uns die Zustimmung der Eltern vorliegt.</p>
  </div>
</section>`;
}

function faqSection() {
  return `<section class="page-section" id="faq">
  <div class="container">
    ${sectionEyebrow("FAQ")}
    <h2>Häufige Fragen</h2>
    <div class="faq-list">
      ${faqItems
        .map(
          (item) => `<details>
        <summary>${item.question}</summary>
        <p>${item.answer}</p>
      </details>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function finalCtaSection() {
  return `<section class="final-cta">
  <div class="container final-cta-inner">
    <div>
      ${sectionEyebrow("Demnächst bei Google Play")}
      <h2>Setzen Sie klare Grenzen für Kurzvideos.</h2>
      <p>Hier erfahren Sie, wann die App bei Google Play verfügbar ist. Bei Fragen zu Einrichtung, Datenschutz oder Abrechnung hilft Ihnen der Support.</p>
    </div>
    <div class="hero-actions">
      ${primaryCta("main", "de")}
      ${secondaryCta("Support kontaktieren", "/de/support")}
      ${secondaryCta("Datenschutz", "/de/privacy")}
    </div>
  </div>
</section>`;
}
