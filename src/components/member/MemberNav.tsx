import { Button } from "@/components/ui/button";
import Link from "@/components/compat/Link";
import { useState } from "react";
const links = [
  { label: "Dashboard", href: "/member" },
  { label: "My Congregation", href: "/member/congregation" },
  { label: "Events", href: "/member/events" },
  { label: "Sermons", href: "/member/sermons" },
  { label: "Announcements", href: "/member/announcements" },
  { label: "Daily Verse", href: "/member/daily-verse" },
  { label: "Almanak", href: "/member/almanak" },
  { label: "Reminders", href: "/member/reminders" },
];
export default function MemberNav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="relative">
      {/* Desktop Navigation */}
      <div className="glass hidden rounded-[2rem] p-3 md:block">
        <div className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#17202a]/70 transition hover:bg-white/30 hover:text-[#17202a]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Button variant="baseline" size="baseline"
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="glass flex w-full items-center justify-between rounded-[1.5rem] px-5 py-3.5 text-sm font-semibold text-[#17202a]"
        >
          <span>Member Menu</span>
          <span className="text-[#2a5689]">
            {open ? "✕" : "☰"}
          </span>
        </Button>
        {open && (
          <div className="glass absolute left-0 right-0 top-16 z-50 rounded-[1.75rem] p-3 shadow-[0_20px_50px_rgba(42,86,137,0.18)]">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}