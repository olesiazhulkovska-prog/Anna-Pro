import { createFileRoute } from "@tanstack/react-router";
import { DirectionPage } from "@/components/site/DirectionPage";
import { DECISION_PATH, pageDescriptions, pageMeta, products } from "@/lib/site-data";

export const Route = createFileRoute("/doslidzhuiu-sebe")({
  head: () => ({
    meta: pageMeta(
      "Досліджую себе — Анна Саєнко",
      pageDescriptions.explore,
      "Лекція, Ганнуся — AI-порадниця, зарядка для самооцінки, сесія з асесментом і ЗМІСТ у групі — самодослідження без дедлайну",
    ),
  }),
  component: () => (
    <DirectionPage
      tone="explore"
      number="05"
      label="Можна прийти з будь-якої точки"
      title="Досліджую себе"
      quote="«Хочу краще зрозуміти себе: що мене заряджає і де мій потенціал»"
      subtitle={pageDescriptions.explore}
      fitFor={[
        "нічого не горить, але хочеться глибше розібратися в собі",
        "після вигорання не розумієш, чим насправді хочеш займатися",
        "хочеш зрозуміти свої сильні сторони, перш ніж щось змінювати",
      ]}
      notFit={[
        {
          text: "треба терміново знайти роботу — тоді",
          linkLabel: "«Шукаю роботу»",
          to: "/shukaiu-robotu",
        },
        {
          text: "стоїш перед конкретним вибором — тоді",
          linkLabel: "«Обираю між варіантами»",
          to: DECISION_PATH,
        },
      ]}
      products={[
        products.lecture,
        products.hannusia,
        products.selfEsteem,
        products.assessment,
        products.group,
      ]}
      formInterest="Досліджую себе"
    />
  ),
});
