/** Preserve baseline href markup; known pages use type-safe TanStack navigation. */
import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { baselinePath } from "@/lib/baseline-routes";
type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; children?: ReactNode };
export default function Link({ href, children, target, ...rest }: LinkProps) {
  const targetProps = target === undefined ? {} : { target };
  const path = baselinePath(href);
  if (path) return <RouterLink to={path} {...targetProps} {...rest}>{children}</RouterLink>;
  const activation = /^\/activate\/([^/?#]+)$/.exec(href);
  const token = activation?.[1];
  if (token) return <RouterLink to="/activate/$token" params={{ token }} {...targetProps} {...rest}>{children}</RouterLink>;
  // Hash/external links and known baseline defects (/contact, /worship) stay intact.
  // No new content route is invented to repair the original's missing targets.
  return <a href={href} {...targetProps} {...rest}>{children}</a>;
}
