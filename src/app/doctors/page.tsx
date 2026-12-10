import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Clock,
  PhoneCall,
  Stethoscope,
} from "lucide-react";
import { getDoctors, getSiteConfig } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildDoctorPersonSchema,
} from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Our Veterinary Doctors | Dr. Venkatesh (MVSc Surgery & Radiology)",
  description:
    "Meet the verified veterinary doctors at Dr. Venky's Animal Hospital in Sun City, Hyderabad, led by Dr. Venkatesh, MVSc (Veterinary Surgery & Radiology).",
  alternates: { canonical: "https://drvenkysanimalhospital.com/doctors" },
};

export default async function DoctorsPage() {
  const [{ business }, doctors] = await Promise.all([
    getSiteConfig(),
    getDoctors(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Veterinary Team", path: "/doctors" },
        ])}
      />
      {doctors.map((doc) => (
        <JsonLd key={doc.id} data={buildDoctorPersonSchema(doc, business)} />
      ))}

      <div className="bg-gradient-to-b from-slate-50 to-white paw-pattern-bg pt-12 pb-32 sm:pt-16 md:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Our Veterinary Team" }]} />
          <div className="max-w-3xl space-y-4 mb-12">
            <Badge variant="blue">Verified Veterinary Professionals</Badge>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-5xl">
              Our Veterinary Doctors &amp; Surgical Team
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Every consultation, diagnostic scan, and surgical procedure at Dr.
              Venky&apos;s Animal Hospital is overseen by qualified veterinary
              physicians and specialists.
            </p>
          </div>

          <div className="space-y-8">
            {doctors.map((doc) => (
              <article
                key={doc.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="grid gap-8 md:grid-cols-12 items-center">
                  <div className="md:col-span-4">
                    <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[4/4.3]">
                      <Image
                        src={doc.photo_url}
                        alt={`${doc.name} - ${doc.qualifications}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">{doc.qualifications}</Badge>
                      {doc.is_available_emergency && (
                        <Badge variant="orange">24/7 Emergency On-Call</Badge>
                      )}
                      <Badge variant="emerald">
                        <Clock className="h-3 w-3" />
                        Same-Day Consults
                      </Badge>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                      {doc.name}
                    </h2>
                    <p className="text-sm font-semibold text-[#169A00] flex items-center gap-2">
                      <Stethoscope className="h-4 w-4" />
                      {doc.title} · {doc.experience_years}+ Years Experience
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {doc.bio}
                    </p>
                    <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700 flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#169A00] shrink-0 mt-0.5" />
                      <span>
                        <strong>Specialisations:</strong> {doc.specialization}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href={`/book-appointment?doctor=${doc.id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#169A00] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#117A00]"
                      >
                        <Calendar className="h-4 w-4" />
                        Book Appointment
                      </Link>
                      <a
                        href={`tel:${business.phone_href}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        <PhoneCall className="h-4 w-4 text-[#F97316]" />
                        Emergency Desk: {business.phone_display}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
