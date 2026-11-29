import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/sermons";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/sermons")({
  head: () => pageHead("Sermons", "Messages of faith, hope and Christian fellowship."),
  component: BaselinePage,
});
