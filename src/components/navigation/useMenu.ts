import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
/** Drawer state that closes on route change and Escape. */
export function useMenu() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });
  useEffect(() => { setOpen(false); }, [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return { open, setOpen, pathname, close: () => setOpen(false), toggle: () => setOpen((v) => !v) };
}
