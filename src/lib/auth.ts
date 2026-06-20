// Demo-only auth. Credentials are hard-coded on purpose — this is a practice
// project, NOT a real authentication system. Do not reuse this in production.

export const AUTH_COOKIE = "auth_user";

export const DEMO_USER = {
  username: "demo",
  password: "Password123!",
};

/**
 * Validate credentials against the single demo account.
 * Returns the username on success, or null on failure.
 */
export function verifyCredentials(
  username: string,
  password: string,
): string | null {
  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    return username;
  }
  return null;
}
