import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/member/announcements";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/member/announcements")({
  head: () => pageHead("Member Announcements", "Announcements for the ELCSA member community."),
  component: BaselinePage,
});
