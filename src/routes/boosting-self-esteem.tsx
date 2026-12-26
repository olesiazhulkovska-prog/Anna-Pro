import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const PAY = "https://secure.wayforpay.com/button/b4ffd66d1f17c";
const A = "/zaryadka/";

export const Route = createFileRoute("/boosting-self-esteem")({
  head: () => ({
    meta: [
      { title: "21 день з Анною Саєнко: м’який шлях до стійкої самооцінки" },
      {
        name: "description",
        content:
          "Зарядка для професійної самооцінки: 21 день щоденних вправ, щоб прокачати м’яз впевненості.",
      },
      { property: "og:title", content: "21 день з Анною Саєнко: м’який шлях до стійкої самооцінки" },
      { property: "og:type", content: "website" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@300&family=Unbounded:wght@200;300;400;500;600;700&display=swap",
      },
    ],
  }),
  component: Page,
});

const NAV = [
  ["21 день вправ", "#zr-days"],
  ["хто я?", "#zr-me"],
  ["що ти отримаєш", "#zr-get"],
  ["як усе працює", "#zr-how"],
  ["FAQ", "#zr-faq"],
] as const;

const PROMISES = [
  "зміцниш внутрішню опору",
  "навчишся говорити про себе впевнено",
  "перестанеш применшувати себе в професії",
  "побачиш свій реальний внесок у роботу й навчишся його озвучувати",
  "зможеш краще презентувати себе в резюме, на співбесідах і в команді",
];

const BULLETS = [
  "міжнародна сертифікація JobEQ з глибинної діагностики мотивації та лідерства",
  "навчання у Georgetown University (США) на програмі зі стратегічного лідерства",
  "навчання у World Coach Institute (ICF, США)",
  "стажування в США та навчання в Університеті Мальме (Швеція)",
  "навчання у тренерів з Великобританії, Португалії, Нідерландів та України",
];

type Client = [string, string];
const ROWS: Client[][] = [
  [
    ["Кабінет Міністрів України", "logo-cabinet.svg"],
    ["Міністерство економіки України", "logo-gavel.svg"],
    ["Офіс реформ при КМУ", "logo-office.svg"],
    ["Національна поліція України", ""],
    ["Повернись живим", "logo-povernys.svg"],
  ],
  [
    ["UNDP", "logo-undp.webp"],
    ["IREX", "logo-irex.webp"],
    ["USAID", "logo-usaid.webp"],
    ["UNICEF", "logo-unicef.webp"],
    ["Transparency International Ukraine", "logo-ti.webp"],
    ["MacPaw", "logo-macpaw.webp"],
  ],
  [
    ["SoftServe", "logo-softserve.webp"],
    ["EPAM", "logo-epam.webp"],
    ["Intellias", "logo-intellias.webp"],
    ["Genesis", "logo-genesis.webp"],
    ["Luxoft", "logo-luxoft.webp"],
    ["Нова Пошта", "logo-np.webp"],
    ["Deloitte", "logo-deloitte.webp"],
    ["KPMG", "logo-kpmg.webp"],
    ["бренд-стратеги з Monobank", "logo-mono.webp"],
  ],
];

const GAINS = [
  {
    t: "Впевненість, яку відчуваєш, а не імітуєш",
    w: "впевненість",
    d: "Ти перестанеш шукати схвалення ззовні — і навчишся спиратися на себе зсередини",
  },
  {
    t: "Звичку бачити й визнавати свою цінність",
    w: "цінність",
    d: "Більше жодного «та нічого особливого», коли тебе питають про досягнення",
  },
  {
    t: "Силу у тому, як ти говориш про себе",
    w: "себе",
    d: "На співбесіді, у резюме, в LinkedIn, у команді — ти вже не ховаєшся за «ми», а чітко називаєш, що зробила ти",
  },
  {
    t: "Розуміння свого внеску в роботу",
    w: "ріст",
    d: "Ти краще бачиш, що саме ти приносиш бізнесу, клієнтам, команді — а значить, можеш просити про гідну оплату, підвищення, проєкти",
  },
  {
    t: "Інструменти, які залишаться з тобою",
    w: "підвищення",
    d: "Практики, до яких ти зможеш повертатись у будь-який момент — коли знову затремтить голос або закрадеться сумнів",
  },
];

const HOW: { t: string; p: string[] }[] = [
  {
    t: "Щоранку ти отримуєш від мене аудіоподкаст",
    p: [
      "У ньому — моя підтримка, думки, приклади з життя і пояснення, чому саме ця вправа важлива для прокачки самооцінки",
    ],
  },
  {
    t: "Після цього — завдання на день",
    p: [
      "Іноді це коротка вправа на 5-15 хвилин. Іноді — спостереження чи завдання, яке проживається протягом усього дня",
      "Якщо самооцінка давно пошкоджена — іноді знадобиться більше часу. І це нормально. Але це не марафон і точно НЕ марафон на виснаження",
      "Це м’яке, але щоденне тренування внутрішнього м’яза впевненості",
    ],
  },
  {
    t: "Тобі знадобиться місце для нотаток",
    p: [
      "Блокнот, Notion, Google Docs або нотатки в телефоні — будь-що, де ти зможеш фіксувати відповіді, спостереження, досягнення. Бо просто подумати — не працює. Працює те, що записане й осмислене",
    ],
  },
  {
    t: "Результат формується через регулярність",
    p: [
      "Самооцінка — це м’яз, який не виростає за день. Але кожна вправа — це крок до себе нової. Якщо будеш повертатися — зміни будуть. Глибокі й стійкі",
    ],
  },
];

const FAQ = [
  {
    q: "А якщо я пропущу день?",
    pre: ["Це не курс, де треба «здавати домашки» чи наздоганяти групу. Якщо ти пропустиш день — нічого страшного. Просто повернись"],
    script: "Важливо не йти ідеально, а йти",
    post: [],
  },
  {
    q: "А якщо в мене вже нормальна самооцінка?",
    pre: [],
    script: "Упевненість — це не раз і назавжди",
    post: [
      "Ми всі провалюємось у сумніви, особливо в нових етапах: нова робота, материнство, вигоряння, зміна країни.",
      "Ця зарядка — не про «полагодити» тебе. Вона — про те, щоб укріпити внутрішній фундамент, який витримає будь-які зміни",
    ],
  },
  {
    q: "А це точно не чергова мотиваційна попса?",
    pre: ["Ні. Тут не буде: «Усміхнись — і світ відповість»"],
    script: "Тут — глибина",
    post: [
      "Я — карʼєрна консультантка, коуч ICF, з міжнародними сертифікаціями та 400+ годинами індивідуальної роботи.",
      "Ця зарядка створена на основі реального досвіду моїх клієнтів і працює з причиною, а не симптомами",
    ],
  },
  {
    q: "А якщо я ще не знаю, чого хочу від карʼєри?",
    pre: [],
    script: "Самооцінка — це перший крок",
    post: [
      "Якщо ти не бачиш своєї цінності, будь-яке рішення буде з сумнівом",
      "Ці 21 день — як підготовка ґрунту: потім буде легше будувати карʼєрні цілі, стратегію і впевнено йти далі",
    ],
  },
];

function Cross() {
  return (
    <svg className="zr-cross" viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="4.5" ry="23" />
      <ellipse cx="24" cy="24" rx="23" ry="4.5" />
    </svg>
  );
}

function CircleBtn({ label, href = PAY, dark = false, id }: { label?: string; href?: string; dark?: boolean; id: string }) {
  return (
    <a className={`zr-circle${dark ? " is-dark" : ""}`} href={href} aria-label="доєднатися">
      <svg className="zr-circle-ring" viewBox="0 0 170 170" aria-hidden="true">
        <defs>
          <path id={id} d="M85,85 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} startOffset="0" textLength="470" lengthAdjust="spacing">
            доєднатися · доєднатися ·
          </textPath>
        </text>
      </svg>
      <span className="zr-circle-core">
        {label ? (
          <span className="zr-circle-price">
            {label}
          </span>
        ) : (
          <img src={`${A}power.svg`} alt="" width={26} height={30} />
        )}
      </span>
    </a>
  );
}

function Card({ word }: { word: string }) {
  return (
    <div className="zr-card">
      <img className="zr-card-frame" src={`${A}card-frame.svg`} alt="" />
      <div className="zr-card-line">
        <span>дозволь собі</span>
        <i className="zr-card-pin" />
        <b>{word}</b>
      </div>
      <div className="zr-card-days">
        <span>Вчора</span>
        <span>Завтра</span>
        <span>Завжди</span>
      </div>
      <div className="zr-card-today">Сьогодні</div>
    </div>
  );
}

function Pill({ n, logo }: { n: string; logo: string }) {
  return (
    <>
      {logo && (
        <span className="zr-logo">
          <img src={`${A}${logo}`} alt="" loading="lazy" />
        </span>
      )}
      <span className="zr-pill">{n}</span>
    </>
  );
}

function Page() {
  const [js, setJs] = useState(false);
  const [floatOn, setFloatOn] = useState(false);
  const [floatDark, setFloatDark] = useState(false);
  const floatRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".zr");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-rv]"));
    els.forEach((el) => el.style.setProperty("--d", `${el.dataset["d"] || 0}ms`));
    const rafs: number[] = [];
    let io: IntersectionObserver | null = null;
    if (reduce) {
      els.forEach((el) => el.classList.add("is-in"));
    } else {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }),
        { threshold: 0, rootMargin: "0px 0px -4% 0px" },
      );
      els.forEach((el) => io!.observe(el));
    }
    setJs(true);

    // таймлайн «21 день»: хрестики обертаються і червоніють, лінії «заповнюються» при скролі
    const ol = root.querySelector<HTMLElement>(".zr-timeline");
    const lis = ol ? Array.from(ol.children) as HTMLElement[] : [];
    const WIN_D = [[0, 10], [25, 35], [45, 55], [65, 75], [85, 90]];
    const WIN_M = [[4, 5], [10, 15], [20, 25], [30, 35], [40, 60]];
    const cur = lis.map(() => 0);
    let tgt = lis.map(() => 0);
    let ticking = false;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const calc = () => {
      if (!ol) return;
      const r = ol.getBoundingClientRect();
      const vh = window.innerHeight;
      const mobile = window.innerWidth <= 1100;
      const p = mobile ? ((vh * 0.92 - r.top) / r.height) * 100 : ((vh * 0.9 - r.top) / (r.height + vh * 0.1)) * 100;
      const W: number[][] = mobile ? WIN_M : WIN_D;
      tgt = lis.map((_, i) => (reduce ? 1 : clamp((p - W[i]![0]!) / (W[i]![1]! - W[i]![0]!))));
      if (!ticking) {
        ticking = true;
        rafs.push(requestAnimationFrame(step));
      }
    };
    const step = () => {
      let moving = false;
      lis.forEach((li, i) => {
        const d = tgt[i]! - cur[i]!;
        if (Math.abs(d) > 0.002) {
          cur[i]! += d * 0.18;
          moving = true;
        } else cur[i] = tgt[i]!;
        li.style.setProperty("--c", cur[i]!.toFixed(3));
      });
      if (moving) rafs.push(requestAnimationFrame(step));
      else ticking = false;
    };
    const ring = root.querySelector<HTMLElement>(".zr-ring");
    const grow = () => {
      if (!ring) return;
      const r = ring.getBoundingClientRect();
      const vh = window.innerHeight;
      const g = reduce ? 1 : clamp((vh * 0.9 - r.top) / (vh * 0.9 - (vh * 0.5 - r.height / 2)));
      ring.style.setProperty("--g", g.toFixed(3));
    };
    const heroEl = root.querySelector<HTMLElement>(".zr-hero");
    const footEl = root.querySelector<HTMLElement>(".zr-foot");
    const float = () => {
      if (!heroEl || !footEl) return;
      const vh = window.innerHeight;
      const on = heroEl.getBoundingClientRect().bottom < vh * 0.35 && footEl.getBoundingClientRect().top > vh * 0.6;
      setFloatOn(on);
      const fl = floatRef.current;
      if (fl && on) {
        const r = fl.getBoundingClientRect();
        const els = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        let dark = false;
        for (const el of els) {
          if (fl.contains(el)) continue;
          const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
          if (!m || (m[3] !== undefined && parseFloat(m[3]) < 0.5)) continue;
          dark = 0.299 * +m[0]! + 0.587 * +m[1]! + 0.114 * +m[2]! < 140;
          break;
        }
        setFloatDark(!dark);
      }
    };
    const onScroll = () => {
      calc();
      grow();
      float();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      rafs.forEach(cancelAnimationFrame);
    };
  }, []);
  return (
    <div className={`zr${js ? " zr-js" : ""}`} id="zr-top">
      <header className="zr-head">
        <nav className="zr-nav" aria-label="Навігація">
          {NAV.map(([t, h]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
        </nav>
        <a className="zr-head-logo zr-script" href="#zr-top" aria-label="Anna Saienko">
          Anna Saienko
        </a>
        <a className="zr-btn zr-btn-sm" href={PAY}>
          обрати
        </a>
      </header>

      <main id="main-content">
        <section className="zr-hero" id="zr-days">
          <div className="zr-hero-in">
            <h1>
              <span data-rv="l" data-d="100">Зарядка для</span>
              <span data-rv="f" data-d="120">професійної</span>
              <span data-rv="r" data-d="150">самооцінки:</span>
            </h1>
            <p className="zr-days" data-rv="g" data-d="300">[ 21 день ]</p>
            <CircleBtn id="zr-p1" />
            <p className="zr-script zr-hero-tag" data-rv="s" data-d="0">щоб прокачати мʼяз впевненості</p>
          </div>
        </section>

        <section className="zr-b1">
          <div className="zr-blob">
            <div className="zr-blob-photo" />
            <h2 className="zr-blob-t">Самооцінка</h2>
            <p className="zr-blob-s">— це не риса характеру. Це мʼяз</p>
            <p className="zr-blob-plain">А отже — його можна тренувати</p>
            <svg className="zr-blob-curve" viewBox="0 0 1604 883" aria-hidden="true">
              <defs>
                <path id="zr-wave" d="M333 696 C336.3 695.3 342.8 695.2 353 692 C363.2 688.8 382.8 681.5 394 677 C405.2 672.5 410.3 670.2 420 665 C429.7 659.8 442.0 653.0 452 646 C462.0 639.0 468.8 631.3 480 623 C491.2 614.7 505.3 606.2 519 596 C532.7 585.8 549.0 569.8 562 562 C575.0 554.2 585.8 552.0 597 549 C608.2 546.0 618.8 544.5 629 544 C639.2 543.5 643.3 544.5 658 546 C672.7 547.5 701.7 547.8 717 553 C732.3 558.2 741.3 566.7 750 577 C758.7 587.3 763.3 602.5 769 615 C774.7 627.5 778.8 641.5 784 652 C789.2 662.5 792.5 667.2 800 678 C807.5 688.8 820.7 706.8 829 717 C837.3 727.2 843.0 731.8 850 739 C857.0 746.2 863.7 753.3 871 760 C878.3 766.7 886.3 773.7 894 779 C901.7 784.3 908.7 788.2 917 792 C925.3 795.8 935.2 799.0 944 802 C952.8 805.0 960.7 807.3 970 810 C979.3 812.7 990.3 815.7 1000 818 C1009.7 820.3 1020.0 822.2 1028 824 C1036.0 825.8 1044.7 828.2 1048 829" />
              </defs>
              <text>
                <textPath href="#zr-wave" dy="15" textLength="890" lengthAdjust="spacing">А отже — його можна тренувати</textPath>
              </text>
            </svg>
          </div>
        </section>

        <section className="zr-b2">
          <h2 className="zr-h2 zr-h2-white zr-center">За 21 день щоденних вправ ти:</h2>
          <ol className="zr-timeline">
            {PROMISES.map((p, i) => (
              <li key={p} className={i === 0 ? "is-first" : ""}>
                <p data-rv="l" data-d={(i + 1) * 200}>{p}</p>
                <div className="zr-tl">
                  <Cross />
                  {i < PROMISES.length - 1 && <span className="zr-tl-line" />}
                </div>
              </li>
            ))}
          </ol>
          <div className="zr-b2-row">
            <div className="zr-tilt">
              <div className="zr-tcard" data-rv="l" data-d="200">Жодної води</div>
              <div className="zr-tcard is-red" data-rv="l" data-d="400">Жодного «полюби себе» без дій</div>
              <div className="zr-tcard" data-rv="l" data-d="600">Жодних магічних пігулок</div>
            </div>
            <div className="zr-b2-text" data-rv="r" data-d="0">
              <h3 className="zr-h3">Тільки глибокі вправи, що працюють</h3>
              <p>
                Одразу підготуй блокнот чи нотатки в телефоні. Ми будемо багато нотувати, рефлексувати й діяти — щоби
                замість самокритики з’явилася нова звичка: бачити свою цінність
              </p>
              <a className="zr-btn" href={PAY}>
                почнемо?
              </a>
            </div>
          </div>
        </section>

        <section className="zr-b3" id="zr-me">
          <h2 className="zr-h2 zr-center">про мене</h2>
          <div className="zr-b3-grid">
            <ul className="zr-bullets">
              {BULLETS.map((b) => (
                <li key={b}>
                  <img src={`${A}icon-red.svg`} alt="" width={60} height={60} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="zr-ring">
              <img className="zr-ring-text" src={`${A}ring-text.svg`} alt="500+ годин індивідуальних консультацій" />
              <img className="zr-ring-photo" src={`${A}anna.webp`} alt="Анна Саєнко" width={358} height={358} loading="lazy" />
            </div>
            <div className="zr-about">
              <h3 className="zr-h3">
                <span className="zr-m-script">Мене звати</span> Анна Саєнко
              </h3>
              <p>
                Я — карʼєрна консультантка, сертифікована коуч ICF, експертка з оцінки та розвитку людського потенціалу
                JobEQ, Senior Talent Success Lead в ІТ-компанії і авторка цієї зарядки
              </p>
              <p>Я допомагаю жінкам повертати віру в себе, називати свої досягнення вголос і будувати карʼєру без самознецінення</p>
              <p>
                Я вигравала міжнародні стажування, отримувала гранти, змінювала сфери, проходила шлях від держслужби до
                ІТ, і точно знаю, що карʼєрна впевненість — це не про удачу чи звʼязки. Це про внутрішню опору, яку можна
                тренувати
              </p>
              <p>
                <b>І саме над цим ми працюємо тут — 21 день</b>
              </p>
            </div>
          </div>
        </section>

        <section className="zr-b4">
          <h2 className="zr-h2 zr-h2-white zr-center">Представники компаній та організацій, які є моїми клієнтами</h2>
          <div className="zr-marquees" aria-label="Клієнти">
            {ROWS.map((row, r) => (
              <div className={`zr-marquee${r === 1 ? " is-rev" : ""}`} key={r}>
                <div className="zr-track">
                  {[0, 1].map((k) => (
                    <div className="zr-set" key={k} aria-hidden={k === 1 ? "true" : undefined}>
                      {row.map(([n, l]) => (
                        <Pill key={n} n={n} logo={l} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="zr-story">
            <div className="zr-story-text">
              <p>І так само — жінки в декреті, безробітні, ті, хто вигоріли, ті, хто тільки шукають себе. Але знаєш, що їх усіх об’єднує?</p>
              <p className="zr-script zr-s40">Одна й та сама історія</p>
              <p>
                Ніби досягнення є, а говорити про себе — не прийнято, лячно.
                <br />
                <b>Знецінення. Сумніви. Внутрішнє «я ще не готова».</b>
                <br />І ця проблема не залежить від посад чи звань
              </p>
              <p className="zr-script zr-s40">Це про самооцінку</p>
              <p>
                Саме тому я створила цю зарядку. Щоб кожна могла нарешті сказати:
                <br />
                <b>«Я знаю, хто я. І знаю, що я можу»</b>
              </p>
              <a className="zr-btn" href={PAY}>
                почнемо?
              </a>
            </div>
            <div className="zr-story-photo">
              <img src={`${A}story.webp`} alt="" loading="lazy" />
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className={`zr-wm zr-wm-${i}`} aria-hidden="true">
                  Одна й та сама історія
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="zr-b5" id="zr-get">
          <h2 className="zr-h2 zr-center">Що ти отримаєш після 21 дня зарядки</h2>
          <p className="zr-sub zr-center">Це не просто вправи. Це 21 день, після якого ти вже не дозволяєш повертатись до старої себе</p>
          <div className="zr-gains">
            {GAINS.map((g) => (
              <div className="zr-gain" key={g.w}>
                <div className="zr-gain-t">
                  <img src={`${A}icon-red.svg`} alt="" width={60} height={60} />
                  <h3>{g.t}</h3>
                </div>
                <Card word={g.w} />
                <p className="zr-gain-d">{g.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="zr-b6" id="zr-how">
          <h2 className="zr-h2 zr-h2-white zr-center">Як усе працює?</h2>
          <div className="zr-stack">
            {HOW.map((h, i) => (
              <div className="zr-st-i" key={h.t} style={{ zIndex: i + 1 }}>
                <div className={`zr-st-ic${i === 0 ? " is-full" : ""}`}>
                  <img src={i === 0 ? `${A}headphones.svg` : `${A}how-ic-${i + 1}.webp`} alt="" width={80} height={80} />
                </div>
                <div className="zr-st-t">
                  <h3>{h.t}</h3>
                  <div className="zr-st-p">
                    {h.p.map((x) => (
                      <p key={x}>{x}</p>
                    ))}
                  </div>
                </div>
                <div className={`zr-b6-img${i === 0 ? " is-photo" : ""}`}>
                  <img src={i === 0 ? `${A}podcast.webp` : `${A}how-${i + 1}.webp`} alt="" loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="zr-b7" id="zr-faq">
          <h2 className="zr-h2 zr-center">Маєш сумніви?</h2>
          <div className="zr-faqwrap">
          <img className="zr-stairs" src={`${A}stairs.svg`} alt="" />
          <div className="zr-faq">
            {FAQ.map((f, i) => (
              <article className={`zr-faq-c zr-faq-${i}`} key={f.q} data-rv="l" data-d={(i + 1) * 200}>
                <h3>{f.q}</h3>
                {f.pre.map((x) => (
                  <p key={x}>{x}</p>
                ))}
                <p className="zr-script zr-s40 zr-red">{f.script}</p>
                {f.post.map((x) => (
                  <p key={x}>{x}</p>
                ))}
              </article>
            ))}
          </div>
          </div>
          <img className="zr-figure" src={`${A}figure.svg`} alt="" />
        </section>
      </main>

      <div ref={floatRef} className={`zr-float${floatOn ? " is-on" : ""}`} aria-hidden={!floatOn}>
        <CircleBtn id="zr-p2" label="1199 грн" dark={floatDark} />
      </div>

      <footer className="zr-foot">
        <div className="zr-foot-top">
          <p className="zr-foot-lead">слідкуй в instagram</p>
          <a className="zr-foot-ig" href="https://www.instagram.com/saienko_anna/" target="_blank" rel="noreferrer">
            @saienko_anna
          </a>
        </div>
        <div className="zr-insta">
          {[1, 2, 3, 4].map((n) => (
            <a key={n} href="https://www.instagram.com/saienko_anna/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <img src={`${A}insta-${n}.webp`} alt="" />
            </a>
          ))}
        </div>
        <div className="zr-foot-info">
          <div className="zr-foot-col">
            <p>ФОП Саєнко Анна Анатоліївна</p>
            <p>ЄДРПОУ 3212518802</p>
            <a href="mailto:annaa.saienko@gmail.com">annaa.saienko@gmail.com</a>
            <a className="zr-foot-doc" href="https://cdn.prod.website-files.com/66449764c9d1f1e2d88e2bf0/67a0e4b5c0b4817beece860e_Договір%20оферти%2003.02.2025.pdf" target="_blank" rel="noreferrer">
              Договір публічної оферти
            </a>
            <a className="zr-foot-doc" href="/privacy">
              Політика конфіденційності
            </a>
          </div>
          <div className="zr-foot-col zr-foot-nav">
            {NAV.map(([t, h]) => (
              <a key={h} href={h}>
                {t === "хто я?" ? "Хто я ?" : t}
              </a>
            ))}
          </div>
          <div className="zr-foot-col zr-foot-links">
            <p className="zr-foot-h">консультації</p>
            <a href="/individual-consultation">карʼєрна консультація</a>
            <a href="/individual-coaching-session">коучинг сесія</a>
            <a href="/mentorial-a-personal-brand-session">менторська сесія з особистого бренду</a>
            <a href="/open-the-code">JobEQ асесмент</a>
          </div>
          <div className="zr-foot-col zr-foot-links">
            <p className="zr-foot-h">навчання</p>
            <a href="/cv-and-linkedin">пакет “резюме + linkedin”</a>
            <a href="/linkedin-page">LinkedIn</a>
            <a href="/cv-page">резюме</a>
            <a href="/boosting-self-esteem">21 день: зарядка для професійної самооцінки</a>
          </div>
          <div className="zr-foot-col zr-foot-links">
            <p className="zr-foot-h">продукти з вічним доступом</p>
            <a href="https://t.me/nashotarobota/6" target="_blank" rel="noreferrer">
              гайди
            </a>
            <a href="https://secure.wayforpay.com/payment/sa59e13d3afd0" target="_blank" rel="noreferrer">
              готові шаблони резюме та мотиваційного листа
            </a>
          </div>
        </div>
        <div className="zr-foot-made">
          <span>Зроблено з</span>
          <img src={`${A}heart.svg`} alt="" width={26} height={23} />
          <a href="https://dmitriev.agency/" target="_blank" rel="noreferrer">
            dmitriev.agency
          </a>
        </div>
      </footer>
    </div>
  );
}
