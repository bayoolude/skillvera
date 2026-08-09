import { useCallback, useState } from "react";

interface UseQueryApiResult<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  run: (fn: () => Promise<T>) => Promise<T | null>;
}

export function useQueryApi<T>(): UseQueryApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const run = useCallback(async (fn: () => Promise<T>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, error, loading, run };
}
