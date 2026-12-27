import { createFileRoute } from "@tanstack/react-router";
import { DirectionPage } from "@/components/site/DirectionPage";
import { DiagnosticSection, PackagingSection } from "@/components/site/blocks";
import { createProgramOutcome, pageDescriptions, pageMeta, pricing, products, programSteps } from "@/lib/site-data";

export const Route = createFileRoute("/khochu-stvoryty")({
  head: () => ({
    meta: pageMeta(
      "Хочу створити своє — Анна Саєнко",
      pageDescriptions.create,
      "ЗМІСТ індивідуально · своя справа: за 3 місяці — проєкт, запущений у малому масштабі",
    ),
  }),
  component: () => (
    <DirectionPage
      tone="create"
      heroVideo="https://res.cloudinary.com/dset5uqua/video/upload/v1797625837/gemini_generated_video_43957b79_obsq3b.mp4"
      number="04"
      label="Хочу більшого"
      title="Хочу створити своє"
      quote="«Знаю, чого хочу, але місяцями не починаю»"
      subtitle={pageDescriptions.create}
      heroFacts={[
        "3 місяці",
        `${pricing.individualMeetings} зустрічей`,
        "безкоштовна діагностика на старті",
        "від $1 500",
      ]}
      fitFor={[
        "хочеш свою практику, проєкт чи послугу поруч із роботою",
        "маєш експертизу, але не розумієш, як на ній заробляти",
        "ідеї записані, а перший крок усе відкладається",
        "чекаєш, поки буде «готово», і через це не починаєш",
      ]}
      notFit={[
        {
          text: "поки не знаєш, що саме хочеш створити — тоді",
          linkLabel: "«Досліджую себе»",
          to: "/doslidzhuiu-sebe",
        },
        {
          text: "хочеш рости в найманій роботі — тоді",
          linkLabel: "«Уперлася в стелю»",
          to: "/uperlasia-v-steliu",
        },
      ]}
      products={[products.individualCreate]}
      outcome={createProgramOutcome}
      steps={programSteps}
      afterSteps={<PackagingSection variant="create" />}
      extra={<DiagnosticSection interest="Хочу створити своє" />}
      showStory
      heroCta="Записатися на діагностику"
      formInterest="Хочу створити своє"
    />
  ),
});
