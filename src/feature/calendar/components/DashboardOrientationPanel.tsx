import {
  ArrowRight,
  CalendarCheck2,
  CalendarDays,
  Clock3,
  LoaderCircle,
  Mail,
  Video,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { OrientationSlot } from "../orientation-api";

interface DashboardOrientationPanelProps {
  booking: OrientationSlot | null;
  email: string;
  hasError: boolean;
  isLoading: boolean;
}

export function DashboardOrientationPanel({
  booking,
  email,
  hasError,
  isLoading,
}: DashboardOrientationPanelProps) {
  let content;

  if (isLoading) {
    content = (
      <div className="dashboard-orientation-copy">
        <span className="dashboard-light-label">Orientation</span>
        <h2>Checking your reservation.</h2>
        <div className="dashboard-orientation-loading" role="status">
          <LoaderCircle className="spin" size={19} /> Loading your session
        </div>
      </div>
    );
  } else if (hasError) {
    content = (
      <div className="dashboard-orientation-copy">
        <span className="dashboard-light-label">Orientation</span>
        <h2>Your booking details are temporarily unavailable.</h2>
        <p>Open the orientation page to check your current session.</p>
        <Link className="dashboard-orientation-action" to="/calendar">
          <CalendarDays size={18} />
          <span>Check orientation</span>
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  } else if (booking) {
    content = (
      <div className="dashboard-orientation-copy">
        <span className="dashboard-light-label">Orientation booked</span>
        <h2>Your place is confirmed.</h2>
        <div className="dashboard-booking-summary">
          <span>{booking.day} group session</span>
          <time dateTime={booking.startsAt}>
            {booking.fullDate}
            <strong>{booking.time}</strong>
          </time>
        </div>
        <p>
          Check <strong>{email}</strong> for your Google Meet link and calendar
          invitation.
        </p>
        <div className="orientation-status-row">
          <span>
            <Clock3 size={17} /> {booking.durationMinutes}-minute session
          </span>
          <span>
            <CalendarCheck2 size={17} /> Reservation confirmed
          </span>
        </div>
        <Link className="dashboard-orientation-action" to="/calendar">
          <CalendarDays size={18} />
          <span>View booking</span>
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  } else {
    content = (
      <div className="dashboard-orientation-copy">
        <span className="dashboard-light-label">Your next step</span>
        <h2>Join a live group orientation.</h2>
        <p>
          Choose a September session, meet the Skillvera team, and learn
          alongside a small group. We&apos;ll send the invitation to{" "}
          <strong>{email}</strong> as soon as you reserve a place.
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
    );
  }

  return (
    <section className="dashboard-orientation">
      {content}
      <img
        src="/images/marketing/tutor-guidance.jpg"
        alt="A tutor guiding a learner through a plan"
      />
    </section>
  );
}
