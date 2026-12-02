import { createFileRoute, Outlet } from "@tanstack/react-router";
import MemberHeader from "@/components/navigation/MemberHeader";
export const Route = createFileRoute("/member")({ component: MemberShell });
function MemberShell() {
  return (<><MemberHeader /><Outlet /></>);
}
