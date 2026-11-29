import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Політика конфіденційності — Анна Саєнко" },
      { name: "description", content: "Політика конфіденційності сайту Анни Саєнко" },
      { property: "og:title", content: "Політика конфіденційності — Анна Саєнко" },
      { property: "og:description", content: "Як обробляються дані, надіслані через сайт Анни Саєнко" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main id="main-content" className="simple-page">
      <h1>Політика конфіденційності</h1>
    </main>
  ),
});
