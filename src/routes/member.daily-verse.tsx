import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/member/daily-verse";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/member/daily-verse")({
  head: () => pageHead("Member Daily Verse", "Daily Verse for the ELCSA member community."),
  component: BaselinePage,
});
