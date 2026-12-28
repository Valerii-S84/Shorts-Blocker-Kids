import {
  organizationStructuredData,
  pageLayout,
  sectionEyebrow,
} from "../../components.mjs";
import { siteConfig } from "../../config.mjs";

export function renderImpressumPage() {
  const body = `<section class="legal-hero">
  <div class="container narrow">
    ${sectionEyebrow("Юридична інформація")}
    <h1>Impressum</h1>
    <p class="lead">Відомості про видавця та контактні дані</p>
  </div>
</section>
<section class="legal-section">
  <div class="container narrow legal-copy">
    <h2>Відомості згідно з § 5 DDG</h2>
    <p>Valerii Serputko<br>
      c/o Autorenglück #78304<br>
      Albert-Einstein-Straße 47<br>
      02977 Hoyerswerda<br>
      Deutschland</p>

    <h2>Контакти</h2>
    <p>Електронна пошта: <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a></p>

    <h2>Особа, відповідальна за зміст згідно з § 18 Abs. 2 MStV</h2>
    <p>Valerii Serputko<br>
      c/o Autorenglück #78304<br>
      Albert-Einstein-Straße 47<br>
      02977 Hoyerswerda</p>
  </div>
</section>`;

  return pageLayout({
    title: "Відомості про видавця (Impressum)",
    description: "Юридична інформація та контакти видавця Shorts Blocker Kids.",
    path: "/uk/impressum",
    activePath: "/uk/impressum",
    body,
    jsonLd: organizationStructuredData("uk"),
  });
}
