# API Documentation — Dr. Venky's Animal Hospital & VHMS

## 1. Next.js App Router APIs (`/api/*`)
- `POST /api/appointments` — Public/authenticated appointment & triage booking (Zod-validated, rate-limited, triggers WhatsApp/Email confirmation).
- `GET /api/appointments` — Authenticated appointment list (pet parent sees own; staff sees all or doctor-filtered).
- `PATCH /api/appointments/[id]` — Reschedule, cancel, check-in, or update status.
- `POST /api/enquiries` — Contact & emergency callback submission (rate-limited).
- `POST /api/uploads` — Authenticated/booking medical document upload to private `medical-documents` bucket (JPG/PNG/WebP/PDF, max 5MB).
- `GET / POST /api/admin/cms` — Staff/Admin CRUD for CMS tables, site settings, integrations, and user roles with automatic `audit_logs`.
- `POST /api/vhms` — Staff VHMS operations (diagnostic requests, 8-step lab status transitions, surgery scheduling, ward cage status, pharmacy inventory, invoicing).
- `POST /api/store-gateway` — Isolated Dr. Venky's Pet Store referral gateway (returns consented contact info only; never clinical data).

## 2. NestJS Modular Monolith APIs (`backend/`, `/api/v1/*`)
- `GET /api/v1/patients/search?q=` — Search by `PAT-` patient ID, pet name, owner name, or mobile.
- `POST /api/v1/patients/register` — Register new patient with auto-generated `PAT-YYYY-XXXX` ID.
- `POST /api/v1/clinical/emr/amend` — Create versioned EMR amendment without overwriting finalised records.
- `GET / PATCH /api/v1/clinical/diagnostics/requests` — 8-step lab/imaging workflow.
- `GET /api/v1/clinical/surgeries` — Surgery & anaesthesia schedule.
- `GET /api/v1/clinical/wards` — Visual inpatient ward & cage occupancy board.
- `GET / POST /api/v1/operations/pharmacy/inventory` & `issue` — Inventory, batch/expiry alerts, stock issue.
- `GET /api/v1/operations/billing/summary` — Invoices, payments, and configurable tax settings.
- `POST /api/v1/webhooks/razorpay` — HMAC-SHA256 verified payment webhook.
- `POST /api/v1/store-gateway/consented-referral` — Consented Pet Store referral endpoint.
