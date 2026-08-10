import { ArrowRight, LoaderCircle } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { AuthShell } from "../components/AuthShell";
import { PasswordField } from "../components/PasswordField";
import { SessionLoader } from "../components/SessionLoader";
import { authClient } from "../lib/auth-client";
import { getVerificationPageURL } from "../lib/verification";

export function SignUpPage() {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isPending) return <SessionLoader />;
  if (session) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const verificationPageURL = getVerificationPageURL(email);
      const result = await authClient.signUp.email({
        name: name.trim(),
        email,
        password,
        callbackURL: verificationPageURL,
      });

      if (result.error) {
        setError(result.error.message || "We could not create your account.");
        return;
      }

      navigate(verificationPageURL, { replace: true });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell mode="sign-up">
      <div className="form-heading">
        <span className="form-kicker">Start learning</span>
        <h1>Create your account</h1>
        <p>Verify your email, then receive your Google Meet orientation.</p>
      </div>

      {error && (
        <div className="form-alert" role="alert">
          {error}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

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
          autoComplete="new-password"
          minLength={8}
          value={password}
          onChange={setPassword}
        />
        <p className="field-hint">Use at least 8 characters.</p>

        <PasswordField
          id="confirm-password"
          label="Confirm password"
          autoComplete="new-password"
          minLength={8}
          value={confirmPassword}
          onChange={setConfirmPassword}
        />

        <button className="primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="spin" size={18} />
          ) : (
            <ArrowRight size={18} />
          )}
          <span>{isSubmitting ? "Creating account..." : "Create account"}</span>
        </button>
      </form>
    </AuthShell>
  );
}
