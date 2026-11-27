"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  MapPin,
  MessageSquarePlus,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import BookingModal from "@/components/BookingModal";
import EmptyState from "@/components/EmptyState";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { CATEGORIES } from "@/lib/constants";
import type { Studio } from "@/lib/types";
import { cn, formatCurrency, getInitials } from "@/lib/utils";

type Review = {
  id: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  createdAt?: string;
};

type Slot = { startTime: string; endTime: string; status: string };

const today = new Date().toISOString().slice(0, 10);

export default function StudioDetailsPage() {
  const params = useParams<{ id: string }>();
  const { user } = useAuth();
  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [availabilityDate, setAvailabilityDate] = useState(today);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewing, setReviewing] = useState(false);

  useEffect(() => {
    let active = true;
    api<{ studio: Studio }>(`/api/studios/${params.id}`)
      .then((data) => {
        if (active) setStudio(data.studio);
      })
      .catch(() => {
        if (active) setStudio(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [params.id]);

  function loadReviews() {
    api<{ reviews: Review[] }>(`/api/studios/${params.id}/reviews`)
      .then((data) => setReviews(data.reviews))
      .catch(() => setReviews([]));
  }

  useEffect(() => {
    loadReviews();
  }, [params.id]);

  useEffect(() => {
    api<{ slots: Slot[] }>(`/api/studios/${params.id}/availability?date=${availabilityDate}`)
      .then((data) => setSlots(data.slots))
      .catch(() => setSlots([]));
  }, [params.id, availabilityDate]);

  async function submitReview(event: React.FormEvent) {
    event.preventDefault();
    if (!user) {
      toast.error("Log in to leave a review.");
      return;
    }
    setReviewing(true);
    try {
      await api(`/api/studios/${params.id}/reviews`, { method: "POST", body: { rating, comment } });
      toast.success("Thanks for sharing your experience!");
      setComment("");
      loadReviews();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setReviewing(false);
    }
  }

  if (loading) {
    return (
      <div className="container-page py-12">
        <div className="skeleton h-8 w-48" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="skeleton aspect-[4/3] rounded-2xl" />
          <div className="space-y-4">
            <div className="skeleton h-10 w-3/4" />
            <div className="skeleton h-5 w-1/2" />
            <div className="skeleton h-32 w-full" />
            <div className="skeleton h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!studio) {
    return (
      <div className="container-page py-12">
        <EmptyState
          title="Studio not found"
          description="This listing may have been removed by its host."
          actionLabel="Return to all studios"
          actionHref="/studios"
        />
      </div>
    );
  }

  const images = studio.gallery?.length ? studio.gallery : [studio.imageUrl];
  const categoryLabel = CATEGORIES.find((c) => c.name === studio.category)?.short || studio.category;

  return (
    <div className="container-page py-10 lg:py-14">
      <Link href="/studios" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-600 dark:text-slate-400">
        <ArrowLeft className="h-4 w-4" />
        Back to studios
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[activeImage]} alt={studio.title} className="h-full w-full object-cover" />
            <span className="badge absolute left-4 top-4 bg-white/95 text-brand-700 dark:bg-slate-900/95 dark:text-brand-400">
              {categoryLabel}
            </span>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow hover:bg-white dark:bg-slate-900/90 dark:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow hover:bg-white dark:bg-slate-900/90 dark:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    "h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition",
                    activeImage === index ? "border-brand-500" : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Booking card */}
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {studio.title}
              </h1>
              <span className="badge shrink-0 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
                <Star className="h-3.5 w-3.5 fill-current" />
                {studio.rating?.toFixed?.(1) || "New"}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-500" />{studio.location}</span>
              <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-brand-500" />Up to {studio.maxCapacity} people</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-500" />Hourly bookings</span>
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <div className="flex items-end justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-300">Hourly rate</span>
                <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                  {formatCurrency(studio.hourlyRate)}<span className="text-sm font-medium text-slate-500"> / hr</span>
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Security deposit: {formatCurrency(studio.securityDeposit)} · Transparent pricing, no hidden fees.
              </p>
            </div>

            <button type="button" onClick={() => setBookingOpen(true)} className="btn-primary mt-5 w-full py-3.5 text-base">
              <CalendarCheck className="h-5 w-5" />
              Book Workspace Now
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Free cancellation while your booking is pending.
            </p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="heading-md">Availability</h2>
              <input
                type="date"
                min={today}
                value={availabilityDate}
                onChange={(event) => setAvailabilityDate(event.target.value)}
                aria-label="Check availability for date"
                className="input w-auto py-2 text-xs"
              />
            </div>
            {slots.length ? (
              <p className="body-text mt-3 text-sm">
                <span className="font-semibold text-slate-900 dark:text-white">{slots.length}</span> slot
                {slots.length === 1 ? "" : "s"} already reserved on this date. Pick a different time
                when booking.
              </p>
            ) : (
              <p className="body-text mt-3 text-sm">No bookings yet — the whole day looks open.</p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {slots.map((slot, index) => (
                <span key={`${slot.startTime}-${index}`} className="badge bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {slot.startTime} – {slot.endTime}
                  <span className="ml-1 text-[10px] uppercase opacity-70">{slot.status}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="heading-md">About this space</h2>
            <p className="body-text mt-3 text-sm">{studio.overview}</p>
          </div>

          <div className="card p-6">
            <h2 className="heading-md">Amenities</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {studio.amenities?.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                    <Check className="h-3 w-3" />
                  </span>
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="heading-md">Meet your host</h2>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 font-bold text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
                {getInitials(studio.ownerName)}
              </span>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{studio.ownerName}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Verified StudioSpace host</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="heading-lg">What creators say</h2>
            <p className="body-text mt-1 text-sm">Feedback from hosts and guests in the StudioSpace community.</p>
          </div>
          <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
            <Star className="h-3.5 w-3.5 fill-current" />
            {studio.rating?.toFixed?.(1) || "New"} overall
          </span>
        </div>
        {reviews.length ? (
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.id || review.createdAt || review.userEmail} className="card p-5">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="body-text mt-3 text-sm">“{review.comment}”</p>
                <p className="mt-4 text-xs font-bold text-slate-700 dark:text-slate-200">{review.userName}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="body-text text-sm">No reviews yet. Be the first to share your experience.</p>
        )}

        <form onSubmit={submitReview} className="card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-end">
          <div className="sm:w-40">
            <label htmlFor="review-rating" className="label">Your rating</label>
            <select id="review-rating" value={rating} onChange={(event) => setRating(Number(event.target.value))} className="input">
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>{value} star{value === 1 ? "" : "s"}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label htmlFor="review-comment" className="label">Your review</label>
            <input
              id="review-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="How was your session?"
              className="input"
            />
          </div>
          <button type="submit" disabled={reviewing} className="btn-primary self-start sm:self-auto">
            {reviewing ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageSquarePlus className="h-4 w-4" />}
            Post review
          </button>
        </form>
      </section>

      {bookingOpen && (
        <BookingModal
          studio={studio}
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
          onBooked={() => setBookingOpen(false)}
        />
      )}
    </div>
  );
}
