import { ArrowRight, Clock3, Video } from "lucide-react";
import { Link } from "react-router-dom";
import type { Course } from "../data/courses";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="course-card">
      <Link
        className="course-card-image"
        to={`/courses/${course.id}`}
        aria-label={`View ${course.name}`}
      >
        <img src={course.image} alt="" />
      </Link>

      <div className="course-card-body">
        <div className="course-card-meta">
          <span>{course.category}</span>
          <span>{course.level}</span>
        </div>

        <h3>
          <Link to={`/courses/${course.id}`}>{course.name}</Link>
        </h3>
        <p>{course.summary}</p>

        <dl className="course-card-facts">
          <div>
            <dt>
              <Clock3 size={15} /> Duration
            </dt>
            <dd>{course.duration}</dd>
          </div>
          <div>
            <dt>
              <Video size={15} /> Format
            </dt>
            <dd>Live on Zoom</dd>
          </div>
        </dl>

        <div className="course-card-footer">
          <strong>{course.price}</strong>
          <Link className="course-details-link" to={`/courses/${course.id}`}>
            <span>View details</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
