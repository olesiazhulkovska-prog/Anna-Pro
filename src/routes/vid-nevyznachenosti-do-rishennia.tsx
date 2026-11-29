import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address of «Обираю між варіантами» — kept so existing links keep working.
export const Route = createFileRoute("/vid-nevyznachenosti-do-rishennia")({
  beforeLoad: () => {
    throw redirect({ to: "/obyraiu-mizh-variantamy", replace: true, statusCode: 301 });
  },
});
