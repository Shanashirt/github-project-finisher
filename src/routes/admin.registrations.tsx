import { createFileRoute } from "@tanstack/react-router";
import BaselinePage from "@/components/baseline/admin-registrations";
import { pageHead } from "@/lib/page-head";
import AuthHeader from "@/components/navigation/AuthHeader";
export const Route = createFileRoute("/admin/registrations")({
  head: () => pageHead("Registration Administration", "Review ELCSA congregation registration requests."),
  component: AdminPage,
});
function AdminPage() { return (<><AuthHeader section="ADMIN" /><BaselinePage registrationRequests={[]} unavailable /></>); }
