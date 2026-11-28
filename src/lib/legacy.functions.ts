/** No database migration or replacement records in M0. These boundaries fail closed. */
import { createServerFn } from "@tanstack/react-start";
import { DATABASE_PENDING, validateRegistration, validateActivation } from "./baseline-workflow";
import type { Member } from "./types";
const formData = (data: unknown) => {
  if (!(data instanceof FormData)) throw new Error("Expected form data.");
  return data;
};
export const loginFn = createServerFn({ method: "POST" }).inputValidator(formData).handler(async ({ data }) => {
  const email = String(data.get("email") ?? "").trim().toLowerCase();
  const password = String(data.get("password") ?? "");
  if (!email || !password) return { state: { error: "Email address and password are required." } };
  // No imported auth identities exist. Do not simulate an authenticated session.
  return { state: { error: "Sign-in is unavailable while existing account recovery is pending." } };
});
export const submitRegistrationFn = createServerFn({ method: "POST" }).inputValidator(formData).handler(async ({ data }) => {
  return { success: false, error: validateRegistration(data) ?? DATABASE_PENDING };
});
export const reviewRegistrationFn = createServerFn({ method: "POST" }).inputValidator(formData).handler(async () => {
  // Do not expose the baseline's unprotected write action against live records.
  throw new Error(DATABASE_PENDING);
});
export const activateAccountFn = createServerFn({ method: "POST" }).inputValidator(formData).handler(async ({ data }) => {
  return { state: { error: validateActivation(data) ?? "This activation link is invalid." } };
});
export const getCurrentMemberFn = createServerFn({ method: "GET" }).handler(async (): Promise<Member | null> => null);
