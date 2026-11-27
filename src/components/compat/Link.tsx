/**
 * M0 compatibility shim for `next/link`.
 * Keeps baseline `<Link href="...">` markup unchanged while routing through
 * TanStack Router. Hash-only and external hrefs render a plain anchor,
 * matching Next.js behaviour for in-page anchors.
 */
import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
};

export default function Link({ href, children, ...rest }: LinkProps) {
  if (href.startsWith("#") || /^[a-z]+:/i.test(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  const [path, hash] = href.split("#");
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <RouterLink to={path as any} hash={hash} {...rest}>
      {children}
    </RouterLink>
  );
}
