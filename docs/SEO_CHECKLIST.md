# SEO, GEO, AEO & Local SEO Implementation Checklist

- [x] **Indexable SSR Content:** Next.js App Router SSR/ISR across all 23 public routes (replacing the legacy Vite SPA).
- [x] **Unique Metadata:** Every page exports unique `title`, `description`, `canonical`, and Open Graph tags.
- [x] **Structured Data (JSON-LD):**
  - `VeterinaryCare` + `WebSite` in root layout
  - `BreadcrumbList` on all subpages
  - `Service` on all 13 clinical service pages
  - `Person` on `/doctors`
  - `FAQPage` on `/`, `/faqs`, and service pages
  - `Article` with `author` & `reviewedBy` on `/blog/[slug]`
- [x] **Technical SEO Files:** Dynamic `/sitemap.xml`, `/robots.txt`, and `/llms.txt`.
- [x] **Legacy 301 Redirects:** `/home`, `/aboutus`, `/ourteam`, `/contactus`, `/customer`, `/shipping-and-delivery`, `/cancellation-and-refund` configured in `next.config.ts`.
- [x] **Local SEO NAP Consistency:** `Dr. Venky's Animal Hospital`, `078988 87888`, `Above Dwaraka Honda Showroom, Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad, Telangana 500091`, and `Open 24 Hours` sourced dynamically from `site_settings`.
- [x] **AEO Direct Answer Blocks:** Concise clinical summary boxes at the top of service pages, FAQs, and blog articles.
