/** Preserve baseline href markup; known pages use type-safe TanStack navigation. */
import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { baselinePath } from "@/lib/baseline-routes";
import { legacyLinkRedirects } from "@/lib/navigation";
type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; children?: ReactNode };
export default function Link({ href, children, target, ...rest }: LinkProps) {
  const targetProps = target === undefined ? {} : { target };
  const path = baselinePath(href);
  if (path) return <RouterLink to={path} {...targetProps} {...rest}>{children}</RouterLink>;
  const activation = /^\/activate\/([^/?#]+)$/.exec(href);
  const token = activation?.[1];
  if (token) return <RouterLink to="/activate/$token" params={{ token }} {...targetProps} {...rest}>{children}</RouterLink>;
  // M0.1: /contact and /worship never existed; they open the matching home-page section.
  const redirect = legacyLinkRedirects[href];
  if (redirect?.hash) return <RouterLink to="/" hash={redirect.hash} {...targetProps} {...rest}>{children}</RouterLink>;
  return <a href={href} {...targetProps} {...rest}>{children}</a>;
}
