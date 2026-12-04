import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found | Zenara Designs',
  description:
    "The page you're looking for doesn't exist. Return to our homepage to explore our web design services for Markham and the GTA.",
  robots: { index: false, follow: false },
};

// Dark like the rest of the site: the global navbar is white-on-transparent and
// disappears on a light background.
export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-6 pt-24 pb-16">
      <div className="text-center text-white">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan-400">404</p>
        <h1 className="mb-4 text-4xl font-bold">Page Not Found</h1>
        <p className="mb-8 text-lg text-slate-300">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-cyan-600"
          >
            Return to Home
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:border-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
