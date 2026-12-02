import PublicHeader from "@/components/navigation/PublicHeader";
import Link from "@/components/compat/Link";
import { sermons } from "@/lib/data/sermons";
import { filterContentForMember } from "@/lib/content-filter";

const memberId = "member-001";

export default function SermonsPage() {
  const visibleSermons = filterContentForMember(memberId, sermons);

  return (
    <main className="min-h-screen overflow-hidden text-[#17202a]">
      {/* =========================================
          NAVIGATION
          ========================================= */}
      <PublicHeader />

      {/* =========================================
          HERO
          ========================================= */}
      <section className="relative overflow-hidden px-6 pb-24 pt-40 lg:px-8 lg:pb-32 lg:pt-52">
        <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#8fb9d7]/30 blur-[110px]" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-white/30 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#477da4]">
            Your sermons
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-[#17202a] sm:text-6xl lg:text-8xl">
            Listen,
            <br />
            <span className="text-[#477da4]">
              reflect and grow.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#17202a]/60">
            Explore sermons available to you through ELCSA, your diocese,
            parish and congregation.
          </p>
        </div>
      </section>

      {/* =========================================
          SERMONS
          ========================================= */}
      <section className="relative px-6 py-24 lg:px-8 lg:py-32">
        <div className="pointer-events-none absolute right-[5%] top-20 h-80 w-80 rounded-full bg-[#8fb9d7]/20 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Words for the journey
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Recent sermons.
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#17202a]/60">
              Sermons shown here are filtered according to your
              organisational membership.
            </p>
          </div>

          {visibleSermons.length > 0 ? (
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleSermons.map((sermon) => (
                <article
                  key={sermon.id}
                  className="glass rounded-[2rem] p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#477da4]">
                    {sermon.date}
                  </p>

                  <h3 className="mt-8 text-2xl font-semibold">
                    {sermon.title}
                  </h3>

                  <p className="mt-3 leading-7 text-[#17202a]/60">
                    {sermon.description}
                  </p>

                  <div className="mt-8 h-px bg-[#17202a]/10" />

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#17202a]/40">
                    ELCSA Nyezane Parish
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="glass mt-14 rounded-[2rem] p-10 text-center">
              <h3 className="text-2xl font-semibold">
                No sermons available yet.
              </h3>

              <p className="mt-3 text-[#17202a]/60">
                New sermons will appear here when they become available to
                your community.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* =========================================
          COMMUNITY CTA
          ========================================= */}
      <section className="relative px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#17202a] px-8 py-16 text-center shadow-[0_20px_60px_rgba(20,30,40,0.16)] sm:px-12 lg:px-20 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9cc5df]">
            Your parish community
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            Grow together in faith.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/60">
            Stay connected to the Word and continue your journey with the
            ELCSA community.
          </p>

          <Link
            href="/events"
            className="glass mt-9 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white"
          >
            View upcoming events
          </Link>
        </div>
      </section>

      {/* =========================================
          FOOTER
          ========================================= */}
      <footer className="relative border-t border-[#dbe4eb] px-6 py-10 text-[#17202a]/55 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} ELCSA Nyezane Parish. All rights
            reserved.
          </p>

          <div className="flex gap-6">
            <Link
              href="/"
              className="transition hover:text-[#17202a]"
            >
              Home
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-[#17202a]"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}