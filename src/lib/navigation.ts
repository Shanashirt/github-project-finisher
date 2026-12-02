/** M0.1 approved navigation destinations. Only existing routes or existing home-page sections. */
export type NavItem = { label: string; to: string; hash?: string };
export const publicNavigation: readonly NavItem[] = [
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Sermons", to: "/sermons" },
  { label: "Announcements", to: "/announcements" },
  { label: "Reminders", to: "/reminders" },
  { label: "Daily Verse", to: "/daily-verse" },
  { label: "Almanak", to: "/almanak" },
];
export const contactDestination: NavItem = { label: "Get in touch", to: "/", hash: "contact" };
export const worshipDestination: NavItem = { label: "Worship", to: "/", hash: "worship" };
export const loginDestination: NavItem = { label: "Login / Register", to: "/login" };
/** Baseline links that pointed at pages that never existed now point at the home-page section holding that content. */
export const legacyLinkRedirects: Record<string, NavItem> = {
  "/contact": contactDestination,
  "/worship": worshipDestination,
};
export function isActivePath(pathname: string, to: string) {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return clean === to;
}
