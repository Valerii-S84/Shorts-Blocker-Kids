import { renderHomePage as renderGermanHomePage } from "./de/home.mjs";
import { renderPrivacyPage as renderGermanPrivacyPage } from "./de/privacy.mjs";
import { renderSupportPage as renderGermanSupportPage } from "./de/support.mjs";
import { renderTermsPage as renderGermanTermsPage } from "./de/terms.mjs";
import { renderImpressumPage as renderGermanImpressumPage } from "./de/impressum.mjs";
import { renderHomePage } from "./home.mjs";
import { renderPrivacyPage } from "./privacy.mjs";
import { renderSupportPage } from "./support.mjs";
import { renderTermsPage } from "./terms.mjs";
import { renderImpressumPage } from "./impressum.mjs";

import { renderHomePage as renderUkrainianHomePage } from "./uk/home.mjs";
import { renderPrivacyPage as renderUkrainianPrivacyPage } from "./uk/privacy.mjs";
import { renderSupportPage as renderUkrainianSupportPage } from "./uk/support.mjs";
import { renderTermsPage as renderUkrainianTermsPage } from "./uk/terms.mjs";
import { renderImpressumPage as renderUkrainianImpressumPage } from "./uk/impressum.mjs";

export const pages = [
  {
    route: "/",
    outputPath: "index.html",
    render: renderHomePage,
  },
  {
    route: "/privacy",
    outputPath: "privacy/index.html",
    render: renderPrivacyPage,
  },
  {
    route: "/support",
    outputPath: "support/index.html",
    render: renderSupportPage,
  },
  {
    route: "/terms",
    outputPath: "terms/index.html",
    render: renderTermsPage,
  },
  {
    route: "/impressum",
    outputPath: "impressum/index.html",
    render: renderImpressumPage,
  },
  {
    route: "/de",
    outputPath: "de/index.html",
    render: renderGermanHomePage,
  },
  {
    route: "/de/privacy",
    outputPath: "de/privacy/index.html",
    render: renderGermanPrivacyPage,
  },
  {
    route: "/de/support",
    outputPath: "de/support/index.html",
    render: renderGermanSupportPage,
  },
  {
    route: "/de/terms",
    outputPath: "de/terms/index.html",
    render: renderGermanTermsPage,
  },
  {
    route: "/de/impressum",
    outputPath: "de/impressum/index.html",
    render: renderGermanImpressumPage,
  },
  {
    route: "/uk",
    outputPath: "uk/index.html",
    render: renderUkrainianHomePage,
  },
  {
    route: "/uk/privacy",
    outputPath: "uk/privacy/index.html",
    render: renderUkrainianPrivacyPage,
  },
  {
    route: "/uk/support",
    outputPath: "uk/support/index.html",
    render: renderUkrainianSupportPage,
  },
  {
    route: "/uk/terms",
    outputPath: "uk/terms/index.html",
    render: renderUkrainianTermsPage,
  },
  {
    route: "/uk/impressum",
    outputPath: "uk/impressum/index.html",
    render: renderUkrainianImpressumPage,
  },
];
