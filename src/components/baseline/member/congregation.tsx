import Link from "@/components/compat/Link";
import MemberNav from "@/components/member/MemberNav";
import type { Member } from "@/lib/types";
import { getMemberOrganisation } from "@/lib/organisation";

export default function MemberCongregationPage({
  currentMember,
}: {
  currentMember: Member | null;
}) {

  const organisation = currentMember
    ? getMemberOrganisation(currentMember.id)
    : null;

  if (!organisation) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <p className="text-[#17202a]/60">
          Member organisation could not be found.
        </p>
      </main>
    );
  }

  const {
    member,
    congregation,
    parish,
    diocese,
  } = organisation;

  return (
    <main className="min-h-screen px-6 py-12 text-[#17202a]">
      <div className="mx-auto max-w-7xl">

        <MemberNav />

        <div className="mt-10">
          <Link
            href="/member"
            className="text-sm font-semibold text-[#477da4]"
          >
            ← Back to dashboard
          </Link>

          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
            My Congregation
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {congregation.name}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#17202a]/60">
            Your church organisation and membership information.
          </p>
        </div>

        <section className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="glass rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Member
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              {member.firstName} {member.lastName}
            </h2>

            <p className="mt-3 text-[#17202a]/60">
              {member.email}
            </p>
          </div>

          <div className="glass rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Organisation
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#17202a]/50">
                  Congregation
                </p>
                <p className="mt-1 font-semibold">
                  {congregation.name}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#17202a]/50">
                  Parish
                </p>
                <p className="mt-1 font-semibold">
                  {parish.name}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#17202a]/50">
                  Diocese
                </p>
                <p className="mt-1 font-semibold">
                  {diocese.name}
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}