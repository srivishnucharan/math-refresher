import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL("https://math-refresher.vercel.app"),
  title: {
    template: "%s · MathRefresher",
    default: "MathRefresher — refresh your maths, one topic at a time",
  },
  description:
    "Short, focused lessons and self-checking practice for the school and college maths you half-remember: fractions, algebra, exponents, logarithms, trigonometry, calculus and statistics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className="flex min-h-full flex-col bg-slate-950 text-slate-200 antialiased">
        <Header />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-slate-800">
          <div className="mx-auto max-w-4xl px-4 py-6 text-sm text-slate-500">
            MathRefresher — study notes and practice, kept locally in your browser.
          </div>
        </footer>
      </body>
    </html>
  );
}
