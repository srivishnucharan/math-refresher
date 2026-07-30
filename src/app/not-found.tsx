import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-2xl font-semibold text-slate-100">Page not found</h1>
      <p className="text-slate-400">
        We couldn&apos;t find what you were looking for.
      </p>
      <Link
        href="/"
        className="rounded-full bg-sky-500/10 px-5 py-2 text-sm font-medium text-sky-300 ring-1 ring-sky-500/30 transition-colors hover:bg-sky-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        Back to home
      </Link>
    </div>
  );
}
