import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";

const CAL = "https://calendly.com/anna-saienko/jobeq";
const A = "/jobeq/";
const S = "/jobeq/svg/";
const BTN = "Записатись на тестування та консультацію";

export const Route = createFileRoute("/open-the-code")({
  head: () => ({
    meta: [
      { title: "JobEQ Professional Assessment: розкрийте код свого професійного потенціалу" },
      {
        name: "description",
        content:
          "JobEQ — міжнародна система кар’єрної діагностики (IWAM + VSQ). Тестування та 90-хвилинна консультація з сертифікованим профайлером Анною Саєнко.",
      },
      { property: "og:title", content: "JobEQ Professional Assessment" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Page,
});

const STATS: [string, string][] = [
  ["48", "різних параметрів того, як ваш мозок обробляє інформацію та приймає рішення"],
  ["40 +", "сторінок персонального аналізу з конкретними рекомендаціями"],
  ["500 +", "годин моєї практики з професіоналами, які шукали відповіді на ті самі питання"],
  ["20 +", "років когнітивних досліджень, на яких базується методологія JobEQ"],
];

const HERE: [string, string][] = [
  [
    "Формально все добре: стабільна робота, непогана зарплата,",
    "але вранці важко змусити себе відкрити ноутбук. Щось принципово не те, але що саме - незрозуміло",
  ],
  [
    "Або маєте кілька опцій на столі, але паралізує вибір.",
    "Змінити сферу чи залишитись у своїй галузі? Найм чи своя справа? Керівна роль чи експертна?",
  ],
  [
    "Можливо, вже пару разів змінювали роботу, а відчуття те саме.",
    "Наче є якийсь невидимий патерн, за яким ви живете",
  ],
];

const IWAM = [
  "Природні мотиватори та стиль мислення в робочому контексті",
  "Особливості прийняття рішень та обробки інформації",
  "Комунікативні переваги та підходи до завдань",
  "Прогноз поведінки на різних посадах (адміністративна, клієнтська робота, керівництво)",
  "Оптимальні робочі умови для максимальної ефективності",
];
const VSQ = [
  "Систему глибинних цінностей та рейтинг їх важливості",
  "Як ви бачите світ та взаємодієте з різними культурами",
  "Що мотивує вас у прийнятті життєвих рішень",
  "Відповідність корпоративним цінностям організацій",
];

const WHY: { n: string; h: string; t: string; v: string }[] = [
  {
    n: "01",
    h: "Міжнародно визнана методика:",
    t: "JobQ застосовується у Європі, США та Азії. Серед клієнтів JobEQ — компанії зі списку Fortune 500, провідні HR-агентства Європи та США. Інструмент застосовують для найму, розвитку талантів, формування команд.",
    v: "map",
  },
  {
    n: "02",
    h: "Наукова основа:",
    t: "більше 20 років когнітивних досліджень — психологія мотивації, NLP та сучасні підходи talent management лягли в основу інструменту, розробленого бельгійським експертом Патріком Мерлеведом. Опитувальники створені у 2001 році і постійно оновлюються",
    v: "brain",
  },
  {
    n: "03",
    h: "Перевірена валідність:",
    t: "точність результатів досягає 90–100%, методика відповідає міжнародним науковим та етичним стандартам, зокрема стандартам American Psychological Association",
    v: "radar",
  },
  {
    n: "04",
    h: "Глибина аналізу:",
    t: "48 патернів мислення та мотивації + аналіз ваших цінностей створюють повну картину професійного профілю",
    v: "chart",
  },
];

const GET: [string, string][] = [
  ["Детальний аналіз сильних сторін і зон росту", "оцінюєте свої мотиватори, стиль мислення та прийняття рішень"],
  ["40+ сторінок детального оцифрованого звіту", "конкретні рекомендації, а не загальні фрази"],
  ["90-хвилинна консультація з сертифікованим профайлером", "розбір результатів та побудова стратегії саме для вас"],
];

const FOR_YOU: { h: string; icon: string; items: string[] }[] = [
  {
    h: "Ви шукаєте ясність у кар'єрі:",
    icon: "b7_1.svg",
    items: [
      "Хочете зрозуміти, де зараз перебуваєте професійно і куди рухатись далі",
      "Потребуєте визначитись зі сферою, де маєте найбільший потенціал",
      "Не знаєте, яку професію обрати або змінити напрямок діяльності",
    ],
  },
  {
    h: "Прагнете максимально використати свої переваги:",
    icon: "b7_5.svg",
    items: [
      "Бажаєте зосередитись на сильних сторонах для швидших результатів",
      "Хочете зрозуміти свої справжні мотиватори та драйвери",
      "Шукаєте оптимальні ролі, команди та корпоративну культуру",
    ],
  },
  {
    h: "Хочете уникнути професійного вигорання:",
    icon: "b7_4.svg",
    items: [
      "Потребуєте виявити тригери виснаження та способи їх контролю",
      "Прагнете будувати роботу на тому, що вас справді надихає",
    ],
  },
  {
    h: "Стоїте перед важливими рішеннями:",
    icon: "b7_12.svg",
    items: [
      "Сумніваєтесь, чи час змінювати роботу або йти на підвищення",
      "Розглядаєте підприємництво vs найм",
      "Плануєте релокацію та хочете порівняти себе з місцевими фахівцями",
      "Зростаєте як лідер і потребуєте нових інструментів",
    ],
  },
  {
    h: "Зіштовхнулись із кар'єрними викликами:",
    icon: "b7_15.svg",
    items: [
      "Ваша робота не приносить бажаного доходу або задоволення",
      "Вперлись у кар'єрну стелю та шукаєте шляхи подолання",
    ],
  },
];

const STEPS: { n: string; h: string; sub: string; t: string; ill: string }[] = [
  {
    n: "Крок 1",
    h: "Тестування",
    sub: "(40-60 хвилин самостійно)",
    t: "Надсилаю вам доступ до двох онлайн-опитувальників, які проходите у зручний для себе час",
    ill: "b8_1.svg",
  },
  {
    n: "Крок 2",
    h: "Додаткові питання для глибшого розуміння",
    sub: "(15-20 хвилин)",
    t: "Після того, як ви пройшли тестування, я надсилаю вам опитувальник із питаннями про ваш робочий досвід. Навіщо це потрібно: щоб на нашій зустрічі ми не витрачали час на збір базової інформації, а одразу занурились у розбір та побудову стратегії. Я ретельно готуюсь до кожної сесії, поєднуючи результати тестів з контекстом вашого реального досвіду",
    ill: "b8_4.svg",
  },
  {
    n: "Крок 3",
    h: "Розбір результатів + консультація",
    sub: "(90 хвилин)",
    t: "Детально розбираємо звіт JobEQ, даю відповіді на ваші запитання та формую ще один додатковий звіт, враховуючи ваш професійний бекграунд, результати тесту та ваші кар'єрні цілі",
    ill: "b8_5.svg",
  },
];

const OWNERS = [
  "Підбір людей, які думають у напрямку ваших цілей",
  "Виявлення потенційних лідерів серед існуючої команди",
  "Зменшення витрат на адаптацію через розуміння мотивації",
  "Побудова культури на основі реальних цінностей людей",
  "Стратегічні кадрові рішення замість інтуїтивних",
];
const TEAMS = [
  "Розуміння, як кожен учасник приймає рішення",
  "Передбачення конфліктів до їх виникнення",
  "Оптимальний розподіл завдань за типами мислення",
  "Створення умов, де кожен працює в своїй силі",
  "Команда знає свої драйвери і може керувати ефективністю",
];

const REVIEWS: { name: string; av: string; text: string }[] = [
  {
    name: "Інна Бєлікова",
    av: "",
    text: "Анно, добрий вечір! Ще раз хочу подякувати Вам за сесію, яку Ви провели для мене. Це було настільки глибинно, що я аж не очікувала. Цей тест хоча спочатку і здається дуже дивним і замороченим, але він дійсно відкриває очі тобі на те ким ти є. В той момент коли я була досить розгублена, цей тест підсвітив мої якості, а Ви допомогли дуже доступно розставити все на свої місця в моїй голові. Я знаю куди мені тепер рухатись - і це саме те, що мені було потрібно! Неймовірно дякую за Ваш професіоналізм і глибину ❤️\nP.S. А ще цей тест дав мені такі інсайти, над якими я ще довго буду рефлексувати 😁",
  },
  {
    name: "Люша",
    av: "av1.webp",
    text: "Нарешті я дійшла до того, щоб написати відгук. Цей тест для мене був про: дозволити собі прийняти правду. Я виросла з поточної ролі, але мені було важко в цьому признатись, в першу чергу собі, бо це значить:\n- пора змін\n- страх невідомого\n- розгубленість, чи правильно я розумію куди я хочу рости далі?\nТест показав наочно і підсвітив:\n- сильні сторони на які опиратись в кар’єрному шляху, щоб не вигорати\n- чому мені не ок поточна роль, і чому я не справляюсь з якоюсь частиною задач - мені просто це не ок, це моя слабка зона, і змінити фокус на сильні\nКонсультація ж допомогла сформувати роадмапу з початкової точки в декілька схожих варіантах розвитку. Мені не зразу все вляглось, тому потрібна була пауза щоб прожувати і прийняти, а далі почати діяти. Це інструмент. Варто зрозуміти, що він не є рішенням, але він є лопатою з якою можна далі копати глибше.",
  },
  {
    name: "Ірина Шевчук",
    av: "av2.webp",
    text: "Анно, хочу щиро подякувати за глибоку та змістовну консультацію! Коли проходила тестування й очікувала на нашу зустріч, навіть не уявляла, що отримаю стільки інсайтів — багато з них наче були «на поверхні», але я їх не помічала.\nОкрім самої консультації, я отримала ще й дуже конкретні практичні поради.\nДякую! Почуваюся натхненною, мотивованою і з чітким планом рухатися вперед 🔥😎\nКоли знову зайду в кут - прийду на консультацію 😊",
  },
  {
    name: "Катерина",
    av: "av3.webp",
    text: "Аню, вітаю!\nПісля нашої консультації я трохи походила, усе переосмислила, і хочу поділитися враженнями.\nМене дуже надихнула ця зустріч, вона допомогла краще зрозуміти себе, прийняти ті сторони, які раніше не хотіла помічати, і побачити в них силу, навіть якщо вони не завжди «популярні».\nТести відкрили для мене, у чому я справді сильна, і показали, над чим ще можна попрацювати, щоб рухатися до бажаної точки. Коли зараз думаю про свою кар’єру, можу зосередитися на тому, що мені вже добре вдається, замість намагань дотягнути те, чого поки не маю. Стало значно ясніше, що мені справді подобається, а що - ні.\nЯ дуже вдячна за консультацію. Завдяки їй маю чітке бачення й конкретний план дій. Я в захваті! ☺️",
  },
  {
    name: "Оксана",
    av: "av4.webp",
    text: "Аня, вітаю!\nЩиро дякую за консультацію — усе було надзвичайно цікаво й корисно. Файл отримала 😊\nВідгук про iWAM та VSQ\nЯ вже понад рік мріяла потрапити на приватну консультацію до Анни — і дуже рада, що нарешті це здійснилося саме у поєднанні з тестами iWAM та VSQ. Вони допомогли мені краще зрозуміти свої сильні сторони, унікальні поєднання навичок, мотивацій і напрямки, у яких варто розвиватися.\nКонсультація була зрозумілою, структурованою й поданою простою, доступною мовою, із чіткими та практичними рекомендаціями. Після неї з’явилася впевненість і натхнення рухатися далі.\nАнна — справжній професіонал своєї справи! Рекомендую всім, хто хоче глибше пізнати себе й визначити свій професійний вектор!",
  },
];

const FAQ: [string, string][] = [
  [
    "Чим JobEQ відрізняється від MBTI, Enneagram та інших тестів?",
    "Більшість популярних тестів розподіляють людей за типами. JobEQ аналізує конкретні параметри вашого мислення та мотивації. Ви отримуєте не «тип X», а детальний опис того, як саме працює ваш мозок у робочих ситуаціях",
  ],
  [
    "Чи можна пройти JobEQ без зустрічей, просто отримати звіт?",
    "Технічно можна, але це втрачає сенс. Звіт написаний науковою мовою, без інтерпретації сертифікованого профайлера ви не зможете правильно його застосувати. Цінність не в самому звіті, а в розумінні, що з ним робити саме у твоїй ситуації",
  ],
  ["Скільки часу займе весь процес?", "Від заявки до фінальної стратегічної сесії зазвичай проходить 1-3 тижні"],
  [
    "Чи гарантовано, що після JobEQ я знайду роботу/зроблю правильний вибір?",
    "JobEQ дає вам інструменти для усвідомлених рішень, але не приймає рішення за вас. Ви отримаєте розуміння себе та конкретну стратегію, але виконувати її доведеться самостійно",
  ],
  ["Чи потрібно готуватись до тестування?", "Жодної підготовки. Просто відповідайте на питання. Там немає правильних чи неправильних відповідей"],
  [
    "Що якщо результати мені не сподобаються?",
    "JobEQ показує, які ви є, а не які ви хочете бути. Іноді результати можуть бути несподіваними, але саме в цьому їхня цінність. Моя задача — допомогти побачити це як ресурс, а не як вирок",
  ],
];

const CHART_LABELS: [string, string][] = [
  ["115", "Спільна відповідальність"],
  ["133", "Асертивність"],
  ["132", "Ініціювання"],
  ["88", "Індивідуальні мотиви"],
  ["79", "Толерантність"],
];

function Cta({ className = "" }: { className?: string }) {
  return (
    <a className={"jq-btn " + className} href={CAL} target="_blank" rel="noreferrer">
      {BTN}
    </a>
  );
}

function Dot() {
  return <span className="jq-dot" aria-hidden="true" />;
}

function Cards({ items, dark }: { items: string[]; dark?: boolean }) {
  const pos = ["c1", "c2", "c3", "c4", "c5"];
  return (
    <div className={"jq-zig" + (dark ? " is-dark" : "")}>
      <svg className="jq-zig-lines" viewBox="0 0 1720 930" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="681,144 982,472 1413,144 1711,458 1337,787" />
      </svg>
      {items.map((t, i) => (
        <div key={t} className={"jq-zig-card " + pos[i]}>
          <p>{t}</p>
          <span className="jq-zig-dot" />
        </div>
      ))}
    </div>
  );
}

function Page() {
  const [open, setOpen] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const slide = (d: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: d * Math.min(el.clientWidth * 0.6, 700), behavior: "smooth" });
  };

  return (
    <div className="jq" id="main-content">
      {/* HEADER */}
      <header className="jq-header">
        <a href="/" className="jq-logo" aria-label="Anna Saienko">
          <img src={A + "logo.webp"} alt="Anna Saienko" />
        </a>
        <nav className={"jq-nav" + (menu ? " is-open" : "")}>
          <a href="#jq-what" onClick={() => setMenu(false)}>що таке jobeq?</a>
          <a href="#jq-how" onClick={() => setMenu(false)}>як ми працюємо?</a>
          <a href="#jq-reviews" onClick={() => setMenu(false)}>відгуки</a>
        </nav>
        <a className="jq-head-btn" href={CAL} target="_blank" rel="noreferrer">
          Записатись на тестування
        </a>
        <button className="jq-burger" aria-label="Меню" onClick={() => setMenu(!menu)}>
          <i /><i /><i />
        </button>
      </header>

      {/* HERO */}
      <section className="jq-hero">
        <img className="jq-hero-photo" src={A + "hero.webp"} alt="" />
        <div className="jq-hero-shade" />
        <h1 className="jq-h1 jq-h1-a">розкрийте<br />код свого</h1>
        <p className="jq-hero-text">
          <span className="jq-tag">JobEQ PROFESSIONAL ASSESSMENT</span>{" "}
          показує, як саме працює ваш мозок: які задачі вам природно даються, що вас справді мотивує, у якому середовищі ви розквітаєте. Розуміння себе не гарантує успіх, але точно знижує кількість років, витрачених не на те
        </p>
        <h1 className="jq-h1 jq-h1-b" aria-hidden="true">професійного<br />потенціалу</h1>
        <div className="jq-hero-btns">
          <a href="#jq-here">для себе</a>
          <a href="#jq-owners">для власників бізнесу</a>
          <a href="#jq-teams">для команд</a>
        </div>
      </section>

      {/* STATS */}
      <section className="jq-stats">
        {STATS.map(([n, t]) => (
          <div key={n} className="jq-stat">
            <b>{n}</b>
            <p>{t}</p>
          </div>
        ))}
      </section>

      {/* HERE */}
      <section className="jq-here" id="jq-here">
        <h2 className="jq-h2">
          <Dot />
          Можливо, ви зараз тут
        </h2>
        <div className="jq-tickets">
          {HERE.map(([a, b], i) => (
            <div key={i} className="jq-ticket">
              <p>
                {a} <em>{b}</em>
              </p>
              <span>{"0" + (i + 1) + "/"}</span>
            </div>
          ))}
        </div>
        <p className="jq-here-foot">
          JobEQ дає відповіді на ці питання через розуміння того,
          <br />
          <b>як влаштований саме ваш мозок</b>
        </p>
      </section>

      {/* WHAT */}
      <section className="jq-what" id="jq-what">
        <div className="jq-noise" />
        <h2 className="jq-h2 jq-what-title">Що таке JobEQ?</h2>
        <p className="jq-what-lead">
          JobEQ – це міжнародна система інструментальної кар’єрної діагностики, що відповідає сучасним науковим та етичним стандартам, зокрема стандартам American Psychological Association. Методика пропонує два наукові інструменти:
        </p>

        <div className="jq-tests">
          <article className="jq-test jq-test-a">
            <h3>IWAM тест</h3>
            <p className="jq-test-sub">(Inventory of Work Attitude and Motivation):</p>
            <p className="jq-test-desc">Оцінює 48 метапрограм профілю людини. Складається з 40 питань, тестування займає 25-45 хвилин</p>
            <i className="jq-test-line" />
            <p className="jq-test-lead">Розкриває "як ви працюєте":</p>
            <ul>
              {IWAM.map((t) => (
                <li key={t}>
                  <img src={S + "b4_1.svg"} alt="" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
          <img className="jq-plus" src={S + "b4_5.svg"} alt="+" />
          <article className="jq-test jq-test-b">
            <h3>VSQ тест</h3>
            <p className="jq-test-sub">(Values Systems Questionnaire):</p>
            <p className="jq-test-desc">Вимірює 8 рівнів системи цінностей за спіральною динамікою + 10 соціальних паттернів</p>
            <i className="jq-test-line" />
            <p className="jq-test-lead">показує "що для вас важливо":</p>
            <ul>
              {VSQ.map((t) => (
                <li key={t}>
                  <img src={S + "b4_1.svg"} alt="" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
          <img className="jq-eq" src={S + "b4_4.svg"} alt="=" />
        </div>

        <div className="jq-code">
          <p className="jq-code-title">Разом вони дають:</p>
          <span className="jq-code-vert">professional code</span>
          <img className="jq-barcode" src={S + "b4_6.svg"} alt="" />
          <i className="jq-code-vline" />
          <div className="jq-code-hl1">
            <span>Точне розуміння не лише</span> <strong>ЩО</strong> <span>ви вмієте робити, а</span>
          </div>
          <div className="jq-code-hl2">як і навіщо</div>
          <p className="jq-code-text">
            — ваш унікальний професійний код, який допомагає знайти роботу, яка вам найбільше підходить, та будувати кар'єру відповідно до ваших справжніх потреб і цінностей
          </p>
          <div className="jq-code-co">
            <p>
              <b>JobEQ</b> в різних країнах та за різними запитами використовують міжнародні гіганти такі, як:
            </p>
            <div className="jq-logos">
              {[1, 2, 3, 4, 5].map((i) => (
                <img key={i} src={A + "co" + i + ".webp"} alt="" />
              ))}
              <span>та інші</span>
            </div>
          </div>
        </div>
        <Cta className="jq-what-btn" />
      </section>

      {/* WHY */}
      <section className="jq-why">
        <h2 className="jq-h2 jq-center">
          Чому JobQ вартий вашої уваги
          <img className="jq-brush" src={S + "b5_1.svg"} alt="" />
        </h2>
        <div className="jq-why-list">
          {WHY.map((w) => (
            <div key={w.n} className="jq-why-row">
              <div className="jq-why-txt">
                <span className="jq-why-n">{w.n}</span>
                <h3>{w.h}</h3>
                <p>{w.t}</p>
              </div>
              <div className={"jq-why-vis v-" + w.v}>
                {w.v === "map" && <img src={S + "b5_3.svg"} alt="" />}
                {w.v === "brain" && (
                  <>
                    <img className="g" src={S + "b5_2.svg"} alt="" />
                    <img className="r" src={S + "b5_8.svg"} alt="" />
                  </>
                )}
                {w.v === "radar" && (
                  <>
                    <b>90-100%</b>
                    <img src={S + "b5_6.svg"} alt="" />
                  </>
                )}
                {w.v === "chart" && (
                  <>
                    <img className="z" src={S + "b5_10.svg"} alt="" />
                    <ul>
                      {CHART_LABELS.map(([n, t]) => (
                        <li key={n}>
                          <i>( {n} )</i> {t}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GET */}
      <section className="jq-get">
        <h2 className="jq-h2 jq-center">
          що ви отримаєте
          <img className="jq-brush" src={S + "b5_1.svg"} alt="" />
        </h2>
        <div className="jq-get-cards">
          {GET.map(([h, t]) => (
            <div key={h} className="jq-get-card">
              <Dot />
              <h3>{h}</h3>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICE */}
      <section className="jq-price">
        <div className="jq-price-txt">
          <h2 className="jq-h2">
            <Dot />
            Вартість
            <br />
            JobEQ асесменту 250 €
          </h2>
          <p>Це інвестиція у професійну ясність, яка дозволяє приймати рішення не інтуїтивно, а на основі даних</p>
          <Cta className="jq-btn-white" />
        </div>
        <img className="jq-price-a" src={A + "card-a.webp"} alt="" />
        <img className="jq-price-b" src={A + "card-b.webp"} alt="" />
      </section>

      {/* FOR YOU */}
      <section className="jq-foryou">
        <h2 className="jq-h2 jq-center">
          JobEQ тестування для вас якщо:
        </h2>
        <div className="jq-fy-list">
          {FOR_YOU.map((f, i) => (
            <div key={f.h} className="jq-fy-row">
              <span className="jq-fy-n">{i + 1}</span>
              <div className="jq-fy-card">
                <div className="jq-fy-icon">
                  <img src={S + f.icon} alt="" />
                </div>
                <div>
                  <h3>{f.h}</h3>
                  <ul>
                    {f.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW */}
      <section className="jq-how" id="jq-how">
        <div className="jq-noise" />
        <div className="jq-how-box">
          <h2 className="jq-h2 jq-center">як ми працюємо</h2>
        </div>
        <div className="jq-steps">
          {STEPS.map((s) => (
            <article key={s.n} className="jq-step">
              <img className="jq-step-ill" src={S + s.ill} alt="" />
              <span className="jq-step-n">{s.n}</span>
              <h3>{s.h}</h3>
              <em>{s.sub}</em>
              <p>{s.t}</p>
            </article>
          ))}
        </div>
      </section>

      {/* OWNERS */}
      <section className="jq-grp jq-owners" id="jq-owners">
        <h2 className="jq-h2 jq-grp-title">
          <Dot />
          Для
          <br />
          власників бізнесу
        </h2>
        <img className="jq-banner" src={A + "banner-owner.webp"} alt="" />
        <Cards items={OWNERS} />
      </section>

      {/* TEAMS */}
      <section className="jq-grp jq-teams" id="jq-teams">
        <div className="jq-noise" />
        <h2 className="jq-h2 jq-grp-title">
          <Dot />
          Для
          <br />
          команд
        </h2>
        <img className="jq-banner" src={A + "banner-team.webp"} alt="" />
        <Cards items={TEAMS} dark />
      </section>

      {/* CTA */}
      <section className="jq-cta">
        <div className="jq-cta-txt">
          <h2>
            JobEQ
            <br />
            економить час і ресурси замість років спроб і помилок
          </h2>
          <p>
            <b>/ 1 неправильне</b> кар’єрне рішення може коштувати 1-3 роки життя
          </p>
          <p>
            <b>/ 1 невдалий найм</b> може коштувати до 30% річної зарплати співробітника за його перший рік роботи
          </p>
          <Cta className="jq-btn-white" />
        </div>
        <img className="jq-cta-photo" src={A + "cta.webp"} alt="" />
      </section>

      {/* REVIEWS */}
      <section className="jq-rev" id="jq-reviews">
        <div className="jq-rev-head">
          <h2 className="jq-h2">Відгуки</h2>
          <div className="jq-arrows">
            <button aria-label="Назад" onClick={() => slide(-1)}>
              <img src={S + "b11_1.svg"} alt="" style={{ transform: "rotate(-90deg)" }} />
            </button>
            <button aria-label="Вперед" onClick={() => slide(1)}>
              <img src={S + "b11_1.svg"} alt="" style={{ transform: "rotate(90deg)" }} />
            </button>
          </div>
        </div>
        <div className="jq-rev-track" ref={track}>
          {REVIEWS.map((r) => (
            <article key={r.name} className="jq-rev-card">
              <img className="jq-heart" src={S + "b11_2.svg"} alt="" />
              <header>
                {r.av ? <img src={A + r.av} alt="" /> : <img src={S + "b11_4.svg"} alt="" />}
                <b>{r.name}</b>
              </header>
              <p>
                {r.text.split("\n").map((l, i) => (
                  <span key={i}>
                    {l}
                    <br />
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="jq-faq">
        <h2 className="jq-h2">
          Питання, які часто
          <br />
          задають
        </h2>
        <div className="jq-faq-list">
          {FAQ.map(([q, a], i) => (
            <div key={q} className={"jq-faq-item" + (open === i ? " is-open" : "")}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span>{q}</span>
                <svg viewBox="0 0 40 34" aria-hidden="true">
                  <path d="M3 4h34L20 31z" />
                </svg>
              </button>
              <div className="jq-faq-a">
                <p>{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTS */}
      <section className="jq-cert">
        <h2 className="jq-h2">мої сертифікати</h2>
        <div className="jq-cert-row">
          {[1, 2, 3, 4, 5].map((i) => (
            <img key={i} src={A + "cert" + i + ".webp"} alt="Сертифікат" />
          ))}
        </div>
        <Cta className="jq-cert-btn" />
        <img className="jq-woman" src={A + "woman.webp"} alt="" />
      </section>

      {/* INSTAGRAM */}
      <section className="jq-insta">
        <p>слідкуй в instagram</p>
        <a href="https://www.instagram.com/saienko_anna/" target="_blank" rel="noreferrer" className="jq-insta-h">
          @saienko_anna
        </a>
        <div className="jq-insta-row">
          {[1, 2, 3, 4].map((i) => (
            <a key={i} href="https://www.instagram.com/saienko_anna/" target="_blank" rel="noreferrer">
              <img src={A + "insta" + i + ".webp"} alt="" />
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="jq-foot">
        <div className="jq-foot-cols">
          <div>
            <p>ФОП Саєнко Анна Анатоліївна</p>
            <p>ЄДРПОУ 3212518802</p>
            <p>annaa.saienko@gmail.com</p>
          </div>
          <div>
            <h4>консультації</h4>
            <a href="/individual-consultation">карʼєрна консультація</a>
            <a href="/individual-coaching-session">КОУЧИНГ сесія</a>
            <a href="/mentorial-a-personal-brand-session">МЕНТОРСЬКА СЕСІЯ З ОСОБИСТОГО БРЕНДУ</a>
            <a href="/open-the-code">JobEQ асесмент</a>
          </div>
          <div>
            <h4>Навчання</h4>
            <a href="/cv-and-linkedin">пакет “ РЕЗЮМЕ + LINKEDIN “</a>
            <a href="/linkedin-page">LINKEDIN</a>
            <a href="/cv-page">РЕЗЮМЕ</a>
            <a href="/boosting-self-esteem">21 ДЕНЬ: ЗАРЯДКА ДЛЯ ПРОФЕСІЙНОЇ САМООЦІНКИ</a>
          </div>
          <div>
            <h4>продукти з вічним доступом</h4>
            <a href="https://t.me/nashotarobota/6" target="_blank" rel="noreferrer">гайди</a>
            <a href="https://secure.wayforpay.com/payment/sa59e13d3afd0" target="_blank" rel="noreferrer">
              ГОТОВІ ШАБЛОНИ РЕЗЮМЕ ТА МОТИВАЦІЙНОГО ЛИСТА
            </a>
          </div>
        </div>
        <div className="jq-foot-line">
          <a
            href="https://cdn.prod.website-files.com/66449764c9d1f1e2d88e2bf0/67a0e4b5c0b4817beece860e_Договір%20оферти%2003.02.2025.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Договір публічної оферти
          </a>
          <a href="/privacy">Політика конфіденційності</a>
          <span>2025</span>
          <a href="https://dmitriev.agency/" target="_blank" rel="noreferrer">
            Зроблено з dmitriev.agency
          </a>
        </div>
      </footer>
    </div>
  );
}
