/** Port of src/lib/auth/session.ts @ b4a31f8 (in-memory sessions, `elcsa_session` cookie). */
import { randomBytes } from "node:crypto";
import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import { users } from "@/lib/data/users";
import { members } from "@/lib/data/organisation";
import type { Member } from "@/lib/types";

const SESSION_COOKIE = "elcsa_session";
type Session = { userId: string; expiresAt: number };
const sessions = new Map<string, Session>();
const SESSION_DURATION = 1000 * 60 * 60 * 24 * 7; // 7 days

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("hex");
  sessions.set(token, { userId, expiresAt: Date.now() + SESSION_DURATION });
  setCookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env["NODE_ENV"] === "production",
    path: "/",
    maxAge: SESSION_DURATION / 1000,
  });
}

export async function destroySession() {
  const token = getCookie(SESSION_COOKIE);
  if (token) sessions.delete(token);
  deleteCookie(SESSION_COOKIE);
}

export async function getCurrentUser() {
  const token = getCookie(SESSION_COOKIE);
  if (!token) return null;
  const session = sessions.get(token);
  if (!session) return null;
  if (session.expiresAt <= Date.now()) {
    sessions.delete(token);
    deleteCookie(SESSION_COOKIE);
    return null;
  }
  const user = users.find((item) => item.id === session.userId);
  if (!user || !user.active) {
    sessions.delete(token);
    deleteCookie(SESSION_COOKIE);
    return null;
  }
  return user;
}

/** Port of src/lib/current-member.ts @ b4a31f8. */
export async function getCurrentMember(): Promise<Member | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  return members.find((member) => member.id === user.memberId) ?? null;
}
