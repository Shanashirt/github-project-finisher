import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/reminders";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/reminders")({
  head: () => pageHead("Reminders", "Worship and fellowship reminders for the ELCSA community."),
  component: BaselinePage,
});
