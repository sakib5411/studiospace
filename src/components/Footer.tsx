"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import BrandLogo from "@/components/BrandLogo";
import { XLogo } from "@/components/XLogo";
import { CATEGORIES } from "@/lib/constants";

const socials = [
  { label: "X", href: "https://x.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  function subscribe(event: React.FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setEmail("");
    toast.success("You're on the list! Watch your inbox for studio drops.");
  }

  return (
    <footer id="about" className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <BrandLogo />
            <p className="body-text mt-4 max-w-sm text-sm">
              StudioSpace connects creators with the spaces they need to make great work — and helps
              hosts turn unused rooms into real income.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-brand-500 dark:hover:text-brand-400"
                >
                  {social.label === "X" ? (
                    <XLogo className="h-3.5 w-3.5" />
                  ) : (
                    <span className="text-[10px] font-bold">{social.label.slice(0, 2).toUpperCase()}</span>
                  )}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="heading-md mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link className="text-slate-600 hover:text-brand-600 dark:text-slate-300" href="/">Home</Link></li>
              <li><Link className="text-slate-600 hover:text-brand-600 dark:text-slate-300" href="/studios">All Studios</Link></li>
              <li><Link className="text-slate-600 hover:text-brand-600 dark:text-slate-300" href="/#how-it-works">How It Works</Link></li>
              <li><Link className="text-slate-600 hover:text-brand-600 dark:text-slate-300" href="/add-studio">Host Your Space</Link></li>
              <li><Link className="text-slate-600 hover:text-brand-600 dark:text-slate-300" href="/my-bookings">My Bookings</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="heading-md mb-4">Popular Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.name}>
                  <Link
                    className="text-slate-600 hover:text-brand-600 dark:text-slate-300"
                    href={`/studios?category=${encodeURIComponent(category.name)}`}
                  >
                    {category.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="heading-md mb-4">Studio Dispatch</h3>
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
              New spaces, creative tips and member stories — once a month.
            </p>
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@studio.com"
                aria-label="Email for newsletter"
                className="input"
              />
              <button type="submit" className="btn-primary shrink-0 px-4">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} StudioSpace. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/terms" className="hover:text-brand-600">Terms & Conditions</Link>
            <Link href="/privacy" className="hover:text-brand-600">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
