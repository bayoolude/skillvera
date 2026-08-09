import { ArrowRight, LoaderCircle } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { AuthShell } from "../components/AuthShell";
import { PasswordField } from "../components/PasswordField";
import { SessionLoader } from "../components/SessionLoader";
import { authClient } from "../lib/auth-client";
import { getVerificationPageURL } from "../lib/verification";

export function SignInPage() {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isPending) return <SessionLoader />;
  if (session) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const verificationPageURL = getVerificationPageURL(email);
      const result = await authClient.signIn.email({
        email,
        password,
        rememberMe,
        callbackURL: verificationPageURL,
      });

      if (result.error) {
        if (result.error.code === "EMAIL_NOT_VERIFIED") {
          navigate(verificationPageURL, { replace: true });
          return;
        }

        setError(result.error.message || "We could not sign you in.");
        return;
      }

      navigate("/dashboard", { replace: true });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell mode="sign-in">
      <div className="form-heading">
        <span className="form-kicker">Welcome back</span>
        <h1>Sign in to Skillvera</h1>
        <p>Continue where you left off.</p>
      </div>

      {error && (
        <div className="form-alert" role="alert">
          {error}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
        />

        <label className="check-control">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />
          <span>Keep me signed in</span>
        </label>

        <button className="primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="spin" size={18} />
          ) : (
            <ArrowRight size={18} />
          )}
          <span>{isSubmitting ? "Signing in..." : "Sign in"}</span>
        </button>
      </form>
    </AuthShell>
  );
}
