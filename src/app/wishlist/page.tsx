"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import EmptyState from "@/components/EmptyState";
import PrivateRoute from "@/components/PrivateRoute";
import StudioCard from "@/components/StudioCard";
import { api } from "@/lib/api";
import type { Studio } from "@/lib/types";

function WishlistContent() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api<{ studioIds: string[] }>("/api/wishlist/me"),
      api<{ studios: Studio[] }>("/api/studios"),
    ])
      .then(([saved, all]) => {
        const ids = new Set(saved.studioIds);
        setStudios(all.studios.filter((studio) => ids.has(studio._id)));
      })
      .catch(() => setStudios([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="mb-8">
        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
          Saved for later
        </span>
        <h1 className="heading-lg mt-3">Saved studios</h1>
        <p className="body-text mt-2">All the spaces you hearted, ready when you are.</p>
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
        </div>
      ) : studios.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => <StudioCard key={studio._id} studio={studio} />)}
        </div>
      ) : (
        <EmptyState variant="wishlist" />
      )}
    </div>
  );
}

export default function WishlistPage() {
  return (
    <PrivateRoute>
      <WishlistContent />
    </PrivateRoute>
  );
}
