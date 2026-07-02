export const ADMIN_COOKIE = "capebound_admin_session";
const FALLBACK_PASSWORD = "capebound-admin-2026";
const SESSION_VALUE = "capebound-authenticated-session-v1";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || FALLBACK_PASSWORD;
}

export function isValidPassword(password: string): boolean {
  return password === getAdminPassword();
}

export function getSessionValue(): string {
  return SESSION_VALUE;
}
