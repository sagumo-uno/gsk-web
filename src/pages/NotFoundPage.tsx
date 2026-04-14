import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-stone-50 to-white">
      <div className="minimal-pattern absolute inset-0 opacity-[0.4] pointer-events-none" aria-hidden />

      <div className="absolute top-1/4 -right-24 h-72 w-72 rounded-full bg-amber-400/20 blur-[100px] pointer-events-none" aria-hidden />
      <div className="absolute bottom-1/4 -left-16 h-64 w-64 rounded-full bg-orange-400/15 blur-[90px] pointer-events-none" aria-hidden />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50 text-amber-700 shadow-lg shadow-amber-900/5">
          <Compass className="h-8 w-8" strokeWidth={1.5} />
        </div>

        <p className="mb-3 font-display text-8xl sm:text-9xl font-bold leading-none tracking-tight">
          <span className="bg-gradient-to-br from-amber-600 via-orange-500 to-amber-700 bg-clip-text text-transparent">404</span>
        </p>

        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-black max-w-lg mb-4">
          This page isn&apos;t on the map
        </h1>
        <p className="text-gray-600 text-sm sm:text-base max-w-md leading-relaxed mb-10">
          The link may be outdated, or the page was moved. Head back to Global Shift Kenya or open your assignee itinerary.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-gray-900 bg-white px-6 py-3.5 text-sm font-semibold text-black hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            to="/itinerary"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 hover:from-amber-700 hover:to-orange-600 transition-all"
          >
            Assignee itinerary
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-16 text-[11px] uppercase tracking-[0.2em] text-gray-400">Global Shift Kenya</p>
      </div>
    </div>
  );
}
