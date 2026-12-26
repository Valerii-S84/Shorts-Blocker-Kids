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
    question: "Що блокує Shorts Blocker Kids?",
    answer:
      `Застосунок блокує стрічки коротких відео з нескінченною прокруткою, зокрема Shorts, Reels і стрічку TikTok. Якщо стрічку можна відрізнити від інших розділів застосунку, решта функцій залишається доступною.`,
  },
  {
    question: "Які застосунки підтримуються?",
    answer:
      `Shorts Blocker Kids підтримує YouTube Shorts, TikTok, Instagram Reels і Facebook Reels. Робота захисту залежить від версій цих застосунків та особливостей Android. Блокування діє лише для підтримуваних стрічок коротких відео.`,
  },
  {
    question: "Навіщо потрібен доступ до спеціальних можливостей?",
    answer:
      `В Android немає стандартного налаштування, яке дозволяло б розпізнавати Shorts, Reels чи подібні стрічки в інших застосунках. Завдяки цьому дозволу Shorts Blocker Kids розпізнає такі екрани безпосередньо на пристрої та показує екран блокування, коли захист увімкнено.`,
  },
  {
    question: "Чи читає застосунок приватні повідомлення?",
    answer:
      `Ні. Застосунок не призначений для читання приватних повідомлень, чатів, коментарів, імен облікових записів чи іншого особистого листування.`,
  },
  {
    question: "Чи стежить застосунок за моєю дитиною?",
    answer:
      `Ні. У застосунку немає облікових записів, реклами, аналітики й хмарної синхронізації. Він не збирає історію переглядів, назви відео, URL-адреси, повідомлення, аудіо, записи екрана, дані про місцеперебування, контакти чи історію браузера.`,
  },
  {
    question: "Чи може дитина вимкнути захист?",
    answer:
      `Android дозволяє користувачеві пристрою вимкнути службу спеціальних можливостей. Щоб змінити налаштування в Shorts Blocker Kids або тимчасово дозволити перегляд, потрібен батьківський PIN-код. Ознайомившись з окремим поясненням для батьків, ви також можете увімкнути захист від втручання через права адміністратора пристрою. Поки він діє, видалити застосунок складніше.`,
  },
  {
    question: "Чи потрібен інтернет?",
    answer:
      `Блокування працює локально на телефоні. Інтернет потрібен для оплати через Google Play Billing і перевірки підписки.`,
  },
  {
    question: "Як працює підписка?",
    answer:
      `Керувати підпискою можна буде через Google Play Billing. Сайт не збирає даних платіжних карток і не пропонує окремого способу оплати для застосунку, що поширюється через Google Play.`,
  },
  {
    question: "Як зв’язатися зі службою підтримки?",
    answer:
      `Якщо у вас є запитання про налаштування, оплату чи конфіденційність, напишіть на ${siteConfig.contactEmail}.`,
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
      "Shorts Blocker Kids допомагає батькам обмежити доступ дітей до нескінченних стрічок коротких відео в підтримуваних застосунках для Android.",
    path: "/uk",
    activePath: "/uk",
    body,
    jsonLd: [appStructuredData("uk"), faqStructuredData(faqItems)],
  });
}

function heroSection() {
  return `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <div class="hero-brandmark">
        <img src="/assets/app-icon.png" alt="Значок застосунку ${siteConfig.appName}" width="68" height="68">
        <span>${siteConfig.appName}</span>
      </div>
      ${sectionEyebrow("Батьківський контроль коротких відео на Android")}
      <h1>Допоможіть дитині зупинитися, коли стрічка відео нескінченна.</h1>
      <p class="lead">З ${siteConfig.appName} ви можете заблокувати Shorts, Reels, стрічку TikTok та інші підтримувані стрічки коротких відео на Android. Якщо стрічку можна розпізнати окремо, дитина й далі зможе користуватися рештою функцій застосунку.</p>
      <div class="hero-actions">
        ${primaryCta("main", "uk")}
        ${secondaryCta("Прочитати політику конфіденційності", "/uk/privacy")}
      </div>
      <div class="hero-note">
        ${statusBadge("Батьківський PIN-код")}
        ${statusBadge("Без реклами")}
        ${statusBadge("Без облікового запису")}
      </div>
    </div>
    ${appMockup()}
  </div>
</section>`;
}

function appMockup() {
  return `<div class="device-showcase" aria-label="Попередній перегляд застосунку Shorts Blocker Kids">
  <div class="phone-frame">
    <div class="phone-speaker"></div>
    <div class="mock-screen">
      <div class="mock-app-header">
        <img src="/assets/app-icon.png" alt="" width="34" height="34">
        <div>
          <strong>${siteConfig.appName}</strong>
          <span>Батьківський контроль</span>
        </div>
      </div>
      <section class="mock-card">
        <h2>Блокування коротких відео</h2>
        <div class="mock-row">
          <span>Блокування коротких відео</span>
          <strong>Увімкнено</strong>
        </div>
        <div class="mock-platform-list">
          <div><span>YouTube Shorts</span><strong>захищено</strong></div>
          <div><span>TikTok</span><strong>захищено</strong></div>
          <div><span>Instagram Reels</span><strong>захищено</strong></div>
          <div><span>Facebook Reels</span><strong>захищено</strong></div>
        </div>
        <div class="mock-row">
          <span>PIN-код</span>
          <strong>створено</strong>
        </div>
        <div class="mock-row">
          <span>Стан захисту</span>
          <strong>активний</strong>
        </div>
        <button type="button" class="mock-primary">Відкрити спеціальні можливості</button>
        <button type="button" class="mock-secondary">Політика конфіденційності</button>
      </section>
      <section class="mock-blocker">
        <strong>Коротке відео заблоковано</strong>
        <span>Щоб дозволити перегляд коротких відео або змінити налаштування захисту, введіть батьківський PIN-код.</span>
        <div class="mock-blocker-actions">
          <button type="button">На головний екран</button>
          <button type="button">Ввести PIN-код</button>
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
      ${sectionEyebrow("Проблема")}
      <h2>Стрічки Shorts, Reels і TikTok спонукають дітей гортати далі.</h2>
    </div>
    <div class="feature-grid three">
      <article class="feature-card">
        <h3>Нескінченні стрічки</h3>
        <p>У Shorts, Reels і TikTok одне відео одразу змінює інше. Дитина заходить на хвилинку й непомітно проводить за переглядом значно більше часу.</p>
      </article>
      <article class="feature-card">
        <h3>Важко зупинитися</h3>
        <p>Дітям часто простіше зупинитися, якщо межу встановлено до наступного гортання. Коли перегляд уже захопив, нагадування може не спрацювати.</p>
      </article>
      <article class="feature-card">
        <h3>Простий контроль для батьків</h3>
        <p>Батькам потрібен простий спосіб обмежити перегляд коротких відео без постійного нагляду за всім, що дитина робить у телефоні.</p>
      </article>
    </div>
  </div>
</section>`;
}

function solutionSection() {
  const items = [
    ["Блокуйте стрічки коротких відео", "Коли дитина відкриває Shorts, Reels, стрічку TikTok або подібний підтримуваний розділ, з’являється екран блокування."],
    ["Вибирайте, де діє захист", "У батьківському розділі можна вибрати застосунки й керувати захистом."],
    ["Захистіть налаштування PIN-кодом", "Змінювати налаштування й тимчасово дозволяти перегляд можна за допомогою батьківського PIN-коду."],
    ["Дозволяйте перегляд на певний час", "За потреби відкрийте доступ до коротких відео на обмежений час. Потім захист відновиться автоматично."],
  ];

  return `<section class="page-section section-alt" id="solution">
  <div class="container">
    ${sectionEyebrow("Рішення")}
    <h2>Обмежуйте перегляд коротких відео, не блокуючи весь телефон.</h2>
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
    ["Установіть застосунок", "Ми готуємося до випуску в Google Play. Після публікації ви зможете встановити застосунок звідти."],
    ["Створіть батьківський PIN-код", "Він знадобиться для зміни захищених налаштувань і тимчасового дозволу на перегляд."],
    ["Виберіть застосунки", "Увімкніть захист для YouTube Shorts, TikTok, Instagram Reels і Facebook Reels."],
    ["Надайте доступ до спеціальних можливостей", "Прочитайте пояснення щодо дозволу й увімкніть службу Shorts Blocker Kids Protection у налаштуваннях Android."],
    ["За бажанням увімкніть захист від втручання", "Ознайомтеся з окремим поясненням для батьків і надайте застосунку права адміністратора пристрою."],
    ["Захист починає діяти", "Коли дитина відкриє підтримувану стрічку коротких відео, з’явиться екран блокування із запитом батьківського PIN-коду."],
  ];

  return `<section class="page-section" id="how-it-works">
  <div class="container">
    ${sectionEyebrow("Як це працює")}
    <h2>Налаштуйте захист один раз, і далі він працюватиме автоматично.</h2>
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
        <span class="platform-status">Підтримується</span>
      </div>
      <p>Застосунок блокує стрічку коротких відео. Інші функції залишаються доступними, якщо їх можна відрізнити від стрічки.</p>
    </article>`,
    )
    .join("");

  return `<section class="page-section section-alt" id="supported-apps">
  <div class="container split-heading">
    <div>
      ${sectionEyebrow("Підтримувані платформи")}
      <h2>Які стрічки коротких відео можна заблокувати?</h2>
    </div>
    <p class="section-intro">На Android захист діє в підтримуваних стрічках і за можливості залишає доступ до інших розділів застосунку.</p>
  </div>
  <div class="container platform-grid">${supportedCards}</div>
</section>`;
}

function trustSection() {
  return `<section class="page-section" id="trust">
  <div class="container trust-grid">
    <div>
      ${sectionEyebrow("Конфіденційність і довіра")}
      <h2>Встановлюйте межі й бережіть приватність дитини.</h2>
      <p class="lead small-lead">Короткі відео блокуються безпосередньо на телефоні. Застосунок працює без облікових записів, реклами й аналітики та не збирає зайвих даних про дитину.</p>
      <div class="hero-actions">
        ${secondaryCta("Політика конфіденційності", "/uk/privacy")}
        ${secondaryCta("Підтримка", "/uk/support")}
      </div>
    </div>
    <div class="trust-list">
      <div><strong>Блокування на пристрої</strong><span>Застосунок розпізнає підтримувані екрани безпосередньо на телефоні й показує екран блокування, коли захист увімкнено.</span></div>
      <div><strong>Без реклами й облікового запису</strong><span>У застосунку немає рекламних чи аналітичних SDK, системи облікових записів і хмарної синхронізації.</span></div>
      <div><strong>Батьківський PIN-код</strong><span>Змінити налаштування й тимчасово дозволити перегляд можна лише за допомогою батьківського PIN-коду.</span></div>
      <div><strong>Оплата через Google Play</strong><span>Для оформлення підписок передбачено Google Play Billing.</span></div>
    </div>
  </div>
</section>`;
}

function demoSection() {
  return `<section class="page-section" id="demo">
  <div class="container video-grid">
    <div>
      ${sectionEyebrow("Демонстрація")}
      <h2>Подивіться, як працює Shorts Blocker Kids.</h2>
      <p>На прикладі Android показуємо, як налаштувати захист, надати доступ до спеціальних можливостей і заблокувати Shorts, зберігши можливість переглядати звичайні відео на YouTube.</p>
      <p id="demo-description" class="muted small">1 хв 26 с · Озвучення й написи на екрані англійською мовою. У відео показано приклад із YouTube.</p>
      <p><a href="${siteConfig.demoVideoUrl}">Відкрити демонстраційне відео</a></p>
    </div>
    <div class="demo-player">
      <video controls playsinline preload="none" width="720" height="1680"
        poster="/assets/demo/poster-en.jpg" aria-label="Демонстрація Shorts Blocker Kids на Android"
        aria-describedby="demo-description">
        <source src="${siteConfig.demoVideoUrl}" type="video/mp4">
        <p>Ваш браузер не підтримує вбудоване відео. <a href="${siteConfig.demoVideoUrl}">Відкрити демонстраційне відео</a>.</p>
      </video>
    </div>
  </div>
</section>`;
}

function feedbackSection() {
  return `<section class="page-section section-alt" id="feedback">
  <div class="container feedback-empty">
    ${sectionEyebrow("Відгуки батьків")}
    <h2>Відгуки батьків з’являться після відкритого тестування.</h2>
    <p>Ми публікуватимемо лише справжні відгуки за згодою батьків.</p>
  </div>
</section>`;
}

function faqSection() {
  return `<section class="page-section" id="faq">
  <div class="container">
    ${sectionEyebrow("Запитання й відповіді")}
    <h2>Поширені запитання</h2>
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
      ${sectionEyebrow("Готуємося до випуску в Google Play")}
      <h2>Встановіть чіткі межі для перегляду коротких відео.</h2>
      <p>Тут можна дізнатися про вихід застосунку в Google Play. Якщо маєте запитання про налаштування, конфіденційність чи оплату, зверніться до служби підтримки.</p>
    </div>
    <div class="hero-actions">
      ${primaryCta("main", "uk")}
      ${secondaryCta("Зв’язатися з підтримкою", "/uk/support")}
      ${secondaryCta("Конфіденційність", "/uk/privacy")}
    </div>
  </div>
</section>`;
}
