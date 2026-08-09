import { Navigate, Route, Routes } from "react-router-dom";
import { SessionLoader } from "./feature/auth/components/SessionLoader";
import { DashboardPage } from "./feature/auth/pages/DashboardPage";
import { SignInPage } from "./feature/auth/pages/SignInPage";
import { SignUpPage } from "./feature/auth/pages/SignUpPage";
import { VerifyEmailPage } from "./feature/auth/pages/VerifyEmailPage";
import { authClient } from "./feature/auth/lib/auth-client";

function HomeRoute() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <SessionLoader />;
  return <Navigate to={session ? "/dashboard" : "/sign-in"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRoute />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
