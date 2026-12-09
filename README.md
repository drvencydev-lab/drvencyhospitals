# Dr. Venky's Animal Hospital — Digital Platform & PWA

Production-ready Next.js (App Router, TypeScript, Tailwind CSS) + Supabase veterinary hospital platform, Progressive Web App (PWA), Pet Parent Health Portal, and full CRM/CMS Admin Dashboard for **Dr. Venky's Animal Hospital** (Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad).

## Key Features
- **23 SEO/GEO/AEO Public Pages** with SSR, JSON-LD structured data, dynamic `sitemap.xml`, `robots.txt`, `llms.txt`, and 301 legacy redirects.
- **Installable PWA** (`manifest.webmanifest`, service worker `/sw.js`, `/offline` emergency card, 5-tab mobile bottom nav, persistent 24/7 emergency call bar).
- **Appointment Booking & Triage** with medical document upload, WhatsApp/Email notification adapters, and reschedule/cancel support.
- **Role-Based Portals:**
  - `/portal` — Pet Parent Portal (multi-pet profiles, prescriptions, X-rays/ultrasound/blood reports, vaccine reminders, printable invoices)
  - `/doctor` — Doctor Clinical Workspace (queue, treatment notes, prescription builder)
  - `/receptionist` — Front Desk CRM (walk-in registration, check-ins, enquiries)
  - `/admin` — 100% Dynamic CMS & CRM (doctors, services, blogs, FAQs, Google reviews, brand colours/logo, NAP, RBAC, integrations, audit logs)

## Quick Start
```bash
cp .env.example .env.local
npm install
npm run dev
```

See [docs/DEPLOYMENT_AND_ENV.md](./docs/DEPLOYMENT_AND_ENV.md) for Supabase SQL setup and admin promotion.
