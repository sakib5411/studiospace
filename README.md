# StudioSpace

A peer-to-peer marketplace where creators discover, filter and book photography studios, sound stages, podcast rooms, music suites and art workshops by the hour — and hosts turn their creative spaces into income.

## Submission Links

- **My client-side code GitHub repository:** https://github.com/sakib5411/studiospace
- **My server-side code GitHub repository:** https://github.com/sakib5411/studiospace-server
- **My live website link:** https://studiospace-tawny-two.vercel.app/
## Features

- 🎬 **Dynamic studio discovery** — hero slider with 3 slides, `.limit(6)` featured studios from MongoDB, category cards and a filterable grid with search, price and sorting.
- 🔐 **Secure authentication** — registration with live password validation, login, Google sign-in and sessions restored from a JWT HTTPOnly cookie, so private routes survive a reload.
- 📅 **Real booking flow** — a booking modal with live price calculation, Pending status, cancellation for pending slots, and server-side double-booking prevention.
- 🛠 **Full host CRUD** — add, update and delete studio listings with imgbb image upload, amenity tags, confirmation modals and toast feedback everywhere.
- 🌗 **Polished experience** — light/dark theme toggle, branded skeleton loaders, friendly empty states, custom illustrated 404 page, Sonner toasts and a responsive layout for mobile, tablet and desktop.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS with a custom design system |
| UI feedback | Sonner toasts + custom modal dialogs |
| Slider | Swiper.js |
| Icons | Lucide React |
| Backend | [StudioSpace Server](../studiospace-server) — Express + MongoDB + JWT |

## Local setup

```bash
npm install
copy .env.example .env     # fill in the values below
npm run dev                # http://localhost:3000
```

Environment variables:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Backend URL, default `http://localhost:5000` |
| `NEXT_PUBLIC_SITE_URL` | Frontend URL, default `http://localhost:3000` |
| `NEXT_PUBLIC_IMGBB_API_KEY` | imgbb API key for image uploads |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client ID for social login |

Start the server first (`npm run dev` inside `studiospace-server`) and optionally run `npm run seed` there to load demo studios.

## Examiner test credentials

| Email | Password |
| --- | --- |
| `tester@studiospace.app` | `Test123` |

New accounts can be created at `/register`. Passwords must contain an uppercase letter, a lowercase letter and be at least 6 characters long.

## Deployment

```bash
npm run build
# Vercel: import this folder as a Next.js project (vercel.json included)
```

Two API modes are supported:

- **Local development** — set `NEXT_PUBLIC_API_URL=http://localhost:5000` (the Express server).
- **Vercel / production** — **do not set `NEXT_PUBLIC_API_URL`**. The app then uses its
  own same-origin Next.js API routes (`/api/studios`, `/api/bookings`, …) backed directly
  by MongoDB, so no separate server URL is required.

Set these in the **Vercel dashboard → Settings → Environment Variables** and redeploy:

| Variable | Value |
| --- | --- |
| `MONGODB_URI` | Your Atlas connection string (required by the serverless routes) |
| `JWT_SECRET` | A long random secret (must match the Express server if both are used) |
| `DB_NAME` | `studiospace` |
| `NEXT_PUBLIC_SITE_URL` | Your Vercel URL |
| `NEXT_PUBLIC_IMGBB_API_KEY` | imgbb key for image uploads |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client ID |

`NEXT_PUBLIC_*` values are embedded at build time, so a **redeploy is required** after
changing them. App Router handles direct loads of every route, so refreshing
`/my-bookings` or `/studios/[id]` never results in a 404. Replace the live URL at
the top of this file with your own deployment.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero slider, featured studios, categories, booking workflow, host guarantee |
| `/studios` | Searchable/filterable studio grid (filters stored in the URL) |
| `/studios/[id]` | Gallery, amenities, host, live availability, reviews and booking modal |
| `/login`, `/register` | Email/password and Google authentication |
| `/add-studio`, `/studios/edit/[id]`, `/my-listings` | Host CRUD with imgbb upload |
| `/my-bookings` | Reservations, cancellation and PDF invoices |
| `/dashboard`, `/settings`, `/wishlist` | Private account areas |
