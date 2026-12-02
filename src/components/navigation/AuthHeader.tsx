import NavLink from "./NavLink";
import type { NavItem } from "@/lib/navigation";

const brand: NavItem = { label: "ELCSA", to: "/" };
const home: NavItem = { label: "← Back to parish home", to: "/" };

/** Minimal header for sign-in, registration, activation and administration pages (M0.1). */
export default function AuthHeader({ section }: { section: string }) {
  return (
    <header className="px-6 pt-6 lg:px-8" data-testid="auth-header">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <NavLink item={brand} className="min-w-0 truncate text-lg font-semibold tracking-tight text-[#17202a]">
          ELCSA
          <span className="ml-2 font-normal text-[#17202a]/50">{section}</span>
        </NavLink>
        <NavLink item={home} className="glass shrink-0 rounded-full px-4 py-2 text-sm font-medium text-[#17202a]" />
      </div>
    </header>
  );
}
