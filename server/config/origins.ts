const DEFAULT_TRUSTED_ORIGINS = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

const VERCEL_HOST_VARIABLES = [
  "VERCEL_URL",
  "VERCEL_BRANCH_URL",
  "VERCEL_PROJECT_PRODUCTION_URL",
] as const;

function splitOrigins(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function toOrigin(value: string | undefined) {
  if (!value) return undefined;
  const url = value.includes("://") ? value : `https://${value}`;
  return new URL(url).origin;
}

function getVercelOrigins() {
  return VERCEL_HOST_VARIABLES.map((key) => toOrigin(process.env[key])).filter(
    (origin): origin is string => Boolean(origin),
  );
}

export function getTrustedOrigins() {
  const configuredOrigins = splitOrigins(
    process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? process.env.CORS_ORIGIN,
  );
  const authOrigin = toOrigin(process.env.BETTER_AUTH_URL);
  const localOrigins =
    process.env.NODE_ENV === "production" ? [] : DEFAULT_TRUSTED_ORIGINS;

  return [
    ...new Set([
      ...localOrigins,
      ...(authOrigin ? [authOrigin] : []),
      ...getVercelOrigins(),
      ...configuredOrigins,
    ]),
  ];
}

export function getAuthBaseURL() {
  if (process.env.BETTER_AUTH_URL) return process.env.BETTER_AUTH_URL;

  const vercelOrigins = getVercelOrigins();
  if (vercelOrigins.length > 0) {
    const productionOrigin = toOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL);

    return {
      allowedHosts: vercelOrigins.map((origin) => new URL(origin).host),
      fallback: productionOrigin ?? vercelOrigins[0],
      protocol: "https" as const,
    };
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "BETTER_AUTH_URL is required outside Vercel production environments",
    );
  }

  return DEFAULT_TRUSTED_ORIGINS[0];
}
