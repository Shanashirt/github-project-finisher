import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/register";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/register")({
  head: () => pageHead("Registration", "Request an ELCSA member account for administrator review."),
  component: BaselinePage,
});
