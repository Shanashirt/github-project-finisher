/** Pure baseline validation, kept separate from pending database integration. */
export const ACTIVATION_DURATION_MS = 24 * 60 * 60 * 1000;
export const MINIMUM_PASSWORD_LENGTH = 8;
export const DATABASE_PENDING = "Registration services are unavailable while the original database connection is pending. Your details have not been saved.";
export function validateRegistration(form: FormData) {
  const firstName = String(form.get("firstName") ?? "").trim();
  const lastName = String(form.get("lastName") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const requestedRole = String(form.get("requestedRole") ?? "");
  const congregationId = String(form.get("congregationId") ?? "");
  if (!firstName || !lastName || !email || !requestedRole || !congregationId) return "Please complete all registration fields.";
  if (!["pastor", "secretary", "member"].includes(requestedRole)) return "Invalid registration role.";
  return null;
}
export function validateActivation(form: FormData) {
  const token = String(form.get("token") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const confirmation = String(form.get("confirmPassword") ?? "");
  if (!token) return "Activation token is required.";
  if (password.length < MINIMUM_PASSWORD_LENGTH) return "Password must contain at least 8 characters.";
  if (password !== confirmation) return "Passwords do not match.";
  return null;
}
export function isActivationUsable(token: { used: boolean; expiresAt: string }, now: number) {
  return !token.used && new Date(token.expiresAt).getTime() > now;
}
