"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Clock, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Studio } from "@/lib/types";
import { calculateTotal, cn, formatCurrency } from "@/lib/utils";

type Props = {
  studio: Studio;
  open: boolean;
  onClose: () => void;
  onBooked?: () => void;
};

const today = new Date().toISOString().slice(0, 10);

export default function BookingModal({ studio, open, onClose, onBooked }: Props) {
  const { user } = useAuth();
  const router = useRouter();
  const [date, setDate] = useState(today);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("12:00");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const total = useMemo(
    () => calculateTotal(studio.hourlyRate, startTime, endTime),
    [studio.hourlyRate, startTime, endTime]
  );

  if (!open) return null;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!user) {
      toast.error("Please log in to reserve a studio.");
      router.push(`/login?redirect=/studios/${studio._id}`);
      return;
    }
    setSubmitting(true);
    try {
      await api("/api/bookings", {
        method: "POST",
        body: { studioId: studio._id, date, startTime, endTime, note },
      });
      toast.success("Booking request sent! Track it in My Bookings.");
      onClose();
      onBooked?.();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="relative my-8 w-full max-w-lg animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
          Reserve this space
        </span>
        <h2 id="booking-title" className="heading-md mt-3 text-2xl">{studio.title}</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{studio.location}</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="booking-date" className="label">Shoot date</label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="booking-date"
                type="date"
                required
                min={today}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={cn("input pl-10")}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="start-time" className="label">Start time</label>
              <div className="relative">
                <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="start-time"
                  type="time"
                  required
                  value={startTime}
                  onChange={(event) => setStartTime(event.target.value)}
                  className="input pl-10"
                />
              </div>
            </div>
            <div>
              <label htmlFor="end-time" className="label">End time</label>
              <div className="relative">
                <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="end-time"
                  type="time"
                  required
                  value={endTime}
                  onChange={(event) => setEndTime(event.target.value)}
                  className="input pl-10"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="booking-note" className="label">Note for the host <span className="font-normal text-slate-400">(optional)</span></label>
            <textarea
              id="booking-note"
              rows={3}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Tell the host what you're shooting…"
              className="input resize-none"
            />
          </div>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
              <span>{formatCurrency(studio.hourlyRate)} × hours</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900 dark:border-slate-700 dark:text-white">
              <span>Estimated total</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Security deposit of {formatCurrency(studio.securityDeposit)} is handled directly with the host.
            </p>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {submitting ? "Sending request…" : "Request Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
