import Link from "@/components/compat/Link";
import type { ReactNode } from "react";
import type { Member } from "@/lib/types";
import { MemberProvider } from "@/components/member/MemberContext";
import { getMemberOrganisation } from "@/lib/organisation";
export default function MemberLayout({
  children, currentMember,
}: {
  children: ReactNode;
  currentMember: Member | null;
}) {
  const organisation = currentMember
    ? getMemberOrganisation(currentMember.id)
    : null;
  if (!organisation) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-[#17202a]">
        <p className="text-[#17202a]/60">
          Member organisation could not be found.
        </p>
      </main>
    );
  }
  return (
    <MemberProvider organisation={organisation}>
      <div className="min-h-screen text-[#17202a]">
        <header className="sticky top-0 z-50 border-b border-white/40 bg-white/30 backdrop-blur-[24px]">
          <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
            <div className="flex items-center justify-between gap-6">
              <Link
                href="/member"
                className="shrink-0 text-lg font-semibold tracking-tight"
              >
                ELCSA
                <span className="ml-2 font-normal text-[#17202a]/50">
                  MEMBER
                </span>
              </Link>
              <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
                <Link
                  href="/member"
                  className="transition hover:text-[#477da4]"
                >
                  Dashboard
                </Link>
                <Link
                  href="/member/congregation"
                  className="transition hover:text-[#477da4]"
                >
                  My Congregation
                </Link>
                <Link
                  href="/member/events"
                  className="transition hover:text-[#477da4]"
                >
                  Events
                </Link>
                <Link
                  href="/member/sermons"
                  className="transition hover:text-[#477da4]"
                >
                  Sermons
                </Link>
                <Link
                  href="/member/announcements"
                  className="transition hover:text-[#477da4]"
                >
                  Announcements
                </Link>
                <Link
                  href="/member/reminders"
                  className="transition hover:text-[#477da4]"
                >
                  Reminders
                </Link>
                <Link
                  href="/member/daily-verse"
                  className="transition hover:text-[#477da4]"
                >
                  Daily Verse
                </Link>
                <Link
                  href="/member/almanak"
                  className="transition hover:text-[#477da4]"
                >
                  Almanak
                </Link>
              </nav>
              <details className="relative md:hidden">
                <summary className="glass flex cursor-pointer list-none items-center gap-2 rounded-full px-4 py-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  Menu
                  <span className="text-[#477da4]">☰</span>
                </summary>
                <div className="absolute right-0 top-12 w-64 rounded-[1.75rem] border border-white/50 bg-white/40 p-3 shadow-[0_20px_50px_rgba(42,86,137,0.18)] backdrop-blur-[24px]">
                  <nav className="flex flex-col gap-1">
                    <Link
                      href="/member"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/member/congregation"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      My Congregation
                    </Link>
                    <Link
                      href="/member/events"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      Events
                    </Link>
                    <Link
                      href="/member/sermons"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      Sermons
                    </Link>
                    <Link
                      href="/member/announcements"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      Announcements
                    </Link>
                    <Link
                      href="/member/reminders"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      Reminders
                    </Link>
                    <Link
                      href="/member/daily-verse"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      Daily Verse
                    </Link>
                    <Link
                      href="/member/almanak"
                      className="rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-white/30"
                    >
                      Almanak
                    </Link>
                  </nav>
                </div>
              </details>
            </div>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </MemberProvider>
  );
}