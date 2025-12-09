import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-fade-in flex min-h-screen flex-col items-center justify-center bg-[#050505] px-4 text-center text-zinc-100">
      <div className="mb-4 text-5xl">🧭</div>
      <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-400">
        The page you’re looking for doesn’t exist or may have been moved.
      </p>
      <Link
        href="/dashboard"
        className="mt-5 inline-flex items-center justify-center rounded-full bg-[#4c6fff] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform transition-colors duration-200 hover:bg-[#3f58d6] active:scale-95"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
