import { createFileRoute } from "@tanstack/react-router";
import { DirectionPage } from "@/components/site/DirectionPage";
import { pageDescriptions, pageMeta, products } from "@/lib/site-data";

export const Route = createFileRoute("/obyraiu-mizh-variantamy")({
  head: () => ({
    meta: pageMeta(
      "Обираю між варіантами — Анна Саєнко",
      pageDescriptions.decision,
      "Точка рішення: за 3 тижні — власне рішення і перші кроки, на які можна спертися",
    ),
  }),
  component: () => (
    <DirectionPage
      tone="decide"
      heroVideo="https://res.cloudinary.com/dset5uqua/video/upload/v1797623349/gemini_generated_video_b4e18298_y8gpun.mp4"
      number="02"
      label="Треба вирішити зараз"
      title="Обираю між варіантами"
      quote="«Залишитися чи йти далі?»"
      subtitle={pageDescriptions.decision}
      heroFacts={["3 зустрічі за 3 тижні", "підтримка в месенджері", "від $150"]}
      fitFor={[
        "думаєш, чи звільнятися, чи перейти на іншу роль у компанії",
        "є пропозиція ззовні, і ти не знаєш, чи її приймати",
        "хочеш змінити сферу і сумніваєшся, чи це твоє",
        "думаєш про це місяцями, і це забирає сили",
      ]}
      notFit={[
        {
          text: "варіантів поки немає, є лише відчуття «хочу далі» — тоді",
          linkLabel: "«Уперлася в стелю»",
          to: "/uperlasia-v-steliu",
        },
        {
          text: "треба терміново знайти роботу — тоді",
          linkLabel: "«Шукаю роботу»",
          to: "/shukaiu-robotu",
        },
      ]}
      products={[products.decision, { ...products.consultation, interest: "Обираю між варіантами" }]}
      outcome="Рішення, на яке можна спертися, і один документ на вибір — оновлене резюме або план розмови з керівником"
      steps={[
        { title: "Що для тебе насправді важливо", text: "Визначаємо твої критерії вибору" },
        { title: "Кожен варіант через критерії", text: "І перевірка в реальності між зустрічами" },
        {
          title: "Рішення і перші кроки",
          text: "Виходиш з обґрунтованим рішенням і планом на найближчі тижні",
        },
      ]}
      formInterest="Обираю між варіантами"
    />
  ),
});
