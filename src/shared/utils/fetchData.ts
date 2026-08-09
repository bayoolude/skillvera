import type { ZodType } from "zod";

const BASE_URL = import.meta.env.VITE_API_BASE_PATH;

interface CacheEntry {
  data: unknown;
  timestamp: number;
}

const cache = new Map<string, CacheEntry>();

async function rawFetch(method: string, url: string, body?: unknown): Promise<unknown> {
  const res = await fetch(`${BASE_URL}${url}`, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

interface GetOptions {
  cache?: boolean;
  staleTime?: number;
  force?: boolean;
}

export async function GET<T>(url: string, schema: ZodType<T>, opts: GetOptions = {}): Promise<T> {
  const { cache: useCache = false, staleTime = 0, force = false } = opts;

  if (useCache && !force) {
    const entry = cache.get(url);
    if (entry && Date.now() - entry.timestamp < staleTime) return entry.data as T;
  }

  const data = schema.parse(await rawFetch("GET", url));
  if (useCache) cache.set(url, { data, timestamp: Date.now() });
  return data;
}

interface MutateOptions<T> {
  inputSchema?: ZodType<unknown>;
  responseSchema?: ZodType<T>;
}

async function mutateRequest<T>(
  method: "POST" | "PUT" | "PATCH",
  url: string,
  body: unknown,
  opts: MutateOptions<T>,
): Promise<T> {
  opts.inputSchema?.parse(body);
  const json = await rawFetch(method, url, body);
  return opts.responseSchema ? opts.responseSchema.parse(json) : (json as T);
}

export function POST<T = unknown>(url: string, body: unknown, opts: MutateOptions<T> = {}): Promise<T> {
  return mutateRequest("POST", url, body, opts);
}

export function PUT<T = unknown>(url: string, body: unknown, opts: MutateOptions<T> = {}): Promise<T> {
  return mutateRequest("PUT", url, body, opts);
}

export function PATCH<T = unknown>(url: string, body: unknown, opts: MutateOptions<T> = {}): Promise<T> {
  return mutateRequest("PATCH", url, body, opts);
}
