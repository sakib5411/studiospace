"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Eye, EyeOff, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import AuthShell from "@/components/AuthShell";
import GoogleLoginButton from "@/components/GoogleLoginButton";
import { errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { cn, passwordIssues } from "@/lib/utils";

function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirectTo = params.get("redirect") || "/";
  const { user, loading, register } = useAuth();

  useEffect(() => {
    if (!loading && user) router.replace(redirectTo);
  }, [loading, user, router, redirectTo]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const issues = passwordIssues(password);
  const validPassword = issues.length === 0;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !photoURL.trim()) {
      toast.error("Please fill in your name, email and photo URL.");
      return;
    }
    if (!validPassword) {
      toast.error(`Password needs ${issues.join(", ")}.`);
      return;
    }

    setSubmitting(true);
    try {
      await register({ name: name.trim(), email: email.trim(), photoURL: photoURL.trim(), password });
      toast.success("Account created! Please log in to continue.");
      router.push("/login");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="name" className="label">Full name</label>
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Alex Creator"
            className="input"
          />
        </div>
        <div>
          <label htmlFor="email" className="label">Email address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@studio.com"
            className="input"
          />
        </div>
        <div>
          <label htmlFor="photoURL" className="label">Photo URL</label>
          <input
            id="photoURL"
            type="url"
            value={photoURL}
            onChange={(event) => setPhotoURL(event.target.value)}
            placeholder="https://example.com/avatar.jpg"
            className="input"
          />
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••"
              className="input pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {password && (
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-3">
              {[
                { label: "Uppercase", ok: /[A-Z]/.test(password) },
                { label: "Lowercase", ok: /[a-z]/.test(password) },
                { label: "6+ chars", ok: password.length >= 6 },
              ].map((rule) => (
                <li
                  key={rule.label}
                  className={cn(
                    "flex items-center gap-1 font-medium",
                    rule.ok ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"
                  )}
                >
                  {rule.ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                  {rule.label}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {submitting ? "Creating account…" : "Register"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-slate-400">
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
        or sign up with
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
      </div>
      <GoogleLoginButton />

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand-600 hover:underline dark:text-brand-400">
          Login
        </Link>
      </p>
    </>
  );
}

export default function RegisterPage() {
  return (
    <AuthShell title="Create your account" subtitle="Join StudioSpace and start booking or hosting creative spaces.">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />}>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
