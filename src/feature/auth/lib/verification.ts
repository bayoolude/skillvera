export function getVerificationPageURL(email: string) {
  const search = new URLSearchParams({ email: email.trim() });
  return `/verify-email?${search.toString()}`;
}
