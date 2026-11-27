"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck, Heart, Plus, Store, ArrowUpRight } from "lucide-react";
import PrivateRoute from "@/components/PrivateRoute";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";

type Counts = { listings: number; bookings: number; saved: number };

function DashboardContent() {
  const { user } = useAuth();
  const [counts, setCounts] = useState<Counts>({ listings: 0, bookings: 0, saved: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api<{ studios: unknown[] }>("/api/studios/owner/me"),
      api<{ bookings: unknown[] }>("/api/bookings/me"),
      api<{ studioIds: string[] }>("/api/wishlist/me"),
    ])
      .then(([listings, bookings, saved]) =>
        setCounts({
          listings: listings.studios.length,
          bookings: bookings.bookings.length,
          saved: saved.studioIds.length,
        })
      )
      .catch(() => setCounts({ listings: 0, bookings: 0, saved: 0 }))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "My listings", value: counts.listings, href: "/my-listings", icon: Store, tone: "bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400" },
    { label: "My bookings", value: counts.bookings, href: "/my-bookings", icon: CalendarCheck, tone: "bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400" },
    { label: "Saved studios", value: counts.saved, href: "/wishlist", icon: Heart, tone: "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400" },
  ];

  return (
    <div className="container-page py-12 lg:py-16">
      <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
        Dashboard
      </span>
      <h1 className="heading-lg mt-3">Hi {user?.name.split(" ")[0]}, welcome back 👋</h1>
      <p className="body-text mt-2">Here is a quick look at your StudioSpace activity.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="card group p-6 hover:-translate-y-1 hover:border-brand-300">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.tone}`}>
              <card.icon className="h-5 w-5" />
            </span>
            <p className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              {loading ? "—" : card.value}
            </p>
            <p className="mt-1 flex items-center justify-between text-sm font-medium text-slate-600 dark:text-slate-300">
              {card.label}
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-brand-600" />
            </p>
          </Link>
        ))}
      </div>

      <div className="card mt-8 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="heading-md">Ready to host another space?</h2>
          <p className="body-text mt-1 text-sm">List a studio in a few minutes and start earning from your space.</p>
        </div>
        <Link href="/add-studio" className="btn-primary self-start">
          <Plus className="h-4 w-4" />
          Add New Studio
        </Link>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <PrivateRoute>
      <DashboardContent />
    </PrivateRoute>
  );
}
