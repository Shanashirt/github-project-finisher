import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/announcements";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/announcements")({
  head: () => pageHead("Announcements", "News, updates and notices from the ELCSA church community."),
  component: BaselinePage,
});
