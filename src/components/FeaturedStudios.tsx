"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StudioCard, { StudioCardSkeleton } from "@/components/StudioCard";
import EmptyState from "@/components/EmptyState";
import { api } from "@/lib/api";
import type { Studio } from "@/lib/types";

export default function FeaturedStudios() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api<{ studios: Studio[] }>("/api/studios?featured=true")
      .then((data) => {
        if (active) setStudios(data.studios);
      })
      .catch(() => {
        if (active) setStudios([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section bg-slate-50 dark:bg-slate-900/40">
      <div className="container-page">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
              Handpicked for you
            </span>
            <h2 className="heading-lg mt-3">Featured studios</h2>
            <p className="body-text mt-2 max-w-xl">
              Top-rated spaces that creators keep coming back to. Book one for your next project.
            </p>
          </div>
          <Link href="/studios" className="btn-secondary self-start">
            View all studios
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <StudioCardSkeleton key={index} />
            ))}
          </div>
        ) : studios.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studios.map((studio) => (
              <StudioCard key={studio._id} studio={studio} />
            ))}
          </div>
        ) : (
          <EmptyState
            variant="search"
            title="Featured studios are on their way"
            description="Our hosts are setting up their spaces. Check back soon — or explore everything available now."
            actionLabel="Browse all studios"
          />
        )}
      </div>
    </section>
  );
}
