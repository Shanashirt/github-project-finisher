/**
 * M0 stand-in for the baseline `better-sqlite3` database (src/lib/db/index.ts @ b4a31f8).
 *
 * better-sqlite3 cannot run on the edge runtime. To avoid any database migration during
 * M0 (SQLite recovery is still pending), the four baseline tables are mirrored here as
 * process-memory tables with identical columns. Data is volatile, exactly like the
 * baseline's in-memory users/sessions. Lovable Cloud persistence is scheduled for M1.
 */
export type RegistrationRequestRow = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  congregation_id: string;
  password_hash: string;
  requested_role: string;
  status: string;
  activation_link: string | null;
  review_note: string | null;
  reviewed_by: string | null;
  created_at: string;
  reviewed_at: string | null;
};
export type MemberRow = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  congregation_id: string;
  created_at: string;
};
export type UserRow = {
  id: string;
  member_id: string | null;
  email: string;
  password_hash: string;
  user_id: string | null;
  role: string;
  scope_type: string;
  scope_id: string | null;
  active: number;
  created_at: string;
};
export type ActivationTokenRow = {
  id: string;
  user_id: string;
  token: string;
  expires_at: string;
  used: number;
  created_at: string;
};

export const db = {
  registration_requests: [] as RegistrationRequestRow[],
  members: [] as MemberRow[],
  users: [] as UserRow[],
  activation_tokens: [] as ActivationTokenRow[],
};
