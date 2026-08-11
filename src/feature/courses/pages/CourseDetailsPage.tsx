import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MonitorPlay,
} from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { authClient } from "../../auth/lib/auth-client";
import { PublicFooter } from "../../marketing/components/PublicFooter";
import { PublicHeader } from "../../marketing/components/PublicHeader";
import { CoursePrice } from "../components/CoursePrice";
import { getCourseById } from "../data/courses";

export function CourseDetailsPage() {
  const { courseId } = useParams();
  const course = getCourseById(courseId);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [courseId]);

  if (!course) {
    return (
      <div className="public-shell">
        <PublicHeader />
        <main className="course-not-found">
          <span className="section-label">Course not found</span>
          <h1>This learning path is not available.</h1>
          <Link to="/#courses">
            <ArrowLeft size={17} /> Back to courses
          </Link>
        </main>
        <PublicFooter />
      </div>
    );
  }

  return (
    <div className="public-shell">
      <PublicHeader />
      <main>
        <section className="course-detail-hero">
          <img src={course.bannerImage} alt="" />
          <div className="course-detail-shade" />
          <div className="course-detail-hero-content">
            <Link className="course-back-link" to="/#courses">
              <ArrowLeft size={17} /> All courses
            </Link>
            <div className="course-detail-meta">
              <span>{course.category}</span>
              <span>{course.level}</span>
            </div>
            {course.credential && (
              <div className="course-detail-credential">
                <BadgeCheck size={19} />
                <span>{course.credential}</span>
              </div>
            )}
            <h1>{course.name}</h1>
            <p>{course.summary}</p>
          </div>
        </section>

        <section className="course-detail-layout">
          <div className="course-detail-main">
            <section>
              <span className="section-label">What you will build</span>
              <h2>A guided path from first lesson to finished work.</h2>
              <p>{course.description}</p>
              <p>{course.outcome}</p>
            </section>

            <section className="course-highlights">
              <span className="section-label">Course outcomes</span>
              <h2>What you will be able to do</h2>
              <ul>
                {course.highlights.map((highlight) => (
                  <li key={highlight}>
                    <CheckCircle2 size={19} />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="course-requirements">
              <span className="section-label">Before you begin</span>
              <h2>Requirements</h2>
              <ul>
                {course.requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="course-enrollment-panel">
            <img src={course.image} alt="" />
            <div className="course-enrollment-content">
              <span className="enrollment-status">Enrollment open</span>
              {course.credential && (
                <p className="enrollment-credential">
                  <BadgeCheck size={17} />
                  <span>{course.credential}</span>
                </p>
              )}
              <CoursePrice price={course.price} />
              <dl>
                <div>
                  <dt>
                    <Clock3 size={17} /> Duration
                  </dt>
                  <dd>{course.duration}</dd>
                </div>
                <div>
                  <dt>
                    <CalendarDays size={17} /> Schedule
                  </dt>
                  <dd>{course.schedule}</dd>
                </div>
                <div>
                  <dt>
                    <MonitorPlay size={17} /> Delivery
                  </dt>
                  <dd>Live tutor-led Google Meet sessions</dd>
                </div>
              </dl>
              <Link
                className="course-enrollment-action"
                to={session ? "/calendar" : "/sign-up"}
              >
                <span>{session ? "View orientation" : "Start with orientation"}</span>
                <ArrowRight size={18} />
              </Link>
              <p>
                Registration starts with a live group orientation. You can
                ask questions before choosing a course.
              </p>
            </div>
          </aside>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
