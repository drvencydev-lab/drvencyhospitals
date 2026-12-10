# Task Tracker — Dr. Venky's Animal Hospital Platform

## Phase 1: Discovery, Brand & SEO/GEO Strategy
- [x] Inspect workspace and existing `https://drvenkysanimalhospital.com/` bundle
- [x] Download lead doctor photo (`dr-venky.jpg`) and stage official logo & favicon
- [x] Create `docs/PROJECT_MEMORY.md` & `docs/TASK_TRACKER.md`
- [ ] Create `docs/BRAND_GUIDELINES.md` from official logo & emblem
- [ ] Create `docs/SEO_GEO_COMPETITOR_ANALYSIS.md` (keywords, gaps, competitors)

## Phase 2: Next.js, Design System & PWA Foundation
- [ ] Initialize Next.js (App Router, TypeScript, Tailwind CSS, ESLint)
- [ ] Configure `next.config.ts` (AVIF/WebP, security headers, 301 legacy redirects)
- [ ] Build custom design system (`Button`, `Card`, `Badge`, `Input`, `Select`, `Modal`, `Accordion`, `Breadcrumbs`, `Toast`)
- [ ] Build responsive Header, Mega-Menu, Footer (100% DB-driven) & Mobile Bottom Navigation + Persistent Emergency Call CTA
- [ ] Configure PWA (`manifest.webmanifest`, custom icons from official emblem, `sw.js`, `/offline`, install prompt)

## Phase 3: Supabase Database, Auth, Storage & Security
- [ ] Write complete PostgreSQL schema + RLS policies (`supabase/migrations/0001_initial_schema.sql`)
- [ ] Write realistic seed data (`supabase/seed.sql`) with all 23 pages, services, Dr. Venky, FAQs, blogs, navigation, redirects
- [ ] Create Supabase SSR/browser/admin clients (`src/lib/supabase/*`)
- [ ] Implement RBAC middleware & role guards (`admin`, `doctor`, `receptionist`, `pet_parent`)
- [ ] Implement rate limiting, Zod validation, and audit logging helpers

## Phase 4: 23 Public SEO / GEO / AEO Pages
- [ ] `/` Home (Conversion-focused: Hero, 24/7 Emergency, Services, Surgery, Diagnostics, Team, Why Us, Facilities, Dynamic Reviews, FAQs, Blog, Map, Emergency Banner)
- [ ] `/about-us`, `/doctors`
- [ ] `/services`, `/emergency-veterinary-care`, `/veterinary-surgery`, `/orthopaedic-surgery`, `/soft-tissue-surgery`, `/vaccination`, `/pet-grooming`, `/dental-care`
- [ ] `/diagnostic-services`, `/blood-tests`, `/digital-x-ray`, `/ultrasound-scanning`, `/laboratory-services`, `/inpatient-hospitalisation`
- [ ] `/blog`, `/blog/[slug]`, `/faqs`, `/contact-us`, `/book-appointment`, `/privacy-policy`, `/terms-and-conditions`
- [ ] JSON-LD Schema engine (`VeterinaryCare`, `Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `Person`, `Article`, `FAQPage`)
- [ ] Dynamic `sitemap.xml`, `robots.txt`, `llms.txt`

## Phase 5: Appointment Booking & Notification Integrations
- [ ] Full multi-step / smart Appointment Booking form (pet parent + pet details + reason + doctor + slot + medical document upload + emergency triage banner)
- [ ] Appointment API routes (`POST/GET/PATCH /api/appointments`) with confirmation, reschedule, cancel
- [ ] Integration adapters: WhatsApp Business API, Email (Resend/SMTP), SMS (MSG91/Twilio), Razorpay (optional booking fee), Google Analytics/GTM/GSC

## Phase 6: Pet Parent Portal & CRM/CMS Dashboards
- [ ] Auth pages (`/login`, `/register`, `/forgot-password`)
- [ ] `/portal` Pet Parent Portal (multi-pet profiles, medical/vaccination/treatment history, prescriptions, diagnostic reports, uploaded docs, downloadable invoices, upcoming reminders)
- [ ] `/admin` Full CRM & CMS Dashboard (Doctors/Staff, Services, Appointments Calendar, Emergency Enquiries, Pets & Medical Records, Prescriptions & Labs, Hospitalisation, Testimonials/Google Reviews, Pages/CMS, Blogs & FAQs, Contact Enquiries, Media Gallery, SEO & Redirects, Users & RBAC, Integrations Settings, Analytics & Audit Logs)
- [ ] `/doctor` Doctor Dashboard (Assigned appointments, patient profiles, treatment notes, prescription builder, diagnostic uploads, follow-up plans)
- [ ] `/receptionist` Receptionist Dashboard (Walk-in/phone customer & pet registration, scheduling, check-ins, status updates, enquiry logging)

## Phase 7: Verification & Documentation
- [ ] Run TypeScript check (`npx tsc --noEmit`) and production build (`npm run build`)
- [ ] Verify all 23 routes, sitemap, robots, llms.txt, manifest, and API routes
- [ ] Deliver `README.md`, `docs/DEPLOYMENT_AND_ENV.md`, `docs/ADMIN_SETUP.md`, `docs/SEO_CHECKLIST.md`, `docs/TESTING_REPORT.md`

## Phase 8: Vercel Multi-Service Deployment & UI/UX Refinements
- [x] Configure `vercel.json` multi-service routing (`app` Next.js + `backend` NestJS with `BACKEND_URL` binding) and deploy to `https://drvenkypetstore.vercel.app`
- [x] Enhance `ServicePageView.tsx` with sticky desktop booking card, category-specific prep strip, and `/doctors` attribution link
- [x] Refine `VeterinaryServicesShowcase.tsx` with horizontally scrollable mobile tabs, search clear button, and 24/7 triage fallback
- [x] Optimize `doctors/page.tsx` with `next/image` and same-day consult badges
- [x] Improve `book-appointment/page.tsx` (3-step guide) and `contact-us/page.tsx` (WhatsApp Desk CTA) plus `pb-32 md:pb-16` mobile bottom clearance across updated pages
- [x] Update `docs/PROJECT_MEMORY.md` and `docs/TASK_TRACKER.md` and verify `npm run typecheck`

## Phase 9: Digital Pet Book, OP Visit Sync & 5-Day Countdown Reminders
- [x] Build `POST /api/visits` and `POST /api/reminders` for OP visit logging, vaccination tracking, and zero-cost reminder dispatch (`communication_logs`)
- [x] Add multi-pet **Digital Pet Book / Health Diary**, **Certified 100% Vaccinated Pet** badge, and **5-Day Daily Countdown** PWA alerts in `/portal`
- [x] Add **OP Visit & Vaccination Log** and **Vaccination Due & Reminder Queue** in `/receptionist`
- [x] Sync OP visits in `/doctor` and add **Vaccination Due & 5-Day Countdown Reminders** in `/admin`
- [x] Verify `npm run typecheck` and `npm run build` (41/41 routes passing)

## Phase 10: Portal Photo Memories & Receptionist POS Billing
- [x] Add `POST /api/portal/photos` and Pet/Parent/Family photo upload UI in `/portal`
- [x] Add `POST/PATCH /api/invoices` and in-store **POS Billing & Invoice Counter** in `/receptionist` (Cash & Store Online UPI/Card, no Razorpay)
- [x] Verify `npm run typecheck` and `npm run build` (43/43 routes passing)
