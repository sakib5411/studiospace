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
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import BookingModal from "@/components/BookingModal";
import EmptyState from "@/components/EmptyState";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { Studio } from "@/lib/types";
import { cn, formatCurrency, getInitials } from "@/lib/utils";

const reviews = [
  { name: "Maya R.", text: "Exactly as described. Spotless space, fast wifi and the host was lovely.", rating: 5 },
  { name: "Devon K.", text: "The lighting setup saved us hours. Would book again in a heartbeat.", rating: 5 },
  { name: "Priya S.", text: "Easy check-in and a really smooth session. Highly recommend.", rating: 4 },
];

export default function StudioDetailsPage() {
  const params = useParams<{ id: string }>();
  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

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
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="card p-5">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="body-text mt-3 text-sm">“{review.text}”</p>
              <p className="mt-4 text-xs font-bold text-slate-700 dark:text-slate-200">{review.name}</p>
            </div>
          ))}
        </div>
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
