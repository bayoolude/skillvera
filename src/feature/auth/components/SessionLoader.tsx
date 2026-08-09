import { LoaderCircle } from "lucide-react";

export function SessionLoader() {
  return (
    <main className="session-loader" aria-live="polite" aria-label="Loading session">
      <LoaderCircle className="spin" size={24} />
    </main>
  );
}
