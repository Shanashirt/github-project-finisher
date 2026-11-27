import MemberNav from "@/components/member/MemberNav";
import Link from "@/components/compat/Link";
import { getMemberOrganisation } from "@/lib/organisation";
import type { Member } from "@/lib/types";

export default function MemberPage({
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
    <main className="min-h-screen overflow-hidden px-6 py-12 text-[#17202a] lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mt-8">
          <MemberNav />
        </div>

        {/* Header */}
        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Member Portal
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Welcome, {member.firstName}.
            </h1>
          </div>

          <Link
            href="/"
            className="glass inline-flex w-fit rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Back to home
          </Link>
        </div>

        {/* Organisation */}
        <section className="mt-12">
          <div className="glass rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Your church
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              {congregation.name}
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">

              <div className="rounded-2xl bg-white/20 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#17202a]/50">
                  Congregation
                </p>

                <p className="mt-2 font-semibold">
                  {congregation.name}
                </p>
              </div>

              <div className="rounded-2xl bg-white/20 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#17202a]/50">
                  Parish
                </p>

                <p className="mt-2 font-semibold">
                  {parish.name}
                </p>
              </div>

              <div className="rounded-2xl bg-white/20 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#17202a]/50">
                  Diocese
                </p>

                <p className="mt-2 font-semibold">
                  {diocese.name}
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Portal Sections */}
        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          <article className="glass rounded-[2rem] p-7">
            <p className="text-sm font-semibold text-[#477da4]">
              01
            </p>

            <h3 className="mt-8 text-2xl font-semibold">
              Events
            </h3>

            <p className="mt-3 leading-7 text-[#17202a]/60">
              View events relevant to your congregation,
              parish and diocese.
            </p>
          </article>

          <article className="glass rounded-[2rem] p-7">
            <p className="text-sm font-semibold text-[#477da4]">
              02
            </p>

            <h3 className="mt-8 text-2xl font-semibold">
              Sermons
            </h3>

            <p className="mt-3 leading-7 text-[#17202a]/60">
              Access sermons and messages shared with your
              church community.
            </p>
          </article>

          <article className="glass rounded-[2rem] p-7">
            <p className="text-sm font-semibold text-[#477da4]">
              03
            </p>

            <h3 className="mt-8 text-2xl font-semibold">
              Announcements
            </h3>

            <p className="mt-3 leading-7 text-[#17202a]/60">
              Stay informed about announcements relevant to
              your organisation.
            </p>
          </article>

        </section>

      </div>
    </main>
  );
}