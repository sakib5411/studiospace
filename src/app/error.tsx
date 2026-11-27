"use client";

import { useEffect } from "react";
import { RotateCcw, TriangleAlert } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
        <TriangleAlert className="h-8 w-8" />
      </div>
      <h1 className="heading-lg mt-6">Something went off script</h1>
      <p className="body-text mt-2 max-w-md text-sm">
        We hit an unexpected error while loading this page. Try again — your session is safe.
      </p>
      <button type="button" onClick={reset} className="btn-primary mt-6">
        <RotateCcw className="h-4 w-4" />
        Try again
      </button>
    </div>
  );
}
