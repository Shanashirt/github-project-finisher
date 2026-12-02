import PublicHeader from "@/components/navigation/PublicHeader";
import Link from "@/components/compat/Link";
import { almanak } from "@/lib/data/almanak";
import { filterContentForMember } from "@/lib/content-filter";

const memberId = "member-001";

export default function AlmanakPage() {
  const visibleEntries = filterContentForMember(memberId, almanak);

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
            Church calendar
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-[#17202a] sm:text-6xl lg:text-8xl">
            Plan,
            <br />
            <span className="text-[#477da4]">worship and gather.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#17202a]/60">
            Keep an eye on important worship services, fellowship gatherings
            and church activities throughout the year.
          </p>
        </div>
      </section>

      {/* =========================================
          ALMANAK
          ========================================= */}
      <section className="relative px-6 py-24 lg:px-8 lg:py-32">
        <div className="pointer-events-none absolute right-[5%] top-20 h-80 w-80 rounded-full bg-[#8fb9d7]/20 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Upcoming
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Your Almanak.
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#17202a]/60">
              Church activities shown here are filtered according to your
              organisational membership.
            </p>
          </div>

          {visibleEntries.length > 0 ? (
            <div className="mt-14 space-y-5">
              {visibleEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="glass rounded-[2rem] p-7 sm:p-9"
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex gap-6">
                      <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-white/30">
                        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#477da4]">
                          {new Date(entry.date).toLocaleDateString("en-ZA", {
                            month: "short",
                          })}
                        </span>

                        <span className="mt-1 text-2xl font-semibold">
                          {new Date(entry.date).getDate()}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#477da4]">
                          {entry.category}
                        </p>

                        <h3 className="mt-3 text-2xl font-semibold">
                          {entry.title}
                        </h3>

                        <p className="mt-2 max-w-2xl leading-7 text-[#17202a]/60">
                          {entry.description}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-sm font-medium text-[#17202a]/45">
                      {new Date(entry.date).toLocaleDateString("en-ZA", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="glass mt-14 rounded-[2rem] p-10 text-center">
              <h3 className="text-2xl font-semibold">
                No upcoming activities.
              </h3>

              <p className="mt-3 text-[#17202a]/60">
                New church activities will appear here when they become
                available to your community.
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
            Your church calendar
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            There is always a place for you.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/60">
            Worship, fellowship and service — stay connected to the life of
            your church.
          </p>

          <Link
            href="/events"
            className="glass mt-9 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white"
          >
            View events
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
            <Link href="/" className="transition hover:text-[#17202a]">
              Home
            </Link>

            <Link href="/contact" className="transition hover:text-[#17202a]">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}