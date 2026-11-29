import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/member/events";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/member/events")({
  head: () => pageHead("Member Events", "Events for the ELCSA member community."),
  component: BaselinePage,
});
