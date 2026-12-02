import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { baselinePaths, memberNavigation } from "@/lib/baseline-routes";
import { isActivePath, legacyLinkRedirects, loginDestination, publicNavigation } from "@/lib/navigation";

const base = join(process.cwd(), "src/components/baseline");
const read = (p: string) => readFileSync(join(base, p), "utf8");

describe("M0.1 navigation", () => {
  it("every public navigation destination is an existing route", () => {
    for (const item of publicNavigation) expect(baselinePaths).toContain(item.to);
    expect(baselinePaths).toContain(loginDestination.to);
  });
  it("keeps all eight member destinations", () => {
    expect(memberNavigation.map((l) => l.href)).toEqual([
      "/member", "/member/congregation", "/member/events", "/member/sermons",
      "/member/announcements", "/member/daily-verse", "/member/almanak", "/member/reminders",
    ]);
  });
  it("sends the never-built /contact and /worship pages to home-page sections", () => {
    expect(legacyLinkRedirects["/contact"]).toMatchObject({ to: "/", hash: "contact" });
    expect(legacyLinkRedirects["/worship"]).toMatchObject({ to: "/", hash: "worship" });
    expect(read("home.tsx")).toContain('id="contact"');
    expect(read("home.tsx")).toContain('id="worship"');
  });
  it("marks only the exact current page active", () => {
    expect(isActivePath("/member", "/member")).toBe(true);
    expect(isActivePath("/member/events", "/member")).toBe(false);
    expect(isActivePath("/events/", "/events")).toBe(true);
  });
  it("public pages use the shared header and member pages never show public navigation", () => {
    for (const f of ["home", "about", "events", "sermons", "announcements", "reminders", "daily-verse", "almanak"]) {
      const s = read(`${f}.tsx`);
      expect(s).toContain("<PublicHeader />");
      expect(s).not.toContain("<header");
    }
    for (const f of readdirSync(join(base, "member"))) {
      const s = read(`member/${f}`);
      expect(s).not.toContain("PublicHeader");
      expect(s).not.toContain("<header");
    }
  });
});
