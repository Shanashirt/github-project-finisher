import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/login";
import { pageHead } from "@/lib/page-head";
import AuthHeader from "@/components/navigation/AuthHeader";
export const Route = createFileRoute("/login")({
  head: () => pageHead("Sign In", "Sign in to your ELCSA member account."),
  component: Page,
});
function Page() {
  return (<><AuthHeader section="SIGN IN" /><BaselinePage /></>);
}
