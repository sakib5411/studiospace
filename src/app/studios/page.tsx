"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, SlidersHorizontal } from "lucide-react";
import StudioCard, { StudioCardSkeleton } from "@/components/StudioCard";
import EmptyState from "@/components/EmptyState";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { Studio } from "@/lib/types";

function ExploreContent() {
  const params = useSearchParams();
  const router = useRouter();
  const [category, setCategory] = useState(params.get("category") || "All");
  const [query, setQuery] = useState(params.get("q") || "");
  const [maxPrice, setMaxPrice] = useState(params.get("maxPrice") || "");
  const [sort, setSort] = useState(params.get("sort") || "newest");
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCategory(params.get("category") || "All");
    setQuery(params.get("q") || "");
    setMaxPrice(params.get("maxPrice") || "");
    setSort(params.get("sort") || "newest");
  }, [params]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (category !== "All") next.set("category", category);
    if (query.trim()) next.set("q", query.trim());
    if (maxPrice) next.set("maxPrice", maxPrice);
    if (sort !== "newest") next.set("sort", sort);
    const queryString = next.toString();
    router.replace(queryString ? `/studios?${queryString}` : "/studios", { scroll: false });
  }, [category, query, maxPrice, sort, router]);

  const load = useCallback(async () => {
    setLoading(true);
    const search = new URLSearchParams();
    if (category !== "All") search.set("category", category);
    if (query.trim()) search.set("q", query.trim());
    if (maxPrice) search.set("maxPrice", maxPrice);
    search.set("sort", sort);

    try {
      const data = await api<{ studios: Studio[] }>(`/api/studios?${search.toString()}`);
      setStudios(data.studios);
    } catch {
      setStudios([]);
    } finally {
      setLoading(false);
    }
  }, [category, query, maxPrice, sort]);

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [load]);

  function clearFilters() {
    setCategory("All");
    setQuery("");
    setMaxPrice("");
    setSort("newest");
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="mb-8">
        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
          Explore
        </span>
        <h1 className="heading-lg mt-3">Find your next creative space</h1>
        <p className="body-text mt-2 max-w-2xl">
          Browse verified studios, filter by what matters and book only the hours you need.
        </p>
      </div>

      <div className="card mb-8 flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, city or keyword…"
            aria-label="Search studios"
            className="input"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
            className="input w-auto min-w-44"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((item) => (
              <option key={item.name} value={item.name}>{item.short}</option>
            ))}
          </select>
          <select
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            aria-label="Maximum hourly rate"
            className="input w-auto min-w-36"
          >
            <option value="">Any price</option>
            <option value="60">Under $60/hr</option>
            <option value="100">Under $100/hr</option>
            <option value="150">Under $150/hr</option>
            <option value="200">Under $200/hr</option>
          </select>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort studios"
            className="input w-auto min-w-36"
          >
            <option value="newest">Newest first</option>
            <option value="rating">Top rated</option>
            <option value="priceAsc">Price: low to high</option>
            <option value="priceDesc">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <SlidersHorizontal className="h-4 w-4" />
          {loading ? "Finding spaces…" : `${studios.length} ${studios.length === 1 ? "studio" : "studios"} found`}
        </p>
        <button type="button" onClick={clearFilters} className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
          Clear filters
        </button>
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
        <EmptyState title="No studios match those filters" description="Try a different category, location or price range — your next space is out there." actionHref="/studios" />
      )}
    </div>
  );
}

export default function StudiosPage() {
  return (
    <Suspense fallback={<div className="container-page flex min-h-[60vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-brand-600" /></div>}>
      <ExploreContent />
    </Suspense>
  );
}
