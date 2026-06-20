import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE } from "@/lib/auth";
import { logoutAction } from "./actions";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const user = cookieStore.get(AUTH_COOKIE)?.value;

  // Defensive: middleware already guards this route, but never trust that alone.
  if (!user) {
    redirect("/login");
  }

  return (
    <main className="card">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <form action={logoutAction}>
          <button type="submit" className="secondary" data-testid="logout">
            Log out
          </button>
        </form>
      </header>

      <p data-testid="welcome">
        Welcome back, <strong>{user}</strong> 👋
      </p>

      <ul className="stats">
        <li>
          <span className="stat-value">3</span>
          <span className="stat-label">Open tasks</span>
        </li>
        <li>
          <span className="stat-value">12</span>
          <span className="stat-label">Messages</span>
        </li>
        <li>
          <span className="stat-value">98%</span>
          <span className="stat-label">Uptime</span>
        </li>
      </ul>
    </main>
  );
}
