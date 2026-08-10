import {
  ArrowLeft,
  LoaderCircle,
  MailCheck,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { AuthShell } from "../components/AuthShell";
import { SessionLoader } from "../components/SessionLoader";
import { authClient } from "../lib/auth-client";
import { getVerificationPageURL } from "../lib/verification";

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const { data: session, isPending } = authClient.useSession();
  const email = searchParams.get("email")?.trim() ?? "";
  const callbackURL = email ? getVerificationPageURL(email) : "/dashboard";
  const [error, setError] = useState<string | null>(
    searchParams.has("error")
      ? "This verification link is invalid or has expired. Request a new one."
      : null,
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  if (isPending) return <SessionLoader />;
  if (session) return <Navigate to="/dashboard" replace />;

  async function handleResend() {
    if (!email) return;

    setError(null);
    setNotice(null);
    setIsResending(true);

    try {
      const result = await authClient.sendVerificationEmail({
        email,
        callbackURL,
      });

      if (result.error) {
        setError(result.error.message || "We could not send a new link.");
        return;
      }

      setNotice("A new verification link is on its way.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsResending(false);
    }
  }

  return (
    <AuthShell mode="verify-email">
      <div className="verification-content">
        <div className="verification-icon" aria-hidden="true">
          <MailCheck size={26} />
        </div>

        <div className="form-heading verification-heading">
          <span className="form-kicker">Check your inbox</span>
          <h1>Verify your email</h1>
          <p>
            We sent a verification link to
            {email ? (
              <strong className="verification-address">{email}</strong>
            ) : (
              " your email address."
            )}
          </p>
          <p className="verification-next-step">
            Once verified, we&apos;ll send your private Google Meet orientation
            details.
          </p>
        </div>

        {error && (
          <div className="form-alert" role="alert">
            {error}
          </div>
        )}

        {notice && (
          <div className="form-notice" role="status">
            {notice}
          </div>
        )}

        <button
          className="primary-button"
          type="button"
          onClick={handleResend}
          disabled={isResending || !email}
        >
          {isResending ? (
            <LoaderCircle className="spin" size={18} />
          ) : (
            <RefreshCw size={18} />
          )}
          <span>
            {isResending ? "Sending link..." : "Resend verification link"}
          </span>
        </button>

        <Link className="auth-action-link" to="/sign-in">
          <ArrowLeft size={17} />
          <span>Back to sign in</span>
        </Link>
      </div>
    </AuthShell>
  );
}
