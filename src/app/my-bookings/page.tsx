"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Download, XCircle } from "lucide-react";
import { toast } from "sonner";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import PrivateRoute from "@/components/PrivateRoute";
import { api, errorMessage } from "@/lib/api";
import { downloadBookingInvoice } from "@/lib/invoice";
import type { Booking, BookingStatus } from "@/lib/types";
import { calculateTotal, cn, formatCurrency, formatDate } from "@/lib/utils";

const statusStyles: Record<BookingStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  Confirmed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  Completed: "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400",
  Cancelled: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

function BookingsContent() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState<Booking | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api<{ bookings: Booking[] }>("/api/bookings/me");
      setBookings(data.bookings);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function confirmCancel() {
    if (!target) return;
    setCancelling(true);
    try {
      await api(`/api/bookings/${target._id}/cancel`, { method: "PATCH" });
      toast.success("Booking cancelled.");
      setTarget(null);
      load();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setCancelling(false);
    }
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="mb-8">
        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
          Your schedule
        </span>
        <h1 className="heading-lg mt-3">My bookings</h1>
        <p className="body-text mt-2">Track every reservation and manage pending requests in one place.</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => <div key={index} className="skeleton h-32 w-full rounded-2xl" />)}
        </div>
      ) : bookings.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {bookings.map((booking) => (
            <div key={booking._id} className="card overflow-hidden">
              <div className="flex flex-col gap-4 p-5 sm:flex-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={booking.studioImage} alt={booking.studioTitle} className="h-28 w-full rounded-xl object-cover sm:h-28 sm:w-32" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <Link href={`/studios/${booking.studioId}`} className="heading-md text-lg hover:text-brand-600">
                      {booking.studioTitle}
                    </Link>
                    <span className={cn("badge", statusStyles[booking.status])}>{booking.status}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand-500" />{formatDate(booking.date)}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-500" />{booking.startTime} – {booking.endTime}</span>
                  </div>
                  {booking.note && <p className="mt-2 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">“{booking.note}”</p>}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-3 dark:border-slate-800 dark:bg-slate-800/30">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Estimated total</p>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(calculateTotal(booking.hourlyRate, booking.startTime, booking.endTime))}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(booking.status === "Confirmed" || booking.status === "Completed") && (
                    <button
                      type="button"
                      onClick={() => downloadBookingInvoice(booking)}
                      className="btn-secondary px-3 py-2 text-xs"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Invoice PDF
                    </button>
                  )}
                  {booking.status === "Pending" && (
                    <button
                      type="button"
                      onClick={() => setTarget(booking)}
                      className="btn px-3 py-2 text-xs text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState variant="bookings" />
      )}

      <ConfirmModal
        open={Boolean(target)}
        title="Cancel this booking?"
        description={`Your reservation for “${target?.studioTitle || ""}” on ${formatDate(target?.date)} will be cancelled.`}
        confirmLabel="Cancel booking"
        loading={cancelling}
        onConfirm={confirmCancel}
        onClose={() => setTarget(null)}
      />
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <PrivateRoute>
      <BookingsContent />
    </PrivateRoute>
  );
}
