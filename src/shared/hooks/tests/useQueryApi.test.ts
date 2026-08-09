import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useQueryApi } from "../useQueryApi";

function resolveAfter<T>(value: T, ms = 0): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

describe("useQueryApi", () => {
  it("starts with no data, no error, not loading", () => {
    const { result } = renderHook(() => useQueryApi<{ hello: string }>());
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("sets loading true while the promise is pending, then resolves with data", async () => {
    const { result } = renderHook(() => useQueryApi<{ hello: string }>());

    let runPromise!: Promise<{ hello: string } | null>;
    act(() => {
      runPromise = result.current.run(() => resolveAfter({ hello: "world" }, 10));
    });

    expect(result.current.loading).toBe(true);

    await act(async () => {
      await runPromise;
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.data).toEqual({ hello: "world" });
    expect(result.current.error).toBeNull();
  });

  it("captures a rejected promise's message as error and leaves data null", async () => {
    const { result } = renderHook(() => useQueryApi<{ hello: string }>());

    await act(async () => {
      await result.current.run(() => Promise.reject(new Error("boom")));
    });

    expect(result.current.error).toBe("boom");
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("falls back to 'Unknown error' for non-Error rejections", async () => {
    const { result } = renderHook(() => useQueryApi<{ hello: string }>());

    await act(async () => {
      await result.current.run(() => Promise.reject("boom"));
    });

    expect(result.current.error).toBe("Unknown error");
  });

  it("resolves run() with the fetched value", async () => {
    const { result } = renderHook(() => useQueryApi<{ hello: string }>());

    let returned: { hello: string } | null = null;
    await act(async () => {
      returned = await result.current.run(() => Promise.resolve({ hello: "value" }));
    });

    expect(returned).toEqual({ hello: "value" });
  });

  it("clears a previous error on a new successful run", async () => {
    const { result } = renderHook(() => useQueryApi<{ hello: string }>());

    await act(async () => {
      await result.current.run(() => Promise.reject(new Error("first fails")));
    });
    expect(result.current.error).toBe("first fails");

    await act(async () => {
      await result.current.run(() => Promise.resolve({ hello: "world" }));
    });

    expect(result.current.error).toBeNull();
    expect(result.current.data).toEqual({ hello: "world" });
  });
});
