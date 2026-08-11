import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
  Video,
} from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { courses } from "../../courses/data/courses";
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
  const recommendedCourses = courses.filter((course) =>
    ["first-website", "devops-foundations", "kubernetes-helm"].includes(
      course.id,
    ),
  );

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
        <Link className="brand" to="/" aria-label="Skillvera home">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>Skillvera</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <Link to="/">Home</Link>
          <Link to="/#courses">Courses</Link>
        </nav>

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

      <div className="dashboard-main">
        <section className="dashboard-intro">
          <span className="form-kicker">Your Skillvera space</span>
          <h1>Welcome, {firstName}.</h1>
          <p>Your account is ready. Let&apos;s choose a practical place to begin.</p>
        </section>

        {error && (
          <div className="form-alert dashboard-alert" role="alert">
            {error}
          </div>
        )}

        <section className="dashboard-orientation">
          <div className="dashboard-orientation-copy">
            <span className="dashboard-light-label">Your next step</span>
            <h2>Join a live group orientation.</h2>
            <p>
              Choose a September session, meet the Skillvera team, and learn
              alongside a small group. We&apos;ll send the invitation to{" "}
              <strong>{session.user.email}</strong> as soon as you reserve a
              place.
            </p>
            <div className="orientation-status-row">
              <span>
                <Mail size={17} /> Google Meet link by email
              </span>
              <span>
                <Video size={17} /> 60-minute group session
              </span>
            </div>
            <Link className="dashboard-orientation-action" to="/calendar">
              <CalendarCheck2 size={18} />
              <span>Choose an orientation time</span>
              <ArrowRight size={17} />
            </Link>
          </div>
          <img
            src="/images/marketing/tutor-guidance.jpg"
            alt="A tutor guiding a learner through a plan"
          />
        </section>

        <div className="dashboard-content-grid">
          <section className="dashboard-courses" aria-labelledby="courses-heading">
            <div className="dashboard-section-heading">
              <div>
                <span className="section-kicker">Explore your options</span>
                <h2 id="courses-heading">Courses to discuss on your call</h2>
              </div>
              <Link to="/#courses">
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <div className="dashboard-course-list">
              {recommendedCourses.map((course) => (
                <article className="dashboard-course-row" key={course.id}>
                  <img src={course.image} alt="" />
                  <div>
                    <span>
                      {course.level} / {course.duration}
                    </span>
                    <h3>{course.name}</h3>
                    <p>{course.summary}</p>
                  </div>
                  <Link
                    to={`/courses/${course.id}`}
                    aria-label={`View ${course.name}`}
                  >
                    <ArrowRight size={18} />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <aside className="account-section" aria-labelledby="account-heading">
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
                  <CheckCircle2 size={16} />
                  {session.user.emailVerified ? "Verified" : "Verification required"}
                </dd>
              </div>
              <div>
                <dt>
                  <CalendarCheck2 size={17} /> Orientation
                </dt>
                <dd>Invitation sent by email</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
}
