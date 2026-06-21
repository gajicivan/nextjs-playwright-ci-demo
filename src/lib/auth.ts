// Demo-only auth for a practice project — NOT a real authentication system.
//
// Credentials come from environment variables, with a demo fallback so the app
// still runs out-of-the-box (e.g. on a fresh clone with no .env.local). In a
// real app these would be a database lookup + hashed passwords, never plain env.

export const AUTH_COOKIE = "auth_user";

const DEMO_USERNAME = process.env.DEMO_USERNAME ?? "demo";
const DEMO_PASSWORD = process.env.DEMO_PASSWORD ?? "Password123!";

/**
 * Validate credentials against the single demo account.
 * Returns the username on success, or null on failure.
 */
export function verifyCredentials(
  username: string,
  password: string,
): string | null {
  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    return username;
  }
  return null;
}
