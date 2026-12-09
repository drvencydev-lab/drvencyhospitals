import type { Metadata } from "next";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { getFaqs, getSiteConfig } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Veterinary FAQs | Emergency Care, Vaccination, Surgery & Diagnostics",
  description:
    "Clear, veterinarian-reviewed answers on 24/7 emergency vet care in Hyderabad, dog and cat vaccinations, orthopaedic surgery, and pet diagnostics.",
  alternates: { canonical: "https://drvenkysanimalhospital.com/faqs" },
};

export default async function FaqsPage() {
  const [{ business }, faqs] = await Promise.all([getSiteConfig(), getFaqs()]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ])}
      />
      <JsonLd
        data={buildFaqSchema(
          faqs.map((f) => ({
            question: f.question,
            answer: f.direct_answer,
          }))
        )}
      />

      <div className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "FAQs" }]} />
          <Badge variant="blue" className="mb-4">
            Veterinarian-Reviewed Answers
          </Badge>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-5xl">
            Frequently Asked Veterinary Questions
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Concise clinical guidance for Hyderabad pet parents—covering 24/7
            emergencies, dog &amp; cat vaccinations, surgery, and diagnostics.
          </p>

          <div className="mt-10">
            <Accordion
              items={faqs.map((f) => ({
                id: f.id,
                question: f.question,
                directAnswer: f.direct_answer,
                detailedAnswer: f.detailed_answer,
              }))}
            />
          </div>

          <div className="mt-12 rounded-2xl border border-orange-200 bg-orange-50 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Still have an urgent question about your pet?
              </h2>
              <p className="text-sm text-slate-600">
                Call our 24/7 Sun City hospital desk or book an appointment.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${business.phone_href}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white"
              >
                <PhoneCall className="h-4 w-4" />
                {business.phone_display}
              </a>
              <Link
                href="/book-appointment"
                className="rounded-xl bg-[#169A00] px-4 py-2.5 text-sm font-bold text-white"
              >
                Book Visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
