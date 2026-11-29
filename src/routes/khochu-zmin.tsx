import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/khochu-zmin")({
  beforeLoad: () => {
    throw redirect({ to: "/uperlasia-v-steliu", replace: true });
  },
});
