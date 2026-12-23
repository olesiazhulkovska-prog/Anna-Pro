import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollReveal } from "@/components/site/ScrollReveal";

// Сторінки зі своїм власним дизайном (хедер і футер основного сайту не показуємо)
const STANDALONE_PAGES = ["/boosting-self-esteem", "/open-the-code"];

function NotFoundComponent() {
  return (
    <main className="simple-page">
      <h1>404</h1>
      <p>Такої сторінки немає або її перенесли</p>
      <p>
        <Link to="/" className="inline-link">
          На головну
        </Link>
      </p>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="simple-page">
      <h1>Сторінка не завантажилась</h1>
      <p>Щось пішло не так. Спробуй оновити сторінку або повернись на головну</p>
      <div className="cta-actions">
        <button
          className="button button-primary"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Спробувати ще раз
        </button>
        <a href="/" className="button button-secondary">
          На головну
        </a>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Анна Саєнко — кар’єрні зміни" },
      { name: "author", content: "Анна Саєнко" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Prata&family=Unbounded:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const standalone = STANDALONE_PAGES.includes(pathname.replace(/\/$/, ""));

  return (
    <QueryClientProvider client={queryClient}>
      <a className="skip-link" href="#main-content">
        Перейти до основного вмісту
      </a>
      {!standalone && <SiteHeader />}
      <Outlet />
      <ScrollReveal />
      {!standalone && <SiteFooter />}
    </QueryClientProvider>
  );
}
