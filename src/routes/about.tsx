import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/about";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/about")({
  head: () => pageHead("About", "About the worship, fellowship, service and congregations of Nyezane Parish."),
  component: BaselinePage,
});
