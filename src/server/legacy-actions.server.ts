/**
 * Server-side ports of the baseline Next.js server actions (b4a31f8).
 * Logic, validation order, and messages are preserved 1:1. Next's `redirect()` is
 * expressed as a returned `redirectTo`, which the client wrapper follows.
 * SQLite statements map onto the in-memory tables in legacy-db.server.ts.
 */
import { promisify } from "node:util";
import crypto, { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { users } from "@/lib/data/users";
import { members } from "@/lib/data/organisation";
import { activationTokens } from "@/lib/data/activation-tokens";
import type { UserRole } from "@/lib/types";
import type { AdminRegistrationRow } from "@/lib/legacy-store-types";
import { createSession } from "./session.server";
import { db } from "./legacy-db.server";

const scrypt = promisify(scryptCallback) as (p: string, s: string, k: number) => Promise<Buffer>;

export type LoginState = { error: string | null };
export type ActivationState = { error: string | null };
export type ActionResult<S> = { state: S; redirectTo?: string };

async function verifyPassword(passwordHash: string, password: string) {
  const separatorIndex = passwordHash.indexOf(":");
  if (separatorIndex === -1) return "config" as const;
  const salt = passwordHash.slice(0, separatorIndex);
  const storedHash = passwordHash.slice(separatorIndex + 1);
  const derivedKey = await scrypt(password, salt, 64);
  const storedKey = Buffer.from(storedHash, "hex");
  return storedKey.length === derivedKey.length && timingSafeEqual(storedKey, derivedKey);
}

/** src/app/login/actions.ts (email login, used by /login). */
export async function login(formData: FormData): Promise<ActionResult<LoginState>> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { state: { error: "Email address and password are required." } };
  const member = members.find((item) => item.email.toLowerCase() === email);
  if (!member) return { state: { error: "Invalid email address or password." } };
  const user = users.find((item) => item.memberId === member.id);
  if (!user) return { state: { error: "No user account is associated with this email address." } };
  if (!user.active) return { state: { error: "This account has not been activated." } };
  if (!user.passwordHash) return { state: { error: "This account does not have a password yet." } };
  const ok = await verifyPassword(user.passwordHash, password);
  if (ok === "config") return { state: { error: "Invalid account password configuration." } };
  if (!ok) return { state: { error: "Invalid email address or password." } };
  await createSession(user.id);
  return { state: { error: null }, redirectTo: "/member" };
}

/** src/app/login/action.ts (User ID login). Unreferenced in the baseline UI; preserved. */
export async function loginByUserId(formData: FormData): Promise<ActionResult<LoginState>> {
  const userId = String(formData.get("userId") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!userId || !password) throw new Error("User ID and password are required.");
  const user = users.find((item) => item.userId.toLowerCase() === userId.toLowerCase());
  if (!user) throw new Error("Invalid User ID or password.");
  if (!user.active) throw new Error("This account has not been activated.");
  if (!user.passwordHash) throw new Error("This account does not have a password yet.");
  const ok = await verifyPassword(user.passwordHash, password);
  if (ok === "config") throw new Error("Invalid account password configuration.");
  if (!ok) throw new Error("Invalid User ID or password.");
  await createSession(user.id);
  return { state: { error: null }, redirectTo: "/member" };
}

/** src/app/register/actions.ts */
export async function submitRegistrationRequest(formData: FormData) {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const requestedRole = String(formData.get("requestedRole") ?? "") as UserRole;
  const congregationId = String(formData.get("congregationId") ?? "");
  if (!firstName || !lastName || !email || !requestedRole || !congregationId) {
    throw new Error("Please complete all registration fields.");
  }
  const allowedRoles: UserRole[] = ["pastor", "secretary", "member"];
  if (!allowedRoles.includes(requestedRole)) throw new Error("Invalid registration role.");
  const existingRequest = db.registration_requests.find(
    (r) => r.email.toLowerCase() === email.toLowerCase() && r.status === "pending",
  );
  if (existingRequest) throw new Error("A pending registration request already exists for this email.");
  db.registration_requests.push({
    id: `registration-${Date.now()}`,
    first_name: firstName,
    last_name: lastName,
    email,
    congregation_id: congregationId,
    password_hash: "",
    requested_role: requestedRole,
    status: "pending",
    activation_link: null,
    review_note: null,
    reviewed_by: null,
    created_at: new Date().toISOString(),
    reviewed_at: null,
  });
  return { success: true };
}

const adminId = "admin-003";
const adminCongregationId = "congregation-003";

/** Query from src/app/admin/registrations/page.tsx */
export function listAdminRegistrations(): AdminRegistrationRow[] {
  return db.registration_requests
    .filter((r) => r.congregation_id === adminCongregationId)
    .sort((a, b) => (a.created_at < b.created_at ? 1 : a.created_at > b.created_at ? -1 : 0))
    .map((r) => ({
      id: r.id,
      firstName: r.first_name,
      lastName: r.last_name,
      email: r.email,
      congregationId: r.congregation_id,
      requestedRole: r.requested_role,
      status: r.status,
      activationLink: r.activation_link,
      reviewNote: r.review_note,
      reviewedBy: r.reviewed_by,
      submittedAt: r.created_at,
      reviewedAt: r.reviewed_at,
    }));
}

/** src/app/admin/registrations/actions.ts */
export async function reviewRegistrationRequest(formData: FormData) {
  const requestId = String(formData.get("requestId") ?? "");
  const decision = String(formData.get("decision") ?? "");
  const reviewNote = String(formData.get("reviewNote") ?? "").trim();
  if (!requestId) throw new Error("Registration request ID is required.");
  if (decision !== "approved" && decision !== "declined") throw new Error("Invalid registration decision.");
  const request = db.registration_requests.find((r) => r.id === requestId);
  if (!request) throw new Error("Registration request not found.");
  if (request.congregation_id !== adminCongregationId) {
    throw new Error("You are not authorised to review this request.");
  }
  if (request.status !== "pending") throw new Error("This registration request has already been reviewed.");
  const now = new Date().toISOString();
  if (decision === "declined") {
    request.status = "declined";
    request.reviewed_by = adminId;
    request.reviewed_at = now;
    request.review_note = reviewNote || null;
    return;
  }
  const memberId = `member-${crypto.randomUUID()}`;
  if (db.members.some((m) => m.email === request.email)) {
    throw new Error("UNIQUE constraint failed: members.email");
  }
  db.members.push({
    id: memberId,
    first_name: request.first_name,
    last_name: request.last_name,
    email: request.email,
    congregation_id: request.congregation_id,
    created_at: now,
  });
  const userId = `user-${crypto.randomUUID()}`;
  db.users.push({
    id: userId,
    email: request.email,
    password_hash: "",
    member_id: memberId,
    user_id: null,
    role: "member",
    scope_type: "congregation",
    scope_id: null,
    active: 0,
    created_at: now,
  });
  const token = crypto.randomUUID();
  const activationLink = `/activate/${token}`;
  db.activation_tokens.push({
    id: `activation-${crypto.randomUUID()}`,
    user_id: userId,
    token,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    used: 0,
    created_at: now,
  });
  request.status = "approved";
  request.activation_link = activationLink;
  request.reviewed_by = adminId;
  request.reviewed_at = now;
  request.review_note = reviewNote || null;
  console.log(`[ACTIVATION] ${request.email}: ${activationLink}`);
}

/** Data read by src/app/activate/[token]/page.tsx */
export function getActivationPageData(token: string) {
  const activationToken = activationTokens.find((item) => item.token === token && item.used === false) ?? null;
  const user = activationToken ? (users.find((item) => item.id === activationToken.userId) ?? null) : null;
  const member = user ? (members.find((item) => item.id === user.memberId) ?? null) : null;
  return { activationToken, user, member };
}

/** src/app/activate/[token]/actions.ts */
export async function activateAccount(formData: FormData): Promise<ActionResult<ActivationState>> {
  const token = String(formData.get("token") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  if (!token) return { state: { error: "Activation token is required." } };
  if (password.length < 8) return { state: { error: "Password must contain at least 8 characters." } };
  if (password !== confirmPassword) return { state: { error: "Passwords do not match." } };
  const activationToken = activationTokens.find((item) => item.token === token);
  if (!activationToken) return { state: { error: "This activation link is invalid." } };
  if (activationToken.used) return { state: { error: "This activation link has already been used." } };
  if (new Date(activationToken.expiresAt).getTime() <= Date.now()) {
    return { state: { error: "This activation link has expired." } };
  }
  const user = users.find((item) => item.id === activationToken.userId);
  if (!user) return { state: { error: "User account could not be found." } };
  if (user.active) {
    activationToken.used = true;
    return { state: { error: "This account has already been activated." } };
  }
  const salt = randomBytes(16).toString("hex");
  const derivedKey = await scrypt(password, salt, 64);
  user.passwordHash = `${salt}:${derivedKey.toString("hex")}`;
  user.active = true;
  activationToken.used = true;
  return { state: { error: null }, redirectTo: "/login?activated=1" };
}
