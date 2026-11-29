/** Extracted from actual baseline page.tsx files at b4a31f8, not the future roadmap. */
export const baselinePaths = [
  "/", "/about", "/almanak", "/announcements", "/daily-verse", "/events",
  "/reminders", "/sermons", "/login", "/register", "/admin/registrations",
  "/member", "/member/congregation", "/member/events", "/member/sermons",
  "/member/announcements", "/member/daily-verse", "/member/almanak", "/member/reminders",
] as const;
export const baselineContentRoutes = [...baselinePaths, "/activate/$token"] as const;
export const memberNavigation = [
  { label: "Dashboard", href: "/member" },
  { label: "My Congregation", href: "/member/congregation" },
  { label: "Events", href: "/member/events" },
  { label: "Sermons", href: "/member/sermons" },
  { label: "Announcements", href: "/member/announcements" },
  { label: "Daily Verse", href: "/member/daily-verse" },
  { label: "Almanak", href: "/member/almanak" },
  { label: "Reminders", href: "/member/reminders" },
] as const;
export function baselinePath(path: string) {
  return baselinePaths.find((known) => known === path);
}
