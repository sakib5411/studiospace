"use client";

import { useState } from "react";
import { ImagePlus, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { uploadImage } from "@/lib/image-upload";
import { AMENITIES, CATEGORIES } from "@/lib/constants";
import type { Studio, User } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: "create" | "edit";
  user: User;
  initial?: Studio;
  onSuccess: () => void;
};

export default function StudioForm({ mode, user, initial, onSuccess }: Props) {
  const [title, setTitle] = useState(initial?.title || "");
  const [category, setCategory] = useState(initial?.category || CATEGORIES[0].name);
  const [hourlyRate, setHourlyRate] = useState(String(initial?.hourlyRate ?? ""));
  const [securityDeposit, setSecurityDeposit] = useState(String(initial?.securityDeposit ?? ""));
  const [maxCapacity, setMaxCapacity] = useState(String(initial?.maxCapacity ?? ""));
  const [location, setLocation] = useState(initial?.location || "");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl || "");
  const [amenities, setAmenities] = useState<string[]>(initial?.amenities || []);
  const [overview, setOverview] = useState(initial?.overview || "");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function toggleAmenity(amenity: string) {
    setAmenities((current) =>
      current.includes(amenity) ? current.filter((item) => item !== amenity) : [...current, amenity]
    );
  }

  async function handleUpload(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setImageUrl(url);
      toast.success("Image uploaded successfully.");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setUploading(false);
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !location.trim() || !imageUrl.trim() || !overview.trim()) {
      toast.error("Please complete all required fields.");
      return;
    }
    if (!hourlyRate || Number(hourlyRate) <= 0) {
      toast.error("Hourly rate must be greater than zero.");
      return;
    }

    const payload = {
      title: title.trim(),
      category,
      hourlyRate: Number(hourlyRate),
      securityDeposit: Number(securityDeposit) || 0,
      maxCapacity: Number(maxCapacity) || 1,
      location: location.trim(),
      imageUrl: imageUrl.trim(),
      gallery: initial?.gallery?.length ? initial.gallery : [imageUrl.trim()],
      amenities,
      overview: overview.trim(),
      rating: initial?.rating ?? 4.8,
    };

    setSubmitting(true);
    try {
      if (mode === "create") {
        await api("/api/studios", { method: "POST", body: payload });
        toast.success("Studio listed successfully!");
      } else {
        await api(`/api/studios/${initial?._id}`, { method: "PUT", body: payload });
        toast.success("Studio updated successfully!");
      }
      onSuccess();
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      <div className="card p-6">
        <h2 className="heading-md">The basics</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="title" className="label">Studio title *</label>
            <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. The Aperture Cyc Wall" className="input" />
          </div>
          <div>
            <label htmlFor="category" className="label">Category *</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="input">
              {CATEGORIES.map((item) => <option key={item.name} value={item.name}>{item.short}</option>)}
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="location" className="label">Location / address *</label>
            <input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Brooklyn, New York" className="input" />
          </div>
          <div>
            <label htmlFor="hourlyRate" className="label">Hourly rate ($) *</label>
            <input id="hourlyRate" type="number" min="1" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} placeholder="85" className="input" />
          </div>
          <div>
            <label htmlFor="deposit" className="label">Security deposit ($)</label>
            <input id="deposit" type="number" min="0" value={securityDeposit} onChange={(e) => setSecurityDeposit(e.target.value)} placeholder="200" className="input" />
          </div>
          <div>
            <label htmlFor="capacity" className="label">Max capacity</label>
            <input id="capacity" type="number" min="1" value={maxCapacity} onChange={(e) => setMaxCapacity(e.target.value)} placeholder="8" className="input" />
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="heading-md">Visuals & details</h2>
        <div className="mt-5 space-y-5">
          <div>
            <label htmlFor="imageUrl" className="label">Image URL *</label>
            <input id="imageUrl" type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://images.unsplash.com/…" className="input" />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Paste a URL or upload an image below.</p>
          </div>
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 py-8 text-center transition hover:border-brand-500 hover:bg-brand-50/50 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-brand-500">
            {uploading ? <Loader2 className="h-6 w-6 animate-spin text-brand-600" /> : <UploadCloud className="h-6 w-6 text-brand-600" />}
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {uploading ? "Uploading…" : "Upload an image to imgbb"}
            </span>
            <span className="text-xs text-slate-500">PNG, JPG up to 10 MB</span>
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => handleUpload(e.target.files?.[0])} />
          </label>
          {imageUrl && (
            <div className="relative h-48 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Studio preview" className="h-full w-full object-cover" />
            </div>
          )}
          <div>
            <label htmlFor="overview" className="label">Detailed overview *</label>
            <textarea id="overview" rows={6} value={overview} onChange={(e) => setOverview(e.target.value)} placeholder="Describe the space, the gear, the vibe and what creators can do here…" className="input resize-none" />
          </div>
          <div>
            <span className="label">Amenities</span>
            <div className="flex flex-wrap gap-2">
              {AMENITIES.map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                    amenities.includes(amenity)
                      ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400"
                      : "border-slate-300 text-slate-600 hover:border-brand-400 dark:border-slate-700 dark:text-slate-300"
                  )}
                >
                  {amenity}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="heading-md">Host information</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <span className="label">Name (read-only)</span>
            <input value={user.name} readOnly className="input cursor-not-allowed opacity-70" />
          </div>
          <div>
            <span className="label">Email (read-only)</span>
            <input value={user.email} readOnly className="input cursor-not-allowed opacity-70" />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button type="submit" disabled={submitting || uploading} className="btn-primary">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          {submitting ? "Saving…" : mode === "create" ? "List Studio" : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
