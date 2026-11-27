import Link from "@/components/compat/Link";
import JesusJourney from "@/components/journey/JesusJourney";

const events = [
  {
    date: "Coming soon",
    title: "Parish Events",
    description:
      "Stay connected with upcoming parish gatherings and activities.",
  },
  {
    date: "Coming soon",
    title: "Worship Gathering",
    description:
      "Join us as we gather together in worship and fellowship.",
  },
  {
    date: "Coming soon",
    title: "Community Fellowship",
    description:
      "Connect, fellowship and grow together as a parish community.",
  },
];

const sermons = [
  {
    category: "Latest Sermon",
    title: "Messages of Faith & Hope",
    description:
      "Explore sermons and messages designed to encourage faith, reflection and community.",
  },
  {
    category: "Teaching",
    title: "Growing Together",
    description:
      "Discover biblical teaching and encouragement for everyday life.",
  },
];

const ministries = [
  ["01", "Worship", "Come together in worship and reflection."],
  [
    "02",
    "Fellowship",
    "Build meaningful relationships within our community.",
  ],
  [
    "03",
    "Service",
    "Use your gifts to serve others and make a difference.",
  ],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden text-[#17202a]">

      {/* =========================================
          NAVIGATION
          ========================================= */}

      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">

          {/* Brand */}
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-[#17202a]"
          >
            ELCSA
            <span className="ml-2 font-normal text-[#17202a]/50">
              NYEZANE PARISH
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-[#17202a]/65 md:flex">
            <Link
  href="/about"
  className="transition hover:text-[#17202a]"
>
  About
</Link>
            <Link
              href="/worship"
              className="transition hover:text-[#17202a]"
            >
              Worship
            </Link>

            <a
              className="transition hover:text-[#17202a]"
              href="#events"
            >
              Events
            </a>

            <a
              className="transition hover:text-[#17202a]"
              href="#sermons"
            >
              Sermons
            </a>

            <a
              className="transition hover:text-[#17202a]"
              href="#contact"
            >
              Contact
            </a>
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/login"
            className="glass hidden rounded-full px-5 py-2.5 text-sm font-semibold text-[#17202a] md:block"
          >
            Login / Register
          </Link>

          {/* Mobile Navigation */}
          <details className="relative md:hidden">
            <summary
              className="glass flex cursor-pointer list-none items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#17202a] [&::-webkit-details-marker]:hidden"
            >
              Menu
              <span className="text-[#2a5689]">☰</span>
            </summary>

            {/* Mobile Glass Menu */}
            <div className="absolute right-0 top-14 w-64 rounded-[1.75rem] border border-white/50 bg-white/25 p-3 shadow-[0_20px_50px_rgba(42,86,137,0.18)] backdrop-blur-[24px]">

              <nav className="flex flex-col gap-1">

                <Link
                   href="/about"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  About
                </Link>

                <a
                  href="#worship"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  Worship
                </a>

                <a
                  href="#events"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  Events
                </a>

                <a
                  href="#sermons"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  Sermons
                </a>

                <a
                  href="#contact"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  Contact
                </a>

                <div className="my-2 h-px bg-white/30" />

                <a
                  href="#contact"
                  className="glass rounded-2xl px-5 py-3.5 text-center text-sm font-semibold text-[#17202a]"
                >
                  Join our community
                </a>

              </nav>
            </div>
          </details>

        </div>
      </header>


      {/* =========================================
          HERO
          ========================================= */}

      <section className="relative min-h-[760px] overflow-hidden">

        {/* Atmospheric light */}
        <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#8fb9d7]/30 blur-[110px]" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-white/30 blur-[100px]" />

        <div className="pointer-events-none absolute left-[45%] top-[18%] h-[280px] w-[280px] rounded-full bg-[#c0ebfd]/25 blur-[90px]" />

        <div className="relative z-10 mx-auto flex min-h-[760px] max-w-7xl items-center px-6 pb-20 pt-32 lg:px-8">

          <div className="grid w-full items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">

            {/* Welcome */}
            <div className="max-w-3xl">

              <p className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-[#477da4]">
                Evangelical Lutheran Church in Southern Africa
              </p>

              <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-[#17202a] sm:text-6xl lg:text-8xl">
                Welcome to
                <br />
                <span className="text-[#477da4]">
                  Nyezane Parish.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-7 text-[#17202a]/60 sm:text-lg">
                A community of worship, fellowship and purpose. Discover our
                parish, connect with our congregations and grow with us in
                faith.
              </p>

              {/* Hero Links */}
              <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">

                <a
                  href="#worship"
                  className="glass group rounded-[1.35rem] px-5 py-4 text-center text-sm font-semibold text-[#17202a]"
                >
                  <span>Worship</span>

                  <span className="ml-1 text-[#2a5689] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

                <Link
                  href="/sermons"
                  className="glass group rounded-[1.35rem] px-5 py-4 text-center text-sm font-semibold text-[#17202a]"
                >
                  <span>Sermons</span>

                  <span className="ml-1 text-[#2a5689] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <a
                  href="#events"
                  className="glass group rounded-[1.35rem] px-5 py-4 text-center text-sm font-semibold text-[#17202a]"
                >
                  <span>Events</span>

                  <span className="ml-1 text-[#2a5689] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

              </div>
            </div>


            {/* ELCSA Logo */}
            <div className="relative flex items-center justify-center lg:justify-end">

              <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#8fb9d7]/30 blur-[90px]" />

              <div className="glass relative flex aspect-square w-[min(78vw,520px)] items-center justify-center rounded-[3rem] p-10">

                <img
                  src="/branding/Evangelical_Lutheran_Church_in_Southern_Africa_Logo_Vector.svg_-removebg-preview.png"
                  alt="Evangelical Lutheran Church in Southern Africa"
                  className="relative z-10 h-auto w-full max-w-[440px] object-contain drop-shadow-[0_18px_25px_rgba(30,50,70,0.14)]"
                />

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================================
          INTRODUCTION
          ========================================= */}

      <section
        id="about"
        className="relative px-6 py-24 lg:px-8 lg:py-32"
      >

        <div className="pointer-events-none absolute right-[10%] top-20 h-64 w-64 rounded-full bg-white/20 blur-[90px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Our parish
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-[-0.03em] text-[#17202a] sm:text-5xl">
              A place to belong, believe and become.
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-lg leading-8 text-[#17202a]/60">
              Nyezane Parish is a community centred around worship, fellowship
              and service. This is where people come together, support one
              another and build a stronger community through faith.
            </p>
          </div>

        </div>
      </section>


      {/* =========================================
          WORSHIP
          ========================================= */}

      <section
        id="worship"
        className="relative px-6 py-24 lg:px-8 lg:py-32"
      >

        <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#8fb9d7]/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Worship
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#17202a] sm:text-5xl">
              Gather. Worship. Grow.
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#17202a]/60">
              Find your place within the parish community and take part in the
              life of the church.
            </p>

          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">

            {ministries.map(([number, title, description]) => (
              <article
                key={number}
                className="group glass rounded-[2rem] p-8 text-[#17202a]"
              >

                <span className="text-sm font-semibold text-[#477da4]">
                  {number}
                </span>

                <h3 className="mt-16 text-2xl font-semibold text-[#17202a]">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-[#17202a]/60">
                  {description}
                </p>

                <span className="mt-8 inline-block text-xl text-[#477da4] transition group-hover:translate-x-1">
                  →
                </span>

              </article>
            ))}

          </div>
        </div>
      </section>


      {/* =========================================
          EVENTS
          ========================================= */}

      <section
        id="events"
        className="relative px-6 py-24 lg:px-8 lg:py-32"
      >

        <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-white/25 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
                What&apos;s happening
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#17202a] sm:text-5xl">
                Upcoming events
              </h2>
            </div>

            <Link
              href="/events"
              className="text-sm font-semibold text-[#17202a] transition hover:text-[#477da4]"
            >
              View all events →
            </Link>

          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">

            {events.map((event) => (
              <article
                key={event.title}
                className="glass rounded-[2rem] p-7 text-[#17202a]"
              >

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#477da4]">
                  {event.date}
                </p>

                <h3 className="mt-8 text-2xl font-semibold">
                  {event.title}
                </h3>

                <p className="mt-3 leading-7 text-[#17202a]/60">
                  {event.description}
                </p>

              </article>
            ))}

          </div>
        </div>
      </section>


      {/* =========================================
          SERMONS
          ========================================= */}

      <section
        id="sermons"
        className="relative px-6 py-24 lg:px-8 lg:py-32"
      >

        <div className="pointer-events-none absolute left-[20%] top-20 h-72 w-72 rounded-full bg-[#8fb9d7]/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Messages
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#17202a] sm:text-5xl">
              Words that stay with you.
            </h2>

          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">

            {sermons.map((sermon) => (
              <article
                key={sermon.title}
                className="glass rounded-[2rem] p-8 text-[#17202a]"
              >

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#477da4]">
                  {sermon.category}
                </p>

                <h3 className="mt-8 text-2xl font-semibold">
                  {sermon.title}
                </h3>

                <p className="mt-3 max-w-lg leading-7 text-[#17202a]/60">
                  {sermon.description}
                </p>

                <Link
                  href="/sermons"
                  className="glass mt-8 inline-flex rounded-full px-5 py-2.5 text-sm font-medium text-[#17202a]"
                >
                  Explore sermons
                </Link>

              </article>
            ))}

          </div>
        </div>
      </section>


      {/* =========================================
          DAILY VERSE
          ========================================= */}

      <section className="relative px-6 py-24 lg:px-8 lg:py-28">

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25 blur-[120px]" />

        <div className="glass relative z-10 mx-auto max-w-4xl rounded-[2.5rem] px-8 py-16 text-center sm:px-12 lg:py-20">

          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#477da4]">
            Daily verse
          </p>

          <blockquote className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#17202a] sm:text-5xl">
            &ldquo;Be strong and courageous. Do not be afraid; do not be
            discouraged.&rdquo;
          </blockquote>

          <p className="mt-6 text-sm font-semibold text-[#17202a]/50">
            Joshua 1:9
          </p>

        </div>
      </section>


      {/* =========================================
          CONTACT CTA
          ========================================= */}

      <section
        id="contact"
        className="relative px-6 py-24 lg:px-8 lg:py-32"
      >

        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#17202a] px-8 py-16 text-center shadow-[0_20px_60px_rgba(20,30,40,0.16)] sm:px-12 lg:px-20 lg:py-24">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9cc5df]">
            Nyezane Parish
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            There is a place for you here.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/60">
            Connect with our parish community and discover how you can get
            involved.
          </p>

          <Link
            href="/contact"
            className="glass mt-9 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white"
          >
            Get in touch
          </Link>

        </div>
      </section>


      {/* =========================================
          JESUS JOURNEY
          ========================================= */}

      <JesusJourney />


      {/* =========================================
          FOOTER
          ========================================= */}

      <footer className="relative border-t border-[#dbe4eb] px-6 py-10 text-[#17202a]/55 lg:px-8">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm md:flex-row md:items-center">

          <p>
            ©️ {new Date().getFullYear()} ELCSA Nyezane Parish. All rights
            reserved.
          </p>

          <div className="flex gap-6">

            <Link
              href="/about"
              className="transition hover:text-[#17202a]"
            >
              About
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