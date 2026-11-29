import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SelfStudySection } from "@/components/site/blocks";
import { selfStudy } from "@/lib/site-data";

describe("«Почни сама» card order", () => {
  it("puts «Два курси разом» as the third card in the second row, not a separate block", () => {
    const { container } = render(<SelfStudySection />);
    const cards = Array.from(container.querySelectorAll(".selfstudy-grid > article"));
    const titles = cards.map((card) => card.querySelector("h3")?.textContent);

    expect(titles).toEqual([
      ...selfStudy.items.map((item) => item.title),
      selfStudy.bundle.title,
    ]);
    expect(cards).toHaveLength(6);
    expect(cards.at(-1)?.className).toContain("product-highlight");
    expect(container.querySelector(".selfstudy-wide")).toBeNull();
  });
});
