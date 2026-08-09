const DEFAULT_TRUSTED_ORIGINS = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

function splitOrigins(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export function getTrustedOrigins() {
  const configuredOrigins = splitOrigins(
    process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? process.env.CORS_ORIGIN,
  );
  const authOrigin = process.env.BETTER_AUTH_URL
    ? new URL(process.env.BETTER_AUTH_URL).origin
    : undefined;

  return [
    ...new Set([
      ...DEFAULT_TRUSTED_ORIGINS,
      ...(authOrigin ? [authOrigin] : []),
      ...configuredOrigins,
    ]),
  ];
}

export function getAuthBaseURL() {
  if (process.env.BETTER_AUTH_URL) return process.env.BETTER_AUTH_URL;

  if (process.env.NODE_ENV === "production") {
    throw new Error("BETTER_AUTH_URL is required in production");
  }

  return DEFAULT_TRUSTED_ORIGINS[0];
}
