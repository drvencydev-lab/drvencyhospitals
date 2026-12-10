# Project Memory — Dr. Venky's Animal Hospital

## Core Business Identity (Source of Truth — Never Hardcode in UI; Seed into DB `site_settings`)
- **Brand Name:** Dr. Venky's Animal Hospital (`DR. VENKYS ANIMAL HOSPITAL`)
- **Logo Rule:** Use the official supplied logo (`/images/brand/logo-full.jpg`) and emblem (`/images/brand/favicon-emblem.png`). Do not redesign, recreate, modify, or distort. "Animal Hospital" must remain visually secondary to "Dr. Venky's".
- **Operational Address:** Above Dwaraka Honda Showroom, Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad, Telangana 500091, India
- **Registered Address:** 58/p, Himagirinagar, Gandhamguda, Gandipet, Gandipet Mandal, K.V. Rangareddy, Telangana 500091, India
- **Primary Phone:** `078988 87888` (`tel:+917898887888`)
- **Email:** `info@drvenkysanimalhospital.com`
- **Operating Hours:** Open 24 Hours, 7 Days a Week (24/7 Emergency & Critical Care)
- **Instagram:** `@drvenkysanimalhospital` (`https://www.instagram.com/drvenkysanimalhospital/`)
- **YouTube:** `https://www.youtube.com/@DrVenkysAnimalHospital`
- **Google Maps Coordinates:** `17.3632828, 78.3943725` (`DR.VENKYS PET CLINIC`)
- **Google Business Profile:** ~4.4 stars, ~275 reviews at brief time (must be dynamic/editable in DB, never hardcoded).
- **Lead Doctor:** Dr. Venkatesh (Dr. Venky), MVSc (Surgeon & Radiology), photo at `/images/doctors/dr-venky.jpg`.

## Legacy Site Audit & Redirects Required
Old site (`https://drvenkysanimalhospital.com/`) was a Vite React SPA with 0% SSR indexability, placeholder footer phone `+91 98765 43210`, and duplicate team alt text.
Legacy routes to 301-redirect in `next.config.ts`:
- `/home` -> `/`
- `/aboutus` -> `/about-us`
- `/services` -> `/services` (kept)
- `/ourteam` -> `/doctors`
- `/contactus` -> `/contact-us`
- `/customer` -> `/portal`
- `/terms-and-conditions` -> `/terms-and-conditions` (kept)
- `/privacy-policy` -> `/privacy-policy` (kept)
- `/shipping-and-delivery`, `/cancellation-and-refund` -> `/terms-and-conditions`

## Architecture Decisions
- **Framework:** Next.js 15+ App Router, TypeScript, Tailwind CSS v4, Lucide React, Recharts/custom SVG charts, Zod validation.
- **Backend & DB:** Supabase (PostgreSQL + Auth + Storage + Row-Level Security).
- **100% CMS/CRM Driven:** All public pages read from `site_settings`, `pages`, `services`, `doctors`, `testimonials`, `faqs`, `blog_posts`, `media_assets`, `navigation_items`, `redirects`, `integrations_config` with resilient fallback defaults if Supabase env vars are not yet configured locally.
- **Role-Based Access Control (RBAC):** `super_admin`, `admin`, `doctor`, `receptionist`, `pet_parent`.
- **PWA:** `manifest.webmanifest`, service worker (`/sw.js`), offline fallback (`/offline`), mobile bottom nav (`Home`, `Services`, `Appointments`, `My Pets`, `Profile`), persistent 24/7 Emergency Call CTA.

## Deployment & UI/UX Refinements (Dec 2026)
- **GitHub & Vercel:** Hosted at `https://drvenkysanimalhospital.com` / `https://drvenkypetstore.vercel.app` (`drvencydev-lab/drvencyhospitals`). Multi-service `vercel.json` routes `/api/v1/(.*)` to the NestJS `backend` service (bound via `BACKEND_URL`) and `/(.*)` to the Next.js `app` service. Requires Vercel CLI `68.9.0+` for service-targeted `rewrites`.
- **Service & Secondary Page UX:** `ServicePageView.tsx` includes a sticky desktop booking card, category-aware "Before You Arrive" prep strip, and doctor attribution link; `VeterinaryServicesShowcase.tsx` uses horizontally scrollable mobile tabs, a search clear button, and a 24/7 triage empty-state CTA; `doctors/page.tsx` uses `next/image` and quick-scan badges; `book-appointment/page.tsx` displays a 3-step progress guide; `contact-us/page.tsx` adds a one-tap WhatsApp Desk CTA; all updated pages include `pb-32 md:pb-16` for mobile bottom bar clearance.
- **Digital Pet Book, OP Visit Logging & 5-Day Countdown Reminders:** `/portal` includes a multi-pet **Pet Book Diary** (chronological OP visits, vaccinations, prescriptions, diagnostics, print support, and a **Certified 100% Vaccinated Pet** badge) plus a **5-Day Daily Countdown** alert banner (`5 days to go` ... `1 day to go` / `Due Today!`) with zero-cost PWA push notifications (`public/sw.js`), as well as **Pet Photo**, **Parent Photo**, and **Family Photo** uploads (`POST /api/portal/photos`). `/receptionist` includes an **OP Visit & Vaccination Log** (`POST /api/visits`), a **Vaccination Due & Reminder Queue** (`POST /api/reminders` + zero-cost `wa.me` WhatsApp links), and an in-store **POS Billing & Invoice Counter** (`POST/PATCH /api/invoices` supporting **Cash at Desk** and **Online GPay/UPI/Card** without Razorpay).
