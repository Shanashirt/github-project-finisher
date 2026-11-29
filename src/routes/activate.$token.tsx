import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/activate";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/activate/$token")({
  head: () => pageHead("Account Activation", "Activate your ELCSA member account and choose your first password."),
  component: ActivationPage,
});
function ActivationPage() {
  const { token } = Route.useParams();
  return <BaselinePage token={token} activationToken={null} user={null} member={null} />;
}
