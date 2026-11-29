import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/member/almanak";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/member/almanak")({
  head: () => pageHead("Member Almanak", "Almanak for the ELCSA member community."),
  component: BaselinePage,
});
