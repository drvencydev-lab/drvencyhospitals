import type { Metadata } from "next";
import { PhoneCall } from "lucide-react";
import { getServices, getSiteConfig } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { VeterinaryServicesShowcase } from "@/components/services/VeterinaryServicesShowcase";

export const metadata: Metadata = {
  title: "Veterinary Services in Hyderabad | 24/7 Care, Surgery & Diagnostics",
  description:
    "Explore all 24/7 veterinary services at Dr. Venky's Animal Hospital in Sun City, Hyderabad: Emergency Care, Orthopaedic & Soft Tissue Surgery, Digital X-Ray, Ultrasound, Blood Tests & Vaccination.",
  alternates: { canonical: "https://drvenkysanimalhospital.com/services" },
};

export default async function ServicesPage() {
  const [{ business }, services] = await Promise.all([
    getSiteConfig(),
    getServices(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Veterinary Services", path: "/services" },
        ])}
      />
      <div className="bg-gradient-to-b from-slate-50 to-white paw-pattern-bg pt-12 pb-32 sm:pt-16 md:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Veterinary Services" }]} />
          <div className="max-w-3xl space-y-4 mb-10">
            <Badge variant="emerald">Complete Veterinary Care · 24/7</Badge>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-5xl">
              Veterinary Services at Dr. Venky&apos;s Animal Hospital
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Every department—from 24/7 emergency trauma and MVSc-led surgery
              to in-house digital radiology and preventive vaccination—works
              together under one roof in Sun City, Hyderabad.
            </p>
          </div>

          <VeterinaryServicesShowcase
            services={services}
            phoneDisplay={business.phone_display}
            phoneHref={business.phone_href}
            enableSearch
          />

          <div className="mt-14 rounded-3xl bg-slate-900 p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Need Immediate Emergency Assistance?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Speak directly with our 24/7 veterinary triage desk in Sun City.
              </p>
            </div>
            <a
              href={`tel:${business.phone_href}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#C2410C]"
            >
              <PhoneCall className="h-4 w-4" />
              Call {business.phone_display}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
