import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight text-slate-100">
          MathRefresher
        </Link>
        <nav className="flex items-center gap-4 text-sm text-slate-400">
          <Link
            href="/#roadmap"
            className="transition-colors hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            Roadmap
          </Link>
          {/* TODO: point this at the real repository URL once published. */}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
