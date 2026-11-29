import Link from "@/components/compat/Link";

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden text-[#17202a]">

      {/* =========================================
          NAVIGATION
          ========================================= */}

      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">

          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-[#17202a]"
          >
            ELCSA
            <span className="ml-2 font-normal text-[#17202a]/50">
              NYEZANE PARISH
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#17202a]/65 md:flex">
            <Link
              href="/about"
              className="text-[#17202a]"
            >
              About
            </Link>

            <Link
              href="/events"
              className="transition hover:text-[#17202a]"
            >
              Events
            </Link>

            <Link
              href="/sermons"
              className="transition hover:text-[#17202a]"
            >
              Sermons
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-[#17202a]"
            >
              Contact
            </Link>
          </nav>

          <Link
            href="/contact"
            className="glass hidden rounded-full px-5 py-2.5 text-sm font-semibold text-[#17202a] md:block"
          >
            Join our community
          </Link>

          <details className="relative md:hidden">
            <summary className="glass flex cursor-pointer list-none items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#17202a] [&::-webkit-details-marker]:hidden">
              Menu
              <span className="text-[#2a5689]">☰</span>
            </summary>

            <div className="absolute right-0 top-14 w-64 rounded-[1.75rem] border border-white/50 bg-white/25 p-3 shadow-[0_20px_50px_rgba(42,86,137,0.18)] backdrop-blur-[24px]">

              <nav className="flex flex-col gap-1">

                <Link
                  href="/about"
                  className="rounded-2xl bg-white/20 px-5 py-3.5 text-sm font-medium text-[#17202a]"
                >
                  About
                </Link>

                <Link
                  href="/events"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  Events
                </Link>

                <Link
                  href="/sermons"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  Sermons
                </Link>

                <Link
                  href="/contact"
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  Contact
                </Link>

                <div className="my-2 h-px bg-white/30" />

                <Link
                  href="/contact"
                  className="glass rounded-2xl px-5 py-3.5 text-center text-sm font-semibold text-[#17202a]"
                >
                  Join our community
                </Link>

              </nav>

            </div>
          </details>

        </div>
      </header>


      {/* =========================================
          HERO
          ========================================= */}

      <section className="relative overflow-hidden px-6 pb-24 pt-40 lg:px-8 lg:pb-32 lg:pt-52">

        <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#8fb9d7]/30 blur-[110px]" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-white/30 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">

          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#477da4]">
            About Nyezane Parish
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-[#17202a] sm:text-6xl lg:text-8xl">
            A place to belong,
            <br />
            <span className="text-[#477da4]">
              believe and become.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#17202a]/60">
            Nyezane Parish is a community of worship, fellowship and service,
            bringing people together through faith and a shared commitment to
            one another.
          </p>

        </div>
      </section>


      {/* =========================================
          OUR PARISH
          ========================================= */}

      <section className="relative px-6 py-24 lg:px-8 lg:py-32">

        <div className="pointer-events-none absolute right-[10%] top-20 h-72 w-72 rounded-full bg-[#8fb9d7]/20 blur-[100px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Our parish
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Faith lived together.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-[#17202a]/60">

            <p>
              Nyezane Parish is part of the Evangelical Lutheran Church in
              Southern Africa, serving a community centred around Christian
              faith, worship and fellowship.
            </p>

            <p>
              Our parish brings together congregations, families and
              individuals who share a desire to worship God, support one
              another and serve the wider community.
            </p>

            <p>
              Whether through worship, fellowship, ministry or service, there
              is a place for everyone to participate and grow.
            </p>

          </div>

        </div>
      </section>


      {/* =========================================
          VALUES
          ========================================= */}

      <section className="relative px-6 py-24 lg:px-8 lg:py-32">

        <div className="relative z-10 mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              What guides us
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Worship. Fellowship. Service.
            </h2>

          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">

            <article className="glass rounded-[2rem] p-8">

              <span className="text-sm font-semibold text-[#477da4]">
                01
              </span>

              <h3 className="mt-16 text-2xl font-semibold">
                Worship
              </h3>

              <p className="mt-3 leading-7 text-[#17202a]/60">
                We gather together to worship God, reflect on His Word and
                strengthen our faith.
              </p>

            </article>


            <article className="glass rounded-[2rem] p-8">

              <span className="text-sm font-semibold text-[#477da4]">
                02
              </span>

              <h3 className="mt-16 text-2xl font-semibold">
                Fellowship
              </h3>

              <p className="mt-3 leading-7 text-[#17202a]/60">
                We believe in building meaningful relationships and supporting
                one another as a church family.
              </p>

            </article>


            <article className="glass rounded-[2rem] p-8">

              <span className="text-sm font-semibold text-[#477da4]">
                03
              </span>

              <h3 className="mt-16 text-2xl font-semibold">
                Service
              </h3>

              <p className="mt-3 leading-7 text-[#17202a]/60">
                We use our gifts and resources to serve others and make a
                positive difference in our communities.
              </p>

            </article>

          </div>

        </div>
      </section>


      {/* =========================================
          CONGREGATIONS
          ========================================= */}

      <section className="relative px-6 py-24 lg:px-8 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#477da4]">
              Our community
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Our congregations.
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#17202a]/60">
              Nyezane Parish brings together congregations across the
              surrounding communities.
            </p>

          </div>


          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Amatigulu",
              "Mvutshini",
              "Nyezane",
              "Dokodweni",
              "Mlalazi",
              "Mangethe",
              "Thembelihle",
            ].map((congregation, index) => (
              <div
                key={congregation}
                className="glass rounded-[1.75rem] p-6"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#477da4]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-8 text-xl font-semibold">
                  {congregation}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =========================================
          CTA
          ========================================= */}

      <section className="relative px-6 py-24 lg:px-8 lg:py-32">

        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#17202a] px-8 py-16 text-center shadow-[0_20px_60px_rgba(20,30,40,0.16)] sm:px-12 lg:px-20 lg:py-24">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9cc5df]">
            Nyezane Parish
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl">
            There is a place for you here.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/60">
            Come worship with us, connect with our community and discover how
            you can become part of the life of Nyezane Parish.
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