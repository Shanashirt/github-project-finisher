import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/member/sermons";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/member/sermons")({
  head: () => pageHead("Member Sermons", "Sermons for the ELCSA member community."),
  component: BaselinePage,
});
