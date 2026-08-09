import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { GET, PATCH, POST, PUT } from "../fetchData";

function mockFetch(status: number, body: unknown) {
  const fn = vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  });
  vi.stubGlobal("fetch", fn);
  return fn;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const helloSchema = z.object({ hello: z.string() });

describe("GET", () => {
  it("fetches and validates against the schema", async () => {
    const fetchMock = mockFetch(200, { hello: "world" });
    const data = await GET("/hello", helloSchema);
    expect(data).toEqual({ hello: "world" });
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/hello"),
      expect.objectContaining({ method: "GET" }),
    );
  });

  it("throws when the response is not ok", async () => {
    mockFetch(500, {});
    await expect(GET("/broken", helloSchema)).rejects.toThrow(
      "Request failed: 500",
    );
  });

  it("throws when the response doesn't match the schema", async () => {
    mockFetch(200, { wrong: "shape" });
    await expect(GET("/hello", helloSchema)).rejects.toThrow();
  });

  it("returns cached data without refetching within staleTime", async () => {
    const fetchMock = mockFetch(200, { hello: "cached" });
    await GET("/cache-a", helloSchema, { cache: true, staleTime: 10_000 });
    const second = await GET("/cache-a", helloSchema, {
      cache: true,
      staleTime: 10_000,
    });
    expect(second).toEqual({ hello: "cached" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("refetches once staleTime has elapsed", async () => {
    vi.useFakeTimers();
    const fetchMock = mockFetch(200, { hello: "fresh" });
    await GET("/cache-b", helloSchema, { cache: true, staleTime: 1000 });
    vi.advanceTimersByTime(1001);
    await GET("/cache-b", helloSchema, { cache: true, staleTime: 1000 });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("force bypasses a fresh cache entry", async () => {
    const fetchMock = mockFetch(200, { hello: "forced" });
    await GET("/cache-c", helloSchema, { cache: true, staleTime: 10_000 });
    await GET("/cache-c", helloSchema, {
      cache: true,
      staleTime: 10_000,
      force: true,
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe("mutations", () => {
  it("PUT sends the method and body", async () => {
    const fetchMock = mockFetch(200, { hello: "updated" });
    await PUT("/hello", { hello: "updated" });
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/hello"),
      expect.objectContaining({
        method: "PUT",
        body: JSON.stringify({ hello: "updated" }),
      }),
    );
  });

  it("stages input validation before sending, without calling fetch on failure", async () => {
    const fetchMock = mockFetch(200, {});
    await expect(
      POST("/hello", { hello: 5 }, { inputSchema: helloSchema }),
    ).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("validates the response when a responseSchema is given", async () => {
    mockFetch(200, { wrong: "shape" });
    await expect(
      PATCH("/hello", {}, { responseSchema: helloSchema }),
    ).rejects.toThrow();
  });

  it("returns raw json when no responseSchema is given", async () => {
    mockFetch(200, { anything: 1 });
    const result = await POST("/hello", {});
    expect(result).toEqual({ anything: 1 });
  });
});
