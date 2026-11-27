import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <svg viewBox="0 0 320 220" className="w-full max-w-sm" role="img" aria-label="An empty studio with a camera on a tripod">
        <rect x="20" y="20" width="280" height="180" rx="18" className="fill-slate-100 dark:fill-slate-800" />
        <rect x="45" y="45" width="230" height="130" rx="10" className="fill-white dark:fill-slate-900" />
        <path d="M45 175 130 100l55 45 40-30 50 60Z" className="fill-brand-100 dark:fill-brand-950/40" />
        <circle cx="225" cy="80" r="22" className="fill-amber-100 dark:fill-amber-950/40" />
        <circle cx="225" cy="80" r="12" className="fill-amber-300/70 dark:fill-amber-700/50" />
        <rect x="126" y="112" width="52" height="34" rx="6" className="fill-slate-800 dark:fill-slate-700" />
        <circle cx="152" cy="129" r="11" className="fill-slate-500" />
        <circle cx="152" cy="129" r="6" className="fill-slate-900" />
        <path d="M152 146v32m-22 0h44" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-slate-700 dark:text-slate-300" />
        <text x="160" y="198" textAnchor="middle" className="fill-brand-600 font-bold" fontSize="20">4 0 4</text>
      </svg>
      <h1 className="heading-lg mt-8">This set is empty</h1>
      <p className="body-text mt-2 max-w-md">
        The page you were looking for went off script. Let us take you back to the good stuff.
      </p>
      <Link href="/" className="btn-primary mt-6">
        <ArrowLeft className="h-4 w-4" />
        Return to Home
      </Link>
    </div>
  );
}
