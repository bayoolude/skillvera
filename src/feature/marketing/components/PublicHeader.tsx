import { CalendarCheck2, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { authClient } from "../../auth/lib/auth-client";

export function PublicHeader() {
  const { data: session, isPending } = authClient.useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="public-header">
      <div className="public-header-inner">
        <Link className="brand public-brand" to="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>Skillvera</span>
        </Link>

        <nav className="public-nav" aria-label="Primary navigation">
          <Link to="/#courses">Courses</Link>
          <Link to="/#devops">DevOps</Link>
          <Link to="/#how-it-works">How it works</Link>
          <Link to="/#orientation">Orientation</Link>
        </nav>

        <div className="public-actions">
          {isPending ? (
            <span className="header-auth-placeholder" aria-hidden="true" />
          ) : session ? (
            <>
              <Link className="header-dashboard-link" to="/dashboard">
                <LayoutDashboard size={17} />
                <span>Dashboard</span>
              </Link>
              <Link className="header-cta" to="/calendar">
                <CalendarCheck2 size={17} />
                <span>Book orientation</span>
              </Link>
            </>
          ) : (
            <>
              <Link className="header-sign-in" to="/sign-in">
                Sign in
              </Link>
              <Link className="header-cta" to="/sign-up">
                Create account
              </Link>
            </>
          )}
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link to="/#courses" onClick={closeMenu}>
            Courses
          </Link>
          <Link to="/#devops" onClick={closeMenu}>
            DevOps
          </Link>
          <Link to="/#how-it-works" onClick={closeMenu}>
            How it works
          </Link>
          <Link to="/#orientation" onClick={closeMenu}>
            Orientation
          </Link>
          {isPending ? null : session ? (
            <div className="mobile-nav-actions">
              <Link to="/dashboard" onClick={closeMenu}>
                Dashboard
              </Link>
              <Link className="header-cta" to="/calendar" onClick={closeMenu}>
                Book orientation
              </Link>
            </div>
          ) : (
            <div className="mobile-nav-actions">
              <Link to="/sign-in" onClick={closeMenu}>
                Sign in
              </Link>
              <Link className="header-cta" to="/sign-up" onClick={closeMenu}>
                Create account
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
