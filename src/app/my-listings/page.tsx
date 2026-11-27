"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ConfirmModal from "@/components/ConfirmModal";
import HostBookings from "@/components/HostBookings";
import EmptyState from "@/components/EmptyState";
import PrivateRoute from "@/components/PrivateRoute";
import { api, errorMessage } from "@/lib/api";
import type { Studio } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

function ListingsContent() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState<Studio | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api<{ studios: Studio[] }>("/api/studios/owner/me");
      setStudios(data.studios);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function confirmDelete() {
    if (!target) return;
    setDeleting(true);
    try {
      await api(`/api/studios/${target._id}`, { method: "DELETE" });
      toast.success("Studio deleted successfully.");
      setTarget(null);
      load();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
            Host dashboard
          </span>
          <h1 className="heading-lg mt-3">My studio listings</h1>
          <p className="body-text mt-2">Manage the spaces you have listed on StudioSpace.</p>
        </div>
        <Link href="/add-studio" className="btn-primary self-start">
          <Plus className="h-4 w-4" />
          Add New Studio
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => <div key={index} className="skeleton h-28 w-full rounded-2xl" />)}
        </div>
      ) : studios.length ? (
        <div className="space-y-4">
          {studios.map((studio) => (
            <div key={studio._id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={studio.imageUrl} alt={studio.title} className="h-28 w-full rounded-xl object-cover sm:h-24 sm:w-36" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="heading-md text-lg">{studio.title}</h2>
                  <span className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{studio.category}</span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {studio.location}
                </p>
                <p className="mt-2 font-bold text-slate-900 dark:text-white">
                  {formatCurrency(studio.hourlyRate)}<span className="text-sm font-medium text-slate-500"> / hr</span>
                </p>
              </div>
              <div className="flex gap-2">
                <Link href={`/studios/${studio._id}`} className="btn-secondary px-3 py-2 text-xs">
                  <CalendarCheck className="h-3.5 w-3.5" />
                  View
                </Link>
                <Link href={`/studios/edit/${studio._id}`} className="btn-secondary px-3 py-2 text-xs">
                  <Pencil className="h-3.5 w-3.5" />
                  Update
                </Link>
                <button type="button" onClick={() => setTarget(studio)} className="btn px-3 py-2 text-xs text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40">
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState variant="listings" />
      )}

      <HostBookings />

      <ConfirmModal
        open={Boolean(target)}
        title="Delete this studio?"
        description={`“${target?.title || ""}” will be permanently removed along with its bookings. This cannot be undone.`}
        confirmLabel="Delete studio"
        loading={deleting}
        onConfirm={confirmDelete}
        onClose={() => setTarget(null)}
      />
    </div>
  );
}

export default function MyListingsPage() {
  return (
    <PrivateRoute>
      <ListingsContent />
    </PrivateRoute>
  );
}
