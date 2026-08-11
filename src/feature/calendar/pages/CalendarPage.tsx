import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { SessionLoader } from "../../auth/components/SessionLoader";
import { authClient } from "../../auth/lib/auth-client";
import { PublicFooter } from "../../marketing/components/PublicFooter";
import { PublicHeader } from "../../marketing/components/PublicHeader";
import { OrientationScheduler } from "../components/OrientationScheduler";

export function CalendarPage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <SessionLoader />;
  if (!session) return <Navigate to="/sign-in" replace />;

  return (
    <div className="public-shell calendar-page-shell">
      <PublicHeader />
      <main className="calendar-page">
        <section className="calendar-page-heading">
          <Link to="/dashboard">
            <ArrowLeft size={17} /> Back to dashboard
          </Link>
          <div>
            <span className="section-label">Live group orientation</span>
            <h1>Choose your orientation group.</h1>
            <p>
              Meet the Skillvera team, share your learning goal, and start with
              a clear course recommendation alongside a small learner group.
            </p>
          </div>
          <span className="calendar-prototype-status">
            <CalendarDays size={17} /> 3 September sessions
          </span>
        </section>

        <section className="calendar-tool" aria-label="Orientation calendar">
          <OrientationScheduler
            learnerName={session.user.name}
            learnerEmail={session.user.email}
          />
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
