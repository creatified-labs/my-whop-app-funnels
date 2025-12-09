"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="page-fade-in min-h-screen bg-white text-gray-900 dark:bg-[#050505] dark:text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 text-4xl">⚠️</div>
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
          An unexpected error occurred while rendering this page.
        </p>
        {error?.message && (
          <p className="mt-2 max-w-lg break-words text-xs text-gray-400 dark:text-zinc-500">
            {error.message}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-full bg-[#4c6fff] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform transition-colors duration-200 hover:bg-[#3f58d6] active:scale-95"
          >
            Try again
          </button>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-xs font-medium text-gray-700 transition-transform transition-colors duration-200 hover:border-[#4c6fff] hover:text-gray-900 active:scale-95 dark:border-[#2a2a2a] dark:bg-[#111111] dark:text-zinc-300 dark:hover:text-white"
          >
            Go to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
