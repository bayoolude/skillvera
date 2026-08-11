import { Link } from "react-router-dom";
import { authClient } from "../../auth/lib/auth-client";

export function PublicFooter() {
  const { data: session, isPending } = authClient.useSession();

  return (
    <footer className="public-footer">
      <div className="public-footer-inner">
        <div className="public-footer-brand">
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              S
            </span>
            <span>Skillvera</span>
          </Link>
          <p>Serious, guided tech learning for ambitious builders.</p>
        </div>

        <nav aria-label="Footer navigation">
          <Link to="/#courses">Courses</Link>
          <Link to="/#devops">DevOps</Link>
          <Link to="/#how-it-works">How it works</Link>
          {!isPending &&
            (session ? (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/calendar">Book orientation</Link>
              </>
            ) : (
              <>
                <Link to="/sign-in">Sign in</Link>
                <Link to="/sign-up">Create account</Link>
              </>
            ))}
        </nav>

        <p className="public-footer-note">
          Live online learning for students across Africa and beyond.
        </p>
      </div>
    </footer>
  );
}
