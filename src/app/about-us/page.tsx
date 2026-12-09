import type { Metadata } from "next";
import Link from "next/link";
import { Award, Clock, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { getDoctors, getSiteConfig } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "About Dr. Venky's Animal Hospital | 24/7 Veterinary Care Hyderabad",
  description:
    "Learn about Dr. Venky's Animal Hospital in Sun City, Hydershakote & Bandlaguda Jagir, Hyderabad—24/7 emergency care, MVSc surgical expertise, and in-house diagnostics.",
  alternates: { canonical: "https://drvenkysanimalhospital.com/about-us" },
};

export default async function AboutUsPage() {
  const [{ business }, doctors] = await Promise.all([
    getSiteConfig(),
    getDoctors(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about-us" },
        ])}
      />
      <div className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
          <div>
            <Breadcrumbs items={[{ label: "About Us" }]} />
            <Badge variant="emerald" className="mb-4">
              Trusted Veterinary Care in Hyderabad
            </Badge>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-5xl">
              Compassionate, Science-Led Veterinary Medicine—24 Hours a Day
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Dr. Venky&apos;s Animal Hospital was founded with a clear mission:
              to give pets in Sun City, Bandlaguda Jagir, Hydershakote,
              Gandipet, and greater Hyderabad immediate access to hospital-grade
              emergency care, specialist surgery, and accurate diagnostics
              without delays.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Clock,
                title: "Open 24/7/365",
                desc: "Day or night, weekends or holidays—our emergency triage desk is always open.",
              },
              {
                icon: Award,
                title: "MVSc Surgical Leadership",
                desc: "Led by Dr. Venkatesh, MVSc in Veterinary Surgery & Radiology.",
              },
              {
                icon: ShieldCheck,
                title: "All-Under-One-Roof",
                desc: "Digital X-Ray, Ultrasound, blood lab, surgery, ICU wards & vaccination.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <Icon className="h-6 w-6 text-[#0077C8] mb-3" />
                  <h2 className="text-lg font-bold text-slate-900">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">{card.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Our Hospital &amp; Registered Details
            </h2>
            <p className="text-sm text-slate-600 flex items-start gap-2">
              <MapPin className="h-4 w-4 text-[#169A00] shrink-0 mt-1" />
              <span>
                <strong>Operational Hospital:</strong>{" "}
                {business.operational_address}
              </span>
            </p>
            <p className="text-sm text-slate-600">
              <strong>Registered Office:</strong> {business.registered_address}
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/doctors"
                className="rounded-xl bg-[#0077C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#005A99]"
              >
                Meet Our Veterinary Team ({doctors.length})
              </Link>
              <a
                href={`tel:${business.phone_href}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                <PhoneCall className="h-4 w-4" />
                Call {business.phone_display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
