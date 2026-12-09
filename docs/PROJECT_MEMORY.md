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
