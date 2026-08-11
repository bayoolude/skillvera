import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { SessionLoader } from "./feature/auth/components/SessionLoader";
import { DashboardPage } from "./feature/auth/pages/DashboardPage";
import { SignInPage } from "./feature/auth/pages/SignInPage";
import { SignUpPage } from "./feature/auth/pages/SignUpPage";
import { VerifyEmailPage } from "./feature/auth/pages/VerifyEmailPage";
import { CourseDetailsPage } from "./feature/courses/pages/CourseDetailsPage";
import { LandingPage } from "./feature/marketing/pages/LandingPage";

const CalendarPage = lazy(() =>
  import("./feature/calendar/pages/CalendarPage").then((module) => ({
    default: module.CalendarPage,
  })),
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route
        path="/calendar"
        element={
          <Suspense fallback={<SessionLoader />}>
            <CalendarPage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
