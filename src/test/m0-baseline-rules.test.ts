import { describe, expect, it } from "vitest";
import { getMemberOrganisation } from "@/lib/organisation";
import { canMemberSeeContent } from "@/lib/visibility";
import { filterContentForMember } from "@/lib/content-filter";
import { events } from "@/lib/data/events";
import { ACTIVATION_DURATION_MS, isActivationUsable, validateActivation, validateRegistration } from "@/lib/baseline-workflow";
function registration(role: string) {
 const form = new FormData();
 for (const [key,value] of Object.entries({ firstName: "Verification", lastName: "Only", email: "verification@example.test", requestedRole: role, congregationId: "congregation-003" })) form.set(key,value);
 return form;
}
describe("M0 baseline business rules (no database writes)", () => {
 it("retains the full church organisation chain for the source fixture", () => {
  const org = getMemberOrganisation("member-001");
  expect(org?.member.congregationId).toBe("congregation-003");
  expect(org?.congregation.parishId).toBe("parish-001");
  expect(org?.parish.dioceseId).toBe("diocese-001");
  expect(getMemberOrganisation("unknown")).toBeNull();
 });
 it.each(["member", "secretary", "pastor"])("retains requested role %s", role => expect(validateRegistration(registration(role))).toBeNull());
 it("does not allow registration to request congregation_admin", () => {
  expect(validateRegistration(registration("congregation_admin"))).toBe("Invalid registration role.");
 });
 it("keeps content confined to the source member's organisational scopes", () => {
  expect(canMemberSeeContent("member-001", "elcsa")).toBe(true);
  expect(canMemberSeeContent("member-001", "diocese", "diocese-001")).toBe(true);
  expect(canMemberSeeContent("member-001", "parish", "parish-001")).toBe(true);
  expect(canMemberSeeContent("member-001", "congregation", "congregation-003")).toBe(true);
  expect(canMemberSeeContent("member-001", "congregation", "congregation-001")).toBe(false);
  expect(canMemberSeeContent("unknown", "elcsa")).toBe(false);
  expect(filterContentForMember("member-001", events).map(x => x.id)).toEqual(["event-001", "event-002", "event-003", "event-004"]);
 });
 it("requires an eight-character password at activation", () => {
  const form=new FormData(); form.set("token","verification-only");
  form.set("password","1234567"); form.set("confirmPassword","1234567");
  expect(validateActivation(form)).toBe("Password must contain at least 8 characters.");
  form.set("password","12345678");form.set("confirmPassword","12345678");
  expect(validateActivation(form)).toBeNull();
 });
 it("rejects mismatched confirmation", () => {
  const form=new FormData();form.set("token","verification-only");form.set("password","12345678");form.set("confirmPassword","abcdefgh");
  expect(validateActivation(form)).toBe("Passwords do not match.");
 });
 it("expires activation at exactly 24 hours", () => {
  const start=Date.parse("2026-11-25T13:06:00Z");
  const token={ used:false, expiresAt:new Date(start+ACTIVATION_DURATION_MS).toISOString() };
  expect(isActivationUsable(token,start+24*60*60*1000-1)).toBe(true);
  expect(isActivationUsable(token,start+24*60*60*1000)).toBe(false);
 });
 it("never allows a used activation link to be reused", () => {
  expect(isActivationUsable({used:true,expiresAt:"2026-11-26T13:06:00Z"},Date.parse("2026-11-25T13:06:00Z"))).toBe(false);
 });
});
