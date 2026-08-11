import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  CheckCircle2,
  Code2,
  MailCheck,
  MessagesSquare,
  Video,
} from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { authClient } from "../../auth/lib/auth-client";
import { CourseCard } from "../../courses/components/CourseCard";
import { courses } from "../../courses/data/courses";
import { PublicFooter } from "../components/PublicFooter";
import { PublicHeader } from "../components/PublicHeader";

const learningSteps = [
  {
    icon: CalendarCheck2,
    number: "01",
    title: "Meet your learning guide",
    text: "Start with a live group orientation so we understand your goals, experience, and weekly availability.",
  },
  {
    icon: Video,
    number: "02",
    title: "Learn live with structure",
    text: "Join focused tutor-led sessions, follow a clear weekly path, and ask questions while the work is happening.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Build something real",
    text: "Use each lesson inside a practical project you can explain, improve, deploy, and eventually show to others.",
  },
];

const softwareCourses = courses.filter(
  (course) => course.track === "Software Development",
);
const devopsCourses = courses.filter(
  (course) => course.track === "DevOps & Cloud Native",
);

export function LandingPage() {
  const location = useLocation();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    const targetId = location.hash.slice(1);
    if (!targetId) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <div className="public-shell">
      <PublicHeader />

      <main>
        <section className="landing-hero">
          <img
            className="landing-hero-image"
            src="/images/marketing/student-learning.jpg"
            alt="A Skillvera learner joining an online class"
          />
          <div className="landing-hero-shade" />

          <div className="landing-hero-content">
            <span className="landing-eyebrow">Live, guided tech education</span>
            <h1>Skillvera live tech courses</h1>
            <p>
              Build practical software and cloud infrastructure with a tutor in
              the room, a clear path between sessions, and an orientation call
              shaped around where you want to go.
            </p>
            <div className="landing-hero-actions">
              <a className="landing-primary-action" href="#courses">
                <span>Explore courses</span>
                <ArrowRight size={18} />
              </a>
              {isPending ? (
                <span
                  className="landing-secondary-action account-action-placeholder"
                  aria-hidden="true"
                />
              ) : (
                <Link
                  className="landing-secondary-action"
                  to={session ? "/dashboard" : "/sign-up"}
                >
                  {session ? "Go to dashboard" : "Create your account"}
                </Link>
              )}
            </div>
          </div>

          <div className="landing-hero-signals" aria-label="Program highlights">
            <span>
              <Video size={17} /> Live on Google Meet
            </span>
            <span>
              <MessagesSquare size={17} /> Tutor feedback
            </span>
            <span>
              <BadgeCheck size={17} /> Kubestronaut-led K8s
            </span>
          </div>
        </section>

        <section className="courses-section" id="courses">
          <div className="section-heading-row">
            <div>
              <span className="section-label">Current learning paths</span>
              <h2>Software builders and cloud engineers start here.</h2>
            </div>
            <p>
              Choose a focused software or DevOps path. Every course combines
              live classes, practical work, and direct support.
            </p>
          </div>

          <div className="course-track-heading">
            <div>
              <span>Path 01</span>
              <h3>Software Development</h3>
            </div>
            <p>Frontend, backend, and fullstack products built for real users.</p>
          </div>
          <div className="course-grid">
            {softwareCourses.map((course) => (
              <CourseCard course={course} key={course.id} />
            ))}
          </div>

          <div className="devops-proof" id="devops">
            <div className="devops-proof-icon" aria-hidden="true">
              <BadgeCheck size={26} />
            </div>
            <div>
              <span className="section-label">Cloud-native credibility</span>
              <h3>Learn Kubernetes from a Kubestronaut.</h3>
              <p>
                Build the foundations first, then move through containers,
                Kubernetes, Helm, CI/CD, and GitOps with guidance grounded in
                the real cloud-native ecosystem.
              </p>
            </div>
            <Link to="/courses/kubernetes-helm">
              <span>Explore Kubernetes</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="course-track-heading course-track-heading-devops">
            <div>
              <span>Path 02</span>
              <h3>DevOps & Cloud Native</h3>
            </div>
            <p>Linux and AWS foundations through Kubernetes and GitOps delivery.</p>
          </div>
          <div className="course-grid">
            {devopsCourses.map((course) => (
              <CourseCard course={course} key={course.id} />
            ))}
          </div>
        </section>

        <section className="learning-process" id="how-it-works">
          <div className="learning-process-inner">
            <div className="process-heading">
              <span className="section-label section-label-light">
                A clearer way to begin
              </span>
              <h2>We start with your goal, not a generic dashboard.</h2>
            </div>

            <div className="process-steps">
              {learningSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <article className="process-step" key={step.number}>
                    <div className="process-step-topline">
                      <Icon size={22} />
                      <span>{step.number}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="orientation-section" id="orientation">
          <div className="orientation-image">
            <img
              src="/images/marketing/tutor-guidance.jpg"
              alt="A tutor helping a learner plan their next steps"
            />
          </div>
          <div className="orientation-copy">
            <span className="section-label">Your first Skillvera session</span>
            <h2>Choose a group orientation before coursework begins.</h2>
            <p>
              Once you verify your account, choose one of our upcoming small
              group sessions. We use the call to understand your target,
              recommend a starting point, and agree on a realistic learning
              rhythm.
            </p>
            <ul>
              <li>
                <CheckCircle2 size={18} /> A practical course recommendation
              </li>
              <li>
                <CheckCircle2 size={18} /> A clear first project and next step
              </li>
              <li>
                <CheckCircle2 size={18} /> Time to ask questions before committing
              </li>
            </ul>
            {isPending ? (
              <span
                className="orientation-action account-action-placeholder"
                aria-hidden="true"
              />
            ) : (
              <Link
                className="orientation-action"
                to={session ? "/calendar" : "/sign-up"}
              >
                {session ? (
                  <CalendarCheck2 size={18} />
                ) : (
                  <MailCheck size={18} />
                )}
                <span>
                  {session
                    ? "Choose your group session"
                    : "Register for an orientation"}
                </span>
              </Link>
            )}
          </div>
        </section>

        <section className="landing-final-cta">
          <div>
            <span className="section-label">Start with a conversation</span>
            <h2>Build a learning plan you can actually finish.</h2>
          </div>
          {isPending ? (
            <span
              className="landing-final-action-placeholder"
              aria-hidden="true"
            />
          ) : (
            <Link to={session ? "/dashboard" : "/sign-up"}>
              <span>{session ? "Open dashboard" : "Create your account"}</span>
              <ArrowRight size={18} />
            </Link>
          )}
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
