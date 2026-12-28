import {
  organizationStructuredData,
  pageLayout,
  sectionEyebrow,
} from "../components.mjs";
import { siteConfig } from "../config.mjs";

export function renderImpressumPage() {
  const body = `<section class="legal-hero" lang="de">
  <div class="container narrow">
    ${sectionEyebrow("Impressum")}
    <h1>Impressum</h1>
    <p class="lead">Legal Notice / Impressum</p>
  </div>
</section>
<section class="legal-section" lang="de">
  <div class="container narrow legal-copy">
    <h2>Angaben gemäß § 5 DDG</h2>
    <p>Valerii Serputko<br>
      c/o Autorenglück #78304<br>
      Albert-Einstein-Straße 47<br>
      02977 Hoyerswerda<br>
      Deutschland</p>

    <h2>Kontakt</h2>
    <p>E-Mail: <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a></p>

    <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
    <p>Valerii Serputko<br>
      c/o Autorenglück #78304<br>
      Albert-Einstein-Straße 47<br>
      02977 Hoyerswerda</p>
  </div>
</section>`;

  return pageLayout({
    title: "Impressum",
    description: "Legal Notice / Impressum für Shorts Blocker Kids.",
    path: "/impressum",
    activePath: "/impressum",
    body,
    jsonLd: organizationStructuredData(),
  });
}
