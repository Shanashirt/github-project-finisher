import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { NavItem } from "@/lib/navigation";
type Props = { item: NavItem; className?: string; onClick?: () => void; children?: ReactNode; current?: boolean };
export default function NavLink({ item, className, onClick, children, current }: Props) {
  const extra = {
    ...(className === undefined ? {} : { className }),
    ...(onClick === undefined ? {} : { onClick }),
    ...(current ? { "aria-current": "page" as const } : {}),
  };
  if (item.hash) return <Link to="/" hash={item.hash} activeOptions={{ exact: true, includeHash: true }} {...extra}>{children ?? item.label}</Link>;
  return <Link to={item.to} activeOptions={{ exact: true }} {...extra}>{children ?? item.label}</Link>;
}
