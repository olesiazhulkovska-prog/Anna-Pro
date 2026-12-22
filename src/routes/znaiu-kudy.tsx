import { createFileRoute } from "@tanstack/react-router";
import { DirectionPage } from "@/components/site/DirectionPage";
import { DECISION_PATH, pageDescriptions, pageMeta, products } from "@/lib/site-data";

export const Route = createFileRoute("/znaiu-kudy")({
  head: () => ({
    meta: pageMeta(
      "Знаю куди, не знаю як — Анна Саєнко",
      pageDescriptions.route,
      "Нова роль, професія чи сфера: ціль бачиш, дороги до неї — ні. Розберемося, як дійти",
    ),
  }),
  component: () => (
    <DirectionPage
      tone="explore"
      heroVideo="https://res.cloudinary.com/dset5uqua/video/upload/v1797624073/gemini_generated_video_ecb34fd8_ldg6ng.mp4"
      number="03"
      label="Нова роль, професія чи сфера"
      title="Знаю куди, не знаю як"
      quote="«Ціль бачу, дороги до неї не бачу»"
      subtitle={pageDescriptions.route}
      fitFor={[
        "знаєш, яка роль чи сфера твоя, але не бачиш, як туди дійти",
        "вчишся, відгукуєшся на вакансії — а нова роль усе не настає",
        "досвід є, але його не рахують релевантним для нової ролі",
        "не розумієш, чого саме бракує: знань, зв'язків чи правильної подачі",
      ]}
      notFit={[
        {
          text: "варіантів кілька і треба обрати один — тоді",
          linkLabel: "«Обираю між варіантами»",
          to: DECISION_PATH,
        },
        {
          text: "ще не знаєш, куди хочеш, — тоді",
          linkLabel: "«Досліджую себе»",
          to: "/doslidzhuiu-sebe",
        },
      ]}
      products={[products.route, { ...products.consultation, interest: "Знаю куди, не знаю як" }]}
      formInterest="Знаю куди, не знаю як"
    />
  ),
});
