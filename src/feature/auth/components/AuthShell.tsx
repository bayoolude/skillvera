import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type AuthMode = "sign-in" | "sign-up" | "verify-email";

interface AuthShellProps {
  children: ReactNode;
  mode: AuthMode;
}

export function AuthShell({ children, mode }: AuthShellProps) {
  return (
    <main className="auth-shell">
      <section className="auth-visual" aria-label="Skillvera learning workspace">
        <img
          src="/images/auth-workspace.png"
          alt="A learner planning coursework at a desk"
        />
        <div className="auth-visual-shade" />
        <div className="auth-visual-copy">
          <span className="visual-kicker">Start with a clear plan</span>
          <h2>Your learning path begins with a conversation.</h2>
          <p>Meet your guide, choose the right course, and build with direction.</p>
        </div>
      </section>

      <section className="auth-panel">
        <header className="auth-header">
          <Link className="brand" to="/" aria-label="Skillvera home">
            <span className="brand-mark" aria-hidden="true">
              S
            </span>
            <span>Skillvera</span>
          </Link>

          <nav className="auth-switcher" aria-label="Authentication pages">
            <Link
              className={mode === "sign-in" ? "active" : undefined}
              to="/sign-in"
            >
              Sign in
            </Link>
            <Link
              className={mode === "sign-up" ? "active" : undefined}
              to="/sign-up"
            >
              Create account
            </Link>
          </nav>
        </header>

        <div className="auth-form-region">{children}</div>
      </section>
    </main>
  );
}
