import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { baselineContentRoutes, memberNavigation } from "@/lib/baseline-routes";
import { routeTree } from "@/routeTree.gen";
describe("M0 authorised route coverage", () => {
 it("retains exactly 20 baseline content routes including member reminders", () => {
  expect(new Set(baselineContentRoutes).size).toBe(20);
  expect(baselineContentRoutes).toContain("/announcements");
  expect(baselineContentRoutes).toContain("/member/reminders");
 });
 it.each(baselineContentRoutes)("resolves baseline page %s", (path) => {
  const router=createRouter({routeTree,context:{queryClient:new QueryClient()}});
  const matches=router.matchRoutes(path.replace("$token","verification-only"));
  expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  expect(matches.at(-1)?.pathname.replace(/\/$/, "") || "/").toBe(path.replace("$token","verification-only"));
 });
 it("keeps the eight member destinations without inventing sections", () => {
  expect(memberNavigation.map(x=>x.href)).toEqual(["/member","/member/congregation","/member/events","/member/sermons","/member/announcements","/member/daily-verse","/member/almanak","/member/reminders"]);
 });
});
