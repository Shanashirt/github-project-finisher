import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/home";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/")({
  head: () => pageHead("Home", "Welcome to ELCSA Nyezane Parish \u2014 a community of worship, fellowship and purpose."),
  component: BaselinePage,
});
