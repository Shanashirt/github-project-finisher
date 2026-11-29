import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/daily-verse";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/daily-verse")({
  head: () => pageHead("Daily Verse", "A daily scripture and reflection for the ELCSA community."),
  component: BaselinePage,
});
