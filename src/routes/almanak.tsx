import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/almanak";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/almanak")({
  head: () => pageHead("Almanak", "Nyezane Parish church calendar, worship services and fellowship gatherings."),
  component: BaselinePage,
});
