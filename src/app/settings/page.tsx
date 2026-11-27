"use client";

import { useEffect, useState } from "react";
import { Loader2, Moon, Save, Sun } from "lucide-react";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";

function SettingsContent() {
  const { user, refresh } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhotoURL(user.photoURL || "");
    }
  }, [user]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    setSaving(true);
    try {
      await api("/api/auth/me", { method: "PATCH", body: { name: name.trim(), photoURL: photoURL.trim() } });
      await refresh();
      toast.success("Profile updated.");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  if (!user) return null;

  return (
    <div className="container-page max-w-3xl py-12 lg:py-16">
      <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
        Account
      </span>
      <h1 className="heading-lg mt-3">Settings</h1>
      <p className="body-text mt-2">Update your profile and choose how StudioSpace looks for you.</p>

      <form onSubmit={submit} className="card mt-8 p-6">
        <h2 className="heading-md">Profile details</h2>
        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="settings-email" className="label">Email (read-only)</label>
            <input id="settings-email" value={user.email} readOnly className="input cursor-not-allowed opacity-70" />
          </div>
          <div>
            <label htmlFor="settings-name" className="label">Name</label>
            <input id="settings-name" value={name} onChange={(event) => setName(event.target.value)} className="input" />
          </div>
          <div>
            <label htmlFor="settings-photo" className="label">Photo URL</label>
            <input id="settings-photo" type="url" value={photoURL} onChange={(event) => setPhotoURL(event.target.value)} className="input" />
          </div>
          {photoURL && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoURL} alt="Avatar preview" className="h-16 w-16 rounded-xl object-cover" />
          )}
        </div>
        <button type="submit" disabled={saving} className="btn-primary mt-6">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save changes
        </button>
      </form>

      <div className="card mt-6 p-6">
        <h2 className="heading-md">Appearance</h2>
        <p className="body-text mt-2 text-sm">Switch between the light and dark studio themes.</p>
        <button type="button" onClick={toggleTheme} className="btn-secondary mt-4">
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          Currently {theme} — switch to {theme === "light" ? "dark" : "light"}
        </button>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <PrivateRoute>
      <SettingsContent />
    </PrivateRoute>
  );
}
