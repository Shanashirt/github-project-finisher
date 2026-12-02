import NavLink from "./NavLink";
import { useMenu } from "./useMenu";
import { memberNavigation } from "@/lib/baseline-routes";
import { isActivePath, type NavItem } from "@/lib/navigation";

const brand: NavItem = { label: "ELCSA", to: "/member" };
const home: NavItem = { label: "← Back to parish home", to: "/" };
const items: NavItem[] = memberNavigation.map((l) => ({ label: l.label, to: l.href }));

/** Shared member portal navigation (M0.1) for every /member/* route. */
export default function MemberHeader() {
  const { open, toggle, close, pathname } = useMenu();
  return (
    <header className="absolute inset-x-0 top-0 z-50" data-testid="member-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6 lg:px-8">
        <NavLink item={brand} className="shrink-0 text-lg font-semibold tracking-tight text-[#17202a]">
          ELCSA
          <span className="ml-2 font-normal text-[#17202a]/50">MEMBER</span>
        </NavLink>

        <nav aria-label="Member" className="hidden items-center gap-4 text-sm font-medium text-[#17202a]/65 xl:flex">
          {items.map((item) => {
            const active = isActivePath(pathname, item.to);
            return (
              <NavLink key={item.to} item={item} current={active}
                className={active ? "text-[#17202a]" : "transition hover:text-[#17202a]"} />
            );
          })}
        </nav>

        <div className="relative xl:hidden">
          <button type="button" onClick={toggle} aria-expanded={open} aria-controls="member-menu"
            className="glass flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#17202a]">
            Member Menu
            <span aria-hidden="true" className="text-[#2a5689]">{open ? "✕" : "☰"}</span>
          </button>
          {open && (
            <div id="member-menu"
              className="absolute right-0 top-14 w-64 rounded-[1.75rem] border border-white/50 bg-white/60 p-3 shadow-[0_20px_50px_rgba(42,86,137,0.18)] backdrop-blur-[24px]">
              <nav aria-label="Member mobile" className="flex flex-col gap-1">
                {items.map((item) => {
                  const active = isActivePath(pathname, item.to);
                  return (
                    <NavLink key={item.to} item={item} onClick={close} current={active}
                      className={`rounded-2xl px-5 py-3.5 text-sm font-medium text-[#17202a] transition hover:bg-white/25${active ? " bg-white/20" : ""}`} />
                  );
                })}
                <div className="my-2 h-px bg-white/30" />
                <NavLink item={home} onClick={close}
                  className="rounded-2xl px-5 py-3.5 text-center text-sm font-medium text-[#17202a] transition hover:bg-white/25" />
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
