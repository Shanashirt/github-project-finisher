import PublicHeader from "@/components/navigation/PublicHeader";
import Link from "@/components/compat/Link";
import { dailyVerses } from "@/lib/data/daily-verse";

export default function DailyVersePage() {
  const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Johannesburg",
}).format(new Date());

  const verse =
    dailyVerses.find((item) => item.date === today) ??
    dailyVerses[dailyVerses.length - 1];

  if (!verse) return null;

  return (
    <main className="min-h-screen overflow-hidden text-[#17202a]">
      {/* =========================================
          NAVIGATION
          ========================================= */}
      <PublicHeader />

      {/* =========================================
          HERO
          ========================================= */}
      <section className="relative overflow-hidden px-6 pb-20 pt-40 lg:px-8 lg:pb-28 lg:pt-52">
        <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#8fb9d7]/30 blur-[110px]" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-white/30 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#477da4]">
            Word for today
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-[#17202a] sm:text-6xl lg:text-8xl">
            Daily
            <br />
            <span className="text-[#477da4]">verse.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#17202a]/60">
            Take a moment each day to reflect on God&apos;s Word and carry
            its message with you.
          </p>
        </div>
      </section>

      {/* =========================================
          VERSE
          ========================================= */}
      <section className="relative px-6 py-24 lg:px-8 lg:py-32">
        <div className="pointer-events-none absolute right-[5%] top-20 h-80 w-80 rounded-full bg-[#8fb9d7]/20 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="glass rounded-[2.5rem] p-8 sm:p-12 lg:p-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              {verse.date}
            </p>

            <blockquote className="mt-10 text-3xl font-medium leading-[1.2] tracking-[-0.025em] text-[#17202a] sm:text-4xl lg:text-5xl">
              &ldquo;{verse.verse}&rdquo;
            </blockquote>

            <p className="mt-8 text-lg font-semibold text-[#477da4]">
              {verse.reference}
            </p>

            <div className="my-10 h-px bg-[#17202a]/10" />

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#17202a]/40">
              Reflection
            </p>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#17202a]/60">
              {verse.reflection}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          COMMUNITY CTA
          ========================================= */}
      <section className="relative px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#17202a] px-8 py-16 text-center shadow-[0_20px_60px_rgba(20,30,40,0.16)] sm:px-12 lg:px-20 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9cc5df]">
            Your daily journey
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            Carry the Word with you.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/60">
            Explore sermons, events and the life of your church community.
          </p>

          <Link
            href="/sermons"
            className="glass mt-9 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white"
          >
            Explore sermons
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