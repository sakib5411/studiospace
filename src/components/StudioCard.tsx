"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Heart, MapPin, Star, Users } from "lucide-react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { CATEGORIES } from "@/lib/constants";
import type { Studio } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

export function StudioCardSkeleton() {
  return (
    <div className="card h-full overflow-hidden p-0">
      <div className="skeleton aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-5 w-24 rounded-full" />
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-10 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default function StudioCard({ studio }: { studio: Studio }) {
  const { user } = useAuth();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const categoryLabel =
    CATEGORIES.find((c) => c.name === studio.category)?.short || studio.category;

  useEffect(() => {
    if (!user) {
      setSaved(false);
      return;
    }
    api<{ studioIds: string[] }>("/api/wishlist/me")
      .then((data) => setSaved(data.studioIds.includes(studio._id)))
      .catch(() => setSaved(false));
  }, [user, studio._id]);

  async function toggleSaved() {
    if (!user) {
      toast.error("Log in to save your favourite studios.");
      router.push(`/login?redirect=/studios/${studio._id}`);
      return;
    }
    setBusy(true);
    try {
      if (saved) {
        await api(`/api/wishlist/${studio._id}`, { method: "DELETE" });
        setSaved(false);
        toast.success("Removed from saved studios.");
      } else {
        await api(`/api/wishlist/${studio._id}`, { method: "POST" });
        setSaved(true);
        toast.success("Saved to your wishlist.");
      }
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:border-brand-300 hover:shadow-2xl dark:hover:border-brand-700">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={studio.imageUrl}
          alt={studio.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="badge absolute left-3 top-3 bg-white/95 text-brand-700 shadow-sm backdrop-blur dark:bg-slate-900/95 dark:text-brand-400">
          {categoryLabel}
        </span>
        <button
          type="button"
          onClick={toggleSaved}
          disabled={busy}
          aria-label={saved ? "Remove from wishlist" : "Save studio"}
          className={cn(
            "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm backdrop-blur transition hover:scale-110 disabled:opacity-60 dark:bg-slate-900/95",
            saved ? "text-rose-500" : "text-slate-500 hover:text-rose-500"
          )}
        >
          <Heart className={cn("h-4 w-4", saved && "fill-current")} />
        </button>
        <span className="badge absolute bottom-3 right-3 gap-1 bg-slate-900/85 text-white backdrop-blur">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {studio.rating?.toFixed?.(1) || "New"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="heading-md line-clamp-1 text-lg">{studio.title}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {studio.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            Up to {studio.maxCapacity}
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="text-lg font-extrabold text-slate-900 dark:text-white">
            {formatCurrency(studio.hourlyRate)}
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400"> / hr</span>
          </p>
          <Link href={`/studios/${studio._id}`} className="btn-secondary px-3 py-2 text-xs">
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
