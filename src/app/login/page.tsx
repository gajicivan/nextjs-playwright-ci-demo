"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = { error: null };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <main className="card">
      <h1>Sign in</h1>
      <p className="tagline" data-testid="tagline">
        Welcome back — please log in to continue.
      </p>
      <p className="hint">
        Demo credentials: <strong>demo</strong> / <strong>Password123!</strong>
      </p>

      <form action={formAction} className="form" noValidate>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="demo"
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
        />

        {state.error ? (
          <p className="error" role="alert" data-testid="login-error">
            {state.error}
          </p>
        ) : null}

        <button type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
