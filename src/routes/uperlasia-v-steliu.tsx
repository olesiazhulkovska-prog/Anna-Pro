import { createFileRoute } from "@tanstack/react-router";
import { DirectionPage } from "@/components/site/DirectionPage";
import { DiagnosticSection, PackagingSection } from "@/components/site/blocks";
import { DECISION_PATH, pageDescriptions, pageMeta, pricing, products, programSteps, story } from "@/lib/site-data";
import { portraitUrl } from "@/lib/site-images";

export const Route = createFileRoute("/uperlasia-v-steliu")({
  head: () => ({
    meta: pageMeta(
      "Уперлася в стелю — Анна Саєнко",
      pageDescriptions.ceiling,
      "ЗМІСТ індивідуально: за 3 місяці — чітка ціль, маршрут до неї і перші перевірені кроки",
    ),
  }),
  component: () => (
    <DirectionPage
      tone="explore"
      heroVideo="https://res.cloudinary.com/dset5uqua/video/upload/v1797625283/gemini_generated_video_702309b5_otrvz2.mp4"
      number="04"
      label="Для лідерок і топменеджерок"
      title="Уперлася в стелю"
      quote="«Усе вийшло. Але хочу наступного рівня»"
      subtitle={pageDescriptions.ceiling}
      heroFacts={[
        "3 місяці",
        `${pricing.individualMeetings} зустрічей`,
        "безкоштовна діагностика на старті",
        "від $1 500",
      ]}
      fitFor={[
        "керуєш командою, напрямом чи бізнесом — і просто наступна сходинка вже не викликає азарту",
        "хочеш кратно більше грошей, впливу, впізнаваності та свободи",
        "думаєш про своє поруч з основною роботою",
        "ти вже багато досягла, і тепер плато — хочеться ривка й іншого рівня",
      ]}
      notFit={[
        {
          text: "є конкретні варіанти і треба обрати один — тоді",
          linkLabel: "«Обираю між варіантами»",
          to: DECISION_PATH,
        },
        {
          text: "хочеш не новий рівень у найманій роботі, а створити своє — тоді",
          linkLabel: "«Хочу створити своє»",
          to: "/khochu-stvoryty",
        },
      ]}
      products={[products.individualGrow]}
      outcome="Чітка ціль, маршрут до неї з проміжною точкою і перші перевірені кроки"
      steps={programSteps}
      afterSteps={<PackagingSection variant="ceiling" interest="Уперлася в стелю" />}
      extra={
        <>
          <section className="steps-section personal-story">
            <div>
              <h2>{story.title}</h2>
              <p>{story.short}</p>
            </div>
            <img src={portraitUrl} alt="Анна Саєнко" loading="lazy" />
          </section>
          <DiagnosticSection interest="Уперлася в стелю" />
        </>
      }
      formInterest="Уперлася в стелю"
    />
  ),
});
