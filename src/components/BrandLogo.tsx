import Link from "next/link";
import { cn } from "@/lib/utils";

export function ApertureMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn("h-9 w-9", className)}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <circle cx="24" cy="24" r="17" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M24 7v9M38.7 15.5l-7.8 4.5M38.7 32.5l-7.8-4.5M24 41v-9M9.3 32.5l7.8-4.5M9.3 15.5l7.8 4.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="4" fill="currentColor" />
    </svg>
  );
}

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="StudioSpace home">
      <span className="text-brand-600 transition-transform duration-300 group-hover:rotate-45 dark:text-brand-400">
        <ApertureMark />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
        Studio<span className="text-brand-600 dark:text-brand-400">Space</span>
      </span>
      {!compact && (
        <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400 lg:inline">
          Beta
        </span>
      )}
    </Link>
  );
}
