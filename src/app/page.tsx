import Link from "next/link";
import { ArrowRight, Camera, Clapperboard, Headphones, Mic2, Palette, ShieldCheck, UserCheck, Wrench, Headset, CircleHelp } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import FeaturedStudios from "@/components/FeaturedStudios";
import { CATEGORIES, GUARANTEES, HOW_STEPS } from "@/lib/constants";

const categoryIcons = [Camera, Clapperboard, Headphones, Mic2, Palette];
const guaranteeIcons = [ShieldCheck, UserCheck, Wrench, Headset];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedStudios />

      {/* Browse by category */}
      <section className="section">
        <div className="container-page">
          <div className="mb-10 text-center">
            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
              Find your fit
            </span>
            <h2 className="heading-lg mt-3">Browse by studio category</h2>
            <p className="body-text mx-auto mt-2 max-w-2xl">
              Every creative has a different setup. Pick a category and jump straight into spaces
              built for the work you do.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {CATEGORIES.map((category, index) => {
              const Icon = categoryIcons[index];
              return (
                <Link
                  key={category.name}
                  href={`/studios?category=${encodeURIComponent(category.name)}`}
                  className="card group overflow-hidden hover:-translate-y-1 hover:border-brand-300 dark:hover:border-brand-700"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={category.image}
                      alt={category.short}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
                    <span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-brand-600 backdrop-blur">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white">{category.short}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section id="how-it-works" className="section border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="container-page">
          <div className="mb-12 text-center">
            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
              Simple by design
            </span>
            <h2 className="heading-lg mt-3">How booking works</h2>
            <p className="body-text mx-auto mt-2 max-w-2xl">
              From browsing to wrapping a shoot, StudioSpace keeps the whole process in one place.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_STEPS.map((step, index) => (
              <div key={step.number} className="relative">
                {index < HOW_STEPS.length - 1 && (
                  <span className="absolute left-14 top-7 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-brand-300 to-transparent lg:block" />
                )}
                <div className="card h-full p-6">
                  <span className="font-display text-4xl font-black text-brand-100 dark:text-brand-900">
                    {step.number}
                  </span>
                  <h3 className="heading-md mt-3">{step.title}</h3>
                  <p className="body-text mt-2 text-sm">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Host guarantee */}
      <section className="section bg-slate-50 dark:bg-slate-900/40">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
              Book with confidence
            </span>
            <h2 className="heading-lg mt-3">The StudioSpace host guarantee</h2>
            <p className="body-text mt-4">
              Great work needs a safe, reliable space. That is why every listing and every booking on
              StudioSpace comes with a set of promises we actually stand behind.
            </p>
            <Link href="/studios" className="btn-primary mt-6">
              Find a trusted space
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {GUARANTEES.map((item, index) => {
              const Icon = guaranteeIcons[index];
              return (
                <div key={item.title} className="card flex gap-4 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-slate-200 dark:border-slate-800">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">
              Good to know
            </span>
            <h2 className="heading-lg mt-3">Questions, answered</h2>
            <p className="body-text mt-3 max-w-md">
              Everything creators and hosts ask us before their first StudioSpace booking.
            </p>
            <CircleHelp className="mt-6 h-12 w-12 text-brand-100 dark:text-brand-900" />
          </div>
          <div className="space-y-3">
            {[
              {
                q: "How does hourly booking work?",
                a: "Pick a studio, choose a date and the exact hours you need. You see the full estimated total before you request the booking — no hidden fees.",
              },
              {
                q: "Can I cancel a booking?",
                a: "Yes. While a booking is Pending you can cancel it from My Bookings with one click and no penalty.",
              },
              {
                q: "Do I need to own a studio to join?",
                a: "Not at all. Browse and book as a creator, or list your own space as a host. You can do both with the same account.",
              },
              {
                q: "How do hosts get paid?",
                a: "Hosts set their own hourly rate and deposit. StudioSpace tracks each confirmed booking so payments and records stay transparent.",
              },
            ].map((item) => (
              <details key={item.q} className="card group p-5">
                <summary className="cursor-pointer list-none font-bold text-slate-900 marker:hidden dark:text-white">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-brand-600 transition-transform group-open:rotate-45 dark:text-brand-400">+</span>
                  </span>
                </summary>
                <p className="body-text mt-3 text-sm">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-16 text-center dark:bg-slate-800 sm:px-12">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-600/20 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl" />
            <div className="relative">
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                Got a space creators would love?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-300">
                List your studio in minutes, set your own rates and let the bookings come to you.
              </p>
              <Link href="/add-studio" className="btn-primary mt-8">
                Host Your Space
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
