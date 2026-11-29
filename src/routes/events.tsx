import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/events";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/events")({
  head: () => pageHead("Events", "Upcoming worship gatherings and church community events."),
  component: BaselinePage,
});
