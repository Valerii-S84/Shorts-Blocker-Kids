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
    ${sectionEyebrow("Підтримка")}
    <h1>Підтримка</h1>
    <p class="lead">Допомога з налаштуванням ${siteConfig.appName}, доступом до спеціальних можливостей, оплатою, поширеними проблемами й питаннями конфіденційності.</p>
    <p><a class="button button-primary" href="mailto:${siteConfig.contactEmail}">Написати до служби підтримки</a></p>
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
    title: "Підтримка",
    description:
      "Допомога з налаштуванням Shorts Blocker Kids, дозволами спеціальних можливостей, оплатою та питаннями конфіденційності.",
    path: "/uk/support",
    activePath: "/uk/support",
    body,
    jsonLd: organizationStructuredData("uk"),
  });
}

function contactCard() {
  return `<article class="feature-card support-card">
  <h2>Контакти</h2>
  <p>Електронна пошта: <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a></p>
  <p>Вкажіть модель пристрою, версію Android і версію застосунку, якщо вона відображається. Опишіть, що ви намагалися зробити й що відбулося.</p>
</article>`;
}

function setupCard() {
  return `<article class="feature-card support-card">
  <h2>Як налаштувати застосунок</h2>
  <ol>
    <li>Коли ${siteConfig.appName} стане доступним у Google Play, установіть його звідти.</li>
    <li>Відкрийте застосунок і створіть батьківський PIN-код.</li>
    <li>Виберіть, у яких застосунках діятиме захист: YouTube, TikTok, Instagram або Facebook.</li>
    <li>Прочитайте пояснення щодо доступу до спеціальних можливостей.</li>
    <li>У налаштуваннях Android відкрийте розділ «Спеціальні можливості» й увімкніть службу Shorts Blocker Kids Protection.</li>
    <li>Поверніться до застосунку й переконайтеся, що захист увімкнено.</li>
    <li>За бажанням прочитайте окреме пояснення й увімкніть захист від втручання за допомогою прав адміністратора пристрою.</li>
  </ol>
</article>`;
}

function accessibilityCard() {
  return `<article class="feature-card support-card">
  <h2>Доступ до спеціальних можливостей</h2>
  <p>Застосунку потрібен доступ до спеціальних можливостей Android, щоб розпізнавати підтримувані стрічки коротких відео на пристрої й показувати екран блокування.</p>
  <p>Якщо блокування перестало працювати, перевірте, чи ввімкнено службу й захист і чи не обмежують налаштування енергозбереження роботу застосунку.</p>
</article>`;
}

function billingCard() {
  return `<article class="feature-card support-card">
  <h2>Оплата й підписки</h2>
  <p>Для оформлення підписок передбачено Google Play Billing. Сайт не збирає даних платіжних карток і не пропонує окремого способу оплати для застосунку, що поширюється через Google Play.</p>
  <p>Щоб скасувати чи змінити підписку або подати запит на повернення коштів, скористайтеся відповідними функціями Google Play.</p>
</article>`;
}

function commonIssuesCard() {
  return `<article class="feature-card support-card">
  <h2>Поширені проблеми</h2>
  <h3>Екран блокування не з’являється</h3>
  <p>Перевірте, чи ввімкнено захист, чи надано доступ до спеціальних можливостей, чи завершено батьківське налаштування та чи підтримується застосунок, яким ви користуєтеся.</p>
  <h3>Блокуються звичайні відео</h3>
  <p>Повідомте службі підтримки назву застосунку й відомості про пристрій, опишіть, що бачите на екрані. Не надсилайте приватного листування, даних облікового запису чи відомостей про дитину.</p>
  <h3>Застосунок не приймає PIN-код</h3>
  <p>Переконайтеся, що вводите правильний батьківський PIN-код. Після кількох невдалих спроб введення коду може тимчасово заблокуватися.</p>
</article>`;
}

function privacyCard() {
  return `<article class="feature-card support-card">
  <h2>Запитання про конфіденційність</h2>
  <p>Якщо у вас є запитання щодо конфіденційності або ви хочете отримати дані про право доступу за підпискою, напишіть на <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a>.</p>
  <p>${secondaryCta("Прочитати політику конфіденційності", "/uk/privacy")}</p>
</article>`;
}
