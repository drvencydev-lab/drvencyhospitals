import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  PhoneCall,
  ShieldCheck,
  Siren,
} from "lucide-react";
import { BusinessInfo, ServiceItem } from "@/lib/cms/types";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/seo/schema";

export function ServicePageView({
  service,
  business,
  relatedServices,
}: {
  service: ServiceItem;
  business: BusinessInfo;
  relatedServices: ServiceItem[];
}) {
  const breadcrumbs = [
    { label: "Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/${service.slug}` },
        ])}
      />
      <JsonLd data={buildServiceSchema(service, business)} />
      {service.faqs && service.faqs.length > 0 && (
        <JsonLd data={buildFaqSchema(service.faqs)} />
      )}

      <div className="bg-gradient-to-b from-slate-50 to-white paw-pattern-bg pt-10 pb-32 sm:pt-16 md:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="space-y-4">
            <Badge
              variant={
                service.category === "emergency"
                  ? "orange"
                  : service.category === "diagnostics"
                  ? "blue"
                  : "emerald"
              }
            >
              {service.category.toUpperCase()} · OPEN 24/7 IN HYDERABAD
            </Badge>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {service.title}
            </h1>

            <p className="text-base text-slate-600 sm:text-lg leading-relaxed">
              {service.short_description}
            </p>
          </div>

          {/* AEO Direct Answer Box */}
          <div className="mt-8 rounded-2xl border border-[#0077C8]/25 bg-[#EFF6FF]/70 p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#005A99] mb-2">
              <ShieldCheck className="h-4 w-4" />
              Clinical Overview &amp; Quick Answer
            </div>
            <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-900">
              {service.direct_answer}
            </p>
          </div>

          {/* Emergency Triage Callout */}
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-orange-200 bg-orange-50/80 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Siren className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-slate-900">
                  {service.is_emergency_priority
                    ? "Urgent or Life-Threatening Emergency?"
                    : "Need Same-Day Veterinary Evaluation?"}
                </p>
                <p className="text-slate-600">
                  Call our 24/7 Sun City hospital desk directly for immediate
                  triage.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={`tel:${business.phone_href}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C2410C]"
              >
                <PhoneCall className="h-4 w-4" />
                {business.phone_display}
              </a>
              <Link
                href={`/book-appointment?service=${service.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#169A00] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#117A00]"
              >
                <Calendar className="h-4 w-4" />
                Book Visit
              </Link>
            </div>
          </div>

          {/* Visit Prep & What to Expect Strip */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm">
              <p className="font-bold text-slate-900">Before You Arrive</p>
              <p className="mt-0.5 text-slate-600">
                {service.category === "surgery"
                  ? "Confirm fasting instructions with our surgical desk; bring prior lab reports."
                  : service.category === "diagnostics"
                  ? "Bring previous prescriptions or scans for side-by-side comparison."
                  : service.category === "emergency"
                  ? "No prior appointment needed—call ahead so our ICU bay is ready."
                  : "Bring your pet's vaccination booklet and any current medications."}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm">
              <p className="font-bold text-slate-900">Clinical Standard</p>
              <p className="mt-0.5 text-slate-600">
                MVSc-supervised protocols with pet-safe restraint and stress-free handling.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm">
              <p className="font-bold text-slate-900">Reports &amp; Follow-Up</p>
              <p className="mt-0.5 text-slate-600">
                Digital prescriptions, lab summaries, and vaccine reminders in your Pet Portal.
              </p>
            </div>
          </div>

          {/* Detailed Clinical Description & Procedures */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-3">
                  How We Care for Your Pet
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                  {service.full_content}
                </p>
                <div className="mt-4 border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Medically reviewed by{" "}
                    <Link
                      href="/doctors"
                      className="font-semibold text-[#0077C8] hover:underline"
                    >
                      Dr. Venkatesh (Dr. Venky), BVSc &amp; AH, MVSc
                    </Link>{" "}
                    · Sun City, Hydershakote, Bandlaguda Jagir &amp; Hyderabad.
                  </span>
                </div>
              </section>

              {service.faqs && service.faqs.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-slate-900 mb-4">
                    Common Questions About {service.title}
                  </h2>
                  <Accordion
                    items={service.faqs.map((f, idx) => ({
                      id: `${service.slug}-faq-${idx}`,
                      question: f.question,
                      directAnswer: f.answer,
                    }))}
                  />
                </section>
              )}
            </div>

            <aside className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  Key Procedures &amp; Capabilities
                </h2>
                <ul className="space-y-3">
                  {service.key_procedures.map((proc) => (
                    <li
                      key={proc}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#169A00] mt-0.5" />
                      <span>{proc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                  Related Veterinary Services
                </h3>
                <div className="space-y-2">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/${rel.slug}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-[#0077C8] hover:text-[#0077C8] transition-colors"
                    >
                      <span>{rel.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#0077C8]/25 bg-white p-6 shadow-sm lg:sticky lg:top-24">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0077C8]">
                  24/7 Veterinary Desk
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  Schedule {service.title}
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Instant slot confirmation with WhatsApp &amp; email updates.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                  <Link
                    href={`/book-appointment?service=${service.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#169A00] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#117A00] transition-colors"
                  >
                    <Calendar className="h-4 w-4" />
                    Book {service.title}
                  </Link>
                  <a
                    href={`tel:${business.phone_href}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-bold text-[#C2410C] hover:bg-orange-100 transition-colors"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Emergency Call: {business.phone_display}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
