import { createFileRoute } from "@tanstack/react-router";
import { DirectionPage } from "@/components/site/DirectionPage";
import { SelfStudySection } from "@/components/site/blocks";
import { DECISION_PATH, pageDescriptions, pageMeta, products } from "@/lib/site-data";

export const Route = createFileRoute("/shukaiu-robotu")({
  head: () => ({
    meta: pageMeta(
      "Шукаю роботу — Анна Саєнко",
      pageDescriptions.job,
      "Вихід на ринок: розбір досвіду, резюме й LinkedIn під ціль, стратегія пошуку і нетворкінгу",
    ),
  }),
  component: () => (
    <DirectionPage
      tone="decide"
      number="01"
      label="Треба вирішити зараз"
      title="Шукаю роботу"
      quote="«Давно не була на ринку — і не знаю, з чого почати»"
      subtitle={pageDescriptions.job}
      heroFacts={["3 зустрічі", "раз на тиждень", "від $150"]}
      fitFor={[
        "проєкт закривається або тебе скоротили, і шукати треба зараз",
        "ти давно не займалася активним пошуком роботи",
        "резюме показує набагато менше, ніж ти вмієш",
        "відгукуєшся на вакансії, а у відповідь тиша",
      ]}
      notFit={[
        {
          text: "шукати роботу не треба, а хочеш зрозуміти, куди рости — тоді",
          linkLabel: "«Уперлася в стелю»",
          to: "/uperlasia-v-steliu",
        },
        {
          text: "є кілька пропозицій і треба обрати — тоді",
          linkLabel: "«Обираю між варіантами»",
          to: DECISION_PATH,
        },
      ]}
      afterFit={<SelfStudySection />}
      products={[products.market, { ...products.consultation, interest: "Шукаю роботу" }]}
      offers={{
        eyebrow: "Формати співпраці",
        heading: "Від пошуку до нового професійного етапу",
        subtitle: "Обери формат підтримки, який підходить тобі зараз",
        cards: [
          {
            product: products.market,
            tone: "cream",
            badge: "Комплексна програма",
            title: "Вихід на ринок",
            lead: "Розбір досвіду, резюме й LinkedIn під ціль — і план пошуку під те, як ринок працює зараз",
            bullets: [
              "3 індивідуальні зустрічі",
              "Резюме та LinkedIn під твою ціль",
              "Стратегія пошуку і нетворкінгу",
              "Підтримка між зустрічами",
              "Бонус: мої записані курси з резюме та LinkedIn",
            ],
            price: "$390",
            priceNote: "4 зустрічі — $500",
            image: "/offer-yarn-arrow.webp",
            cta: "Обрати цей формат",
          },
          {
            product: { ...products.consultation, interest: "Шукаю роботу" },
            tone: "blue",
            badge: "Точкова підтримка",
            title: "Разова консультація",
            lead: "Одне конкретне питання: резюме, пропозиція, співбесіда",
            priceLead: "60 хвилин",
            price: "$150",
            image: "/offer-bubbles.webp",
            cta: "Записатися",
          },
        ],
      }}
      outcome="Нове позиціонування, резюме й LinkedIn під твою ціль і план пошуку на 4–6 тижнів"
      steps={[
        { title: "Розбір досвіду", text: "Що ти насправді робила і з якими результатами" },
        { title: "Резюме і LinkedIn під ціль", text: "Перекладаємо твій досвід мовою ринку" },
        {
          title: "Аналіз вакансій і стратегія пошуку",
          text: "Куди відгукуватися, як себе представити",
        },
        { title: "Нетворкінг і підготовка до співбесід", text: "За потреби — четверта зустріч" },
      ]}
      formInterest="Шукаю роботу"
    />
  ),
});
