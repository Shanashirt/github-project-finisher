import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/member/reminders";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/member/reminders")({
  head: () => pageHead("Member Reminders", "Reminders for the ELCSA member community."),
  component: BaselinePage,
});
