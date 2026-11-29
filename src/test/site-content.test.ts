import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import * as data from "@/lib/site-data";

const allText = JSON.stringify(data);

describe("site content rules", () => {
  it("shows prices only in dollars: no hryvnia or euro anywhere", () => {
    expect(allText).not.toMatch(/грн|€/);
  });

  it("names the research ЗМІСТ rests on, Gallup included", () => {
    const approaches = data.story.paragraphs.join(" ");
    for (const name of ["Стенфорда", "Gallup", "Ібарри", "Бріджеса", "JobEQ", "Hogan"]) {
      expect(approaches).toContain(name);
    }
  });

  it("«Про мене»: role line, lead and quote are the owner's wording", () => {
    expect(data.about.role).toBe(
      "Кар’єрна консультантка і коуч з питань професійної реалізації за стандартами ICF",
    );
    expect(data.about.lead).toContain("від поліції до ІТ");
    expect(data.about.lead).toContain("веду власну практику");
    expect(data.about.quote).toBe(
      "«Моя роль: допомогти тобі побачити себе, свої можливості і наступний крок»",
    );
    expect(data.about.heroRole).toBe(
      "Кар’єрна консультантка, коуч з питань професійної реалізації, сертифікована асесорка JobEQ в Україні",
    );
  });

  it("«З ким я працюю» lists the employers and closes with the belief line", () => {
    expect(data.clients.title).toBe("З ким я працюю");
    for (const name of [
      "Кабінет Міністрів України",
      "Офіс реформ при КМУ",
      "Міністерство цифрової трансформації",
      "Meta",
      "EPAM",
      "SoftServe",
      "Monobank",
      "UNDP",
      "USAID",
      "IREX",
      "«Повернись живим»",
    ]) {
      expect(data.clients.text).toContain(name);
    }
  });

  it("methodology: two intro paragraphs and the owner's step wording", () => {
    expect(data.methodologyIntro).toHaveLength(2);
    expect(data.methodologyIntro[1]).toContain("план на 90 днів");
    const byLetter = Object.fromEntries(data.methodology.map((s) => [s.letter, s]));
    expect(byLetter["З"]?.text).toContain("за чим ти побачиш, що стало краще");
    expect(byLetter["М"]?.title).toBe("Мапа");
    expect(byLetter["І"]?.text).toContain("критерії рішення");
    expect(byLetter["С"]?.text).toContain("Розкладаємо варіанти");
    expect(byLetter["Т"]?.text).toContain("30 днів");
  });

  it("«На чому стоїть ЗМІСТ» has three pillars with the research names", () => {
    expect(data.methodologyBasis.title).toBe("На чому стоїть ЗМІСТ");
    expect(data.methodologyBasis.items.map((i) => i.title)).toEqual([
      "Наука",
      "Мій шлях",
      "Історії клієнтів",
    ]);
    const science = data.methodologyBasis.items[0]?.text ?? "";
    for (const name of ["Стенфорда", "Gallup", "Ібарри", "Бріджеса", "Грановеттера", "JobEQ"]) {
      expect(science).toContain(name);
    }
    expect(data.methodologyBasis.items[1]?.text).toContain("від служби в поліції та Інтерполу");
    const clients = data.methodologyBasis.items[2]?.text ?? "";
    expect(clients).toContain("Понад 100 клієнтських історій");
    // Owner confirmed (Nov 16 2026): 700+ hours is the number everywhere.
    expect(clients).toContain("700+ годин практики");
    expect(clients).not.toContain("500+");
  });

  it("individual programs have 8 meetings", () => {
    expect(data.products.individualGrow.terms).toContain("8 зустрічей");
    expect(data.products.individualCreate.terms).toContain("8 зустрічей");
    expect(allText).not.toContain("6–8");
  });

  it("each of the five ZMIST steps has one meeting", () => {
    const stepNames = ["Зупинка", "Мапа", "Імпульси", "Структура", "Тест"];
    expect(data.methodology.map((step) => step.title)).toEqual(stepNames);
    expect(data.programSteps[1]?.text).toContain("Одна зустріч на кожен крок");
  });

  it("the journey has five sequential meetings, one for each methodology step", () => {
    expect(data.meetingJourney.steps.map((step) => step.meeting)).toEqual([1, 2, 3, 4, 5]);
    expect(data.meetingJourney.steps.map((step) => step.meetingsCount)).toEqual([1, 1, 1, 1, 1]);
    expect(data.meetingJourney.steps.map((step) => step.title)).toEqual([
      "Зупинка", "Мапа", "Імпульси", "Структура", "Тест",
    ]);
  });

  it("hypotheses are checked through actions between meetings, not only before the fifth", () => {
    expect(data.programSteps[1]?.text).toContain("Від самого початку й між усіма зустрічами ти перевіряєш свої гіпотези діями в реальному житті");
    expect(data.programSteps[1]?.text).not.toContain("між четвертою і п'ятою");
  });

  it("assessment session costs $290", () => {
    expect(data.products.assessment.terms.join(" · ")).toBe(
      "JobEQ: iWAM + VSQ · 40+ сторінок звіту · 90 хв розбору · $290",
    );
  });

  it("4-session package is $500 on market, decision and route formats", () => {
    for (const p of [data.products.market, data.products.decision, data.products.route]) {
      expect(p.termsNote).toBe("Потрібна четверта зустріч? Пакет на 4 сесії коштує $500");
    }
  });

  it("lecture costs $30", () => {
    expect(data.products.lecture.terms.join(" · ")).toBe(
      "Запис розмови · 2 год · 5 днів самодосліджень · доступ на місяць · $30",
    );
  });

  it("recorded lecture is already on sale", () => {
    expect(data.products.lecture.unavailable).toBe(false);
  });

  it("Hannusia costs $20 and the cheapest explore price on home is $20", () => {
    expect(data.products.hannusia.terms.at(-1)).toBe("$20");
    expect(data.exploreState.price).toBe("від $20");
  });

  it("follow-up call is 90 days after the program", () => {
    expect(data.programSteps[3]?.title).toBe("Дзвінок через 90 днів");
  });

  it("decision page lives at the new address and nothing links to the old one", () => {
    expect(data.states.find((s) => s.id === "obiraiu-mizh-variantamy")?.to).toBe(
      "/obyraiu-mizh-variantamy",
    );
    expect(allText).not.toContain("vid-nevyznachenosti");
  });

  it("old decision address still resolves to a route (redirect)", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/vid-nevyznachenosti-do-rishennia").at(-1)?.routeId).toBe(
      "/vid-nevyznachenosti-do-rishennia",
    );
  });

  it("«Почни сама»: prices, which buttons are on, and where they lead", () => {
    const byTitle = Object.fromEntries(data.selfStudy.items.map((i) => [i.title, i]));
    expect(data.selfStudy.items.map((i) => i.price)).toEqual(["безкоштовно", "$5", "$25", "$50", "$50"]);
    expect(byTitle["Job Search Hub · базова версія"]?.url).toBe(
      "https://marked-harmonica-61c.notion.site/Job-Search-Hub-32c4994121e58172b855d335d1ff9736",
    );
    expect(byTitle["Шаблони резюме"]?.url).toBe("https://secure.wayforpay.com/payment/sa59e13d3afd0");
    expect(byTitle["Job Search Hub · повна версія"]?.url).toBe(
      "https://secure.wayforpay.com/payment/sd02d6a91bbc4",
    );
    expect(byTitle["Курс про резюме"]?.active).toBe(false);
    expect(byTitle["Курс про LinkedIn"]?.active).toBe(false);
    expect(data.selfStudy.bundle.active).toBe(false);
    expect(data.selfStudy.bundle.price).toBe("$75 замість $100");
  });

  it("request form offers the «Самостійні матеріали» format", () => {
    expect(data.formatOptions).toContain("Самостійні матеріали");
  });

  it("assessment session is named with JobEQ and leads to the Open the Code page", () => {
    expect(data.products.assessment.title).toBe("Сесія з асесментом JobEQ");
    expect(data.products.assessment.externalUrl).toBe("https://www.annasaienko.com/open-the-code");
  });

  it("specialists courses: both in development, no price and no start date yet", () => {
    expect(data.products.specialistsOps.terms.join(" · ")).toBe("Онлайн · у розробці");
    expect(data.products.specialistsContent.terms.join(" · ")).toBe("Онлайн · у розробці");
    const terms = [data.products.specialistsOps, data.products.specialistsContent]
      .map((p) => p.terms.join(" · "))
      .join(" | ");
    expect(terms).not.toMatch(/\$\d/);
    expect(terms).not.toContain("старт");
  });
});
