"use client";

import { useCallback, useEffect, useState } from "react";
import { CalendarDays, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import type { Booking, BookingStatus } from "@/lib/types";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

const statusStyles: Record<BookingStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  Confirmed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  Completed: "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400",
  Cancelled: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export default function HostBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api<{ bookings: Booking[] }>("/api/bookings/host");
      setBookings(data.bookings);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function changeStatus(booking: Booking, status: "Confirmed" | "Completed") {
    setUpdating(booking._id);
    try {
      await api(`/api/bookings/${booking._id}/status`, { method: "PATCH", body: { status } });
      toast.success(`Booking marked ${status.toLowerCase()}.`);
      load();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setUpdating(null);
    }
  }

  return (
    <section className="mt-14">
      <div className="mb-6">
        <h2 className="heading-lg">Reservations for your studios</h2>
        <p className="body-text mt-2 text-sm">Review incoming requests and update their status.</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
        </div>
      ) : bookings.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {bookings.map((booking) => (
            <div key={booking._id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="heading-md truncate text-base">{booking.studioTitle}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {booking.userName} · {booking.userEmail}
                  </p>
                </div>
                <span className={cn("badge shrink-0", statusStyles[booking.status])}>{booking.status}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand-500" />{formatDate(booking.date)}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-500" />{booking.startTime} – {booking.endTime}</span>
                <span className="font-semibold">{formatCurrency(booking.hourlyRate)}/hr</span>
              </div>
              {booking.note && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">“{booking.note}”</p>}
              <div className="mt-4 flex gap-2">
                {booking.status === "Pending" && (
                  <button
                    type="button"
                    disabled={updating === booking._id}
                    onClick={() => changeStatus(booking, "Confirmed")}
                    className="btn-primary px-3 py-2 text-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Confirm
                  </button>
                )}
                {booking.status === "Confirmed" && (
                  <button
                    type="button"
                    disabled={updating === booking._id}
                    onClick={() => changeStatus(booking, "Completed")}
                    className="btn-secondary px-3 py-2 text-xs"
                  >
                    Mark completed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card px-6 py-12 text-center">
          <CalendarDays className="mx-auto h-8 w-8 text-slate-400" />
          <p className="body-text mt-3 text-sm">No reservations for your studios yet.</p>
        </div>
      )}
    </section>
  );
}
