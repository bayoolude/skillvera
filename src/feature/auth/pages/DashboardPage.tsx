import { LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { SessionLoader } from "../components/SessionLoader";
import { authClient } from "../lib/auth-client";

export function DashboardPage() {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();
  const [error, setError] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (isPending) return <SessionLoader />;
  if (!session) return <Navigate to="/sign-in" replace />;

  const firstName = session.user.name.split(" ")[0] || "there";
  const initial = session.user.name.charAt(0).toUpperCase() || "S";

  async function handleSignOut() {
    setError(null);
    setIsSigningOut(true);

    try {
      const result = await authClient.signOut();
      if (result.error) {
        setError(result.error.message || "We could not sign you out.");
        return;
      }
      navigate("/sign-in", { replace: true });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div className="brand" aria-label="Skillvera">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>Skillvera</span>
        </div>
        <button
          className="secondary-button"
          type="button"
          onClick={handleSignOut}
          disabled={isSigningOut}
        >
          <LogOut size={17} />
          <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
        </button>
      </header>

      <section className="dashboard-main">
        <div className="dashboard-intro">
          <span className="form-kicker">Dashboard</span>
          <h1>Welcome, {firstName}.</h1>
          <p>Your Skillvera account is ready.</p>
        </div>

        {error && (
          <div className="form-alert dashboard-alert" role="alert">
            {error}
          </div>
        )}

        <section className="account-section" aria-labelledby="account-heading">
          <div className="account-heading-row">
            <div>
              <span className="section-kicker">Profile</span>
              <h2 id="account-heading">Your account</h2>
            </div>
            <div className="avatar" aria-hidden="true">
              {session.user.image ? (
                <img src={session.user.image} alt="" />
              ) : (
                initial
              )}
            </div>
          </div>

          <dl className="account-details">
            <div>
              <dt>
                <UserRound size={17} /> Name
              </dt>
              <dd>{session.user.name}</dd>
            </div>
            <div>
              <dt>
                <Mail size={17} /> Email
              </dt>
              <dd>{session.user.email}</dd>
            </div>
            <div>
              <dt>
                <ShieldCheck size={17} /> Account status
              </dt>
              <dd className="status-active">
                {session.user.emailVerified ? "Verified" : "Verification required"}
              </dd>
            </div>
          </dl>
        </section>
      </section>
    </main>
  );
}
