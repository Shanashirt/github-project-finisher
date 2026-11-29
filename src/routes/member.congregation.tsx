import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import BaselinePage from "@/components/baseline/member/congregation";
import { getCurrentMemberFn } from "@/lib/legacy.functions";
import { pageHead } from "@/lib/page-head";
const currentMember = queryOptions({ queryKey: ["current-member"], queryFn: () => getCurrentMemberFn() });
export const Route = createFileRoute("/member/congregation")({
  head: () => pageHead("My Congregation", "ELCSA member organisation and congregation information."),
  loader: ({ context }) => context.queryClient.ensureQueryData(currentMember),
  component: MemberPage,
});
function MemberPage() {
  const { data } = useSuspenseQuery(currentMember);
  return <BaselinePage currentMember={data} />;
}
