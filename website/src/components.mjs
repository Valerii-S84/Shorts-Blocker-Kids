import { installCta, siteConfig } from "./config.mjs";

const languages = {
  en: {
    home: "Home", privacy: "Privacy", support: "Support", terms: "Terms",
    nav: "Primary navigation", language: "Language", website: "Website",
    publisher: "Publisher", contact: "Contact", install: "Install",
    installNote: "Google Play is the intended production install path.",
  },
  uk: {
    home: "Головна", privacy: "Конфіденційність", support: "Підтримка", terms: "Умови",
    nav: "Основна навігація", language: "Мова", website: "Сайт",
    publisher: "Видавець", contact: "Контакт", install: "Встановлення",
    installNote: "Встановлення застосунку заплановано через Google Play.",
    comingSoon: "Незабаром у Google Play",
  },
  de: {
    home: "Startseite", privacy: "Datenschutz", support: "Support", terms: "Nutzungsbedingungen",
    nav: "Hauptnavigation", language: "Sprache", website: "Website",
    publisher: "Anbieter", contact: "Kontakt", install: "Installation",
    installNote: "Die App wird über Google Play erhältlich sein.",
    comingSoon: "Bald bei Google Play",
  },
};

function localizedPath(path, lang) {
  const base = path.replace(/^\/(uk|de)(?=\/|$)/, "") || "/";
  if (lang === "en") return base;
  return base === "/" ? `/${lang}` : `/${lang}${base}`;
}

function alternateLinks(path) {
  return [...Object.keys(languages), "x-default"]
    .map((lang) => {
      const route = localizedPath(path, lang === "x-default" ? "en" : lang);
      return `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(pageUrl(route))}">`;
    })
    .join("\n    ");
}

function languageSwitcher(path, lang) {
  const links = Object.keys(languages).map((code) => {
    const current = lang === code ? ' aria-current="page"' : "";
    return `<a href="${localizedPath(path, code)}" hreflang="${code}" lang="${code}"${current}>${code.toUpperCase()}</a>`;
  });
  return `<nav class="language-switcher" aria-label="${languages[lang].language}">${links.join(' <span aria-hidden="true">|</span> ')}</nav>`;
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function pageUrl(path) {
  if (path === "/") {
    return siteConfig.canonicalDomain;
  }
  return `${siteConfig.canonicalDomain}${path}`;
}

export function pageLayout({ title, description, path, activePath, body, jsonLd }) {
  const lang = path.match(/^\/(uk|de)(?=\/|$)/)?.[1] ?? "en";
  const canonical = pageUrl(path);
  const pageTitle =
    title === siteConfig.appName ? title : `${title} | ${siteConfig.appName}`;
  const structuredData = jsonLd ? jsonScript(jsonLd) : "";

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <link rel="canonical" href="${escapeHtml(canonical)}">
    ${alternateLinks(path)}
    <meta name="robots" content="index,follow">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escapeHtml(pageTitle)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${escapeHtml(canonical)}">
    <meta property="og:site_name" content="${escapeHtml(siteConfig.appName)}">
    <meta property="og:image" content="${escapeHtml(siteConfig.canonicalDomain)}/assets/app-icon.png">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="theme-color" content="#1f6f54">
    <link rel="icon" type="image/png" href="/favicon.png">
    <link rel="apple-touch-icon" href="/assets/app-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="stylesheet" href="/assets/styles.css">
    ${structuredData}
    <script defer src="https://stats.deutschmit.de/script.js" data-website-id="4ff07abe-2e09-47e5-8680-87d52fb48cd1"></script>
  </head>
  <body>
    ${siteHeader(activePath, lang)}
    <main>
      ${body}
    </main>
    ${siteFooter(lang)}
    <script src="/assets/site.js" defer></script>
  </body>
</html>
`;
}

export function siteHeader(activePath, lang = "en") {
  const labels = languages[lang];
  const links = ["home", "privacy", "support", "terms"]
    .map((key) => {
      const href = localizedPath(key === "home" ? "/" : `/${key}`, lang);
      const current = href === activePath ? ' aria-current="page"' : "";
      return `<a href="${href}"${current}>${labels[key]}</a>`;
    })
    .join("");

  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${localizedPath("/", lang)}" aria-label="${escapeHtml(siteConfig.appName)} ${labels.home}">
      <img src="/assets/app-icon.png" alt="" width="40" height="40">
      <span>${escapeHtml(siteConfig.appName)}</span>
    </a>
    <nav class="site-nav" aria-label="${labels.nav}">
      ${links}
    </nav>
    ${languageSwitcher(activePath, lang)}
  </div>
</header>`;
}

export function siteFooter(lang = "en") {
  const labels = languages[lang];
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <a class="brand footer-brand" href="${localizedPath("/", lang)}" aria-label="${escapeHtml(siteConfig.appName)} ${labels.home}">
        <img src="/assets/app-icon.png" alt="" width="36" height="36">
        <span>${escapeHtml(siteConfig.appName)}</span>
      </a>
      <p class="muted">${labels.publisher}: ${escapeHtml(siteConfig.publisher)}</p>
      <p class="muted">${labels.contact}: <a href="mailto:${escapeHtml(siteConfig.contactEmail)}">${escapeHtml(siteConfig.contactEmail)}</a></p>
    </div>
    <div>
      <h2>${labels.website}</h2>
      <a href="${localizedPath("/privacy", lang)}">${labels.privacy}</a>
      <a href="${localizedPath("/support", lang)}">${labels.support}</a>
      <a href="${localizedPath("/terms", lang)}">${labels.terms}</a>
      <a href="${localizedPath("/impressum", lang)}">Impressum</a>
    </div>
    <div>
      <h2>${labels.install}</h2>
      ${primaryCta("footer", lang)}
      <p class="muted small">${labels.installNote}</p>
    </div>
  </div>
</footer>`;
}

export function primaryCta(context = "main", lang = "en") {
  const cta = installCta();
  const className = context === "footer" ? "button button-secondary" : "button button-primary";
  if (cta.disabled) {
    return `<span class="${className} is-disabled" aria-disabled="true">${escapeHtml(languages[lang].comingSoon ?? cta.label)}</span>`;
  }
  return `<a class="${className}" href="${escapeHtml(cta.href)}" rel="noopener">${escapeHtml(cta.label)}</a>`;
}

export function secondaryCta(label, href) {
  return `<a class="button button-ghost" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}

export function sectionEyebrow(text) {
  return `<p class="eyebrow">${escapeHtml(text)}</p>`;
}

export function statusBadge(text) {
  return `<span class="status-badge">${escapeHtml(text)}</span>`;
}

export function appStructuredData(lang = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.appName,
    applicationCategory: "ParentingApplication",
    operatingSystem: "Android",
    publisher: {
      "@type": "Person",
      name: siteConfig.publisher,
    },
    url: pageUrl(localizedPath("/", lang)),
    privacyPolicy: pageUrl(localizedPath("/privacy", lang)),
  };
}

export function organizationStructuredData(lang = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.publisher,
    url: pageUrl(localizedPath("/", lang)),
    email: siteConfig.contactEmail,
  };
}

export function faqStructuredData(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function jsonScript(data) {
  const json = JSON.stringify(data).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}
