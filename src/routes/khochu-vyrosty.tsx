import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/khochu-vyrosty")({
  beforeLoad: () => {
    throw redirect({ to: "/uperlasia-v-steliu", replace: true });
  },
});
