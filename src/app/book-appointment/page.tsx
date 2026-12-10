import type { Metadata } from "next";
import { getDoctors, getServices, getSiteConfig } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { AppointmentBookingForm } from "@/components/forms/AppointmentBookingForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Book a Veterinary Appointment | Dr. Venky's Animal Hospital Hyderabad",
  description:
    "Schedule an online veterinary consultation, vaccination, surgery evaluation, or diagnostic scan at Dr. Venky's Animal Hospital in Sun City, Hyderabad.",
  alternates: {
    canonical: "https://drvenkysanimalhospital.com/book-appointment",
  },
};

export default async function BookAppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; doctor?: string }>;
}) {
  const sp = await searchParams;
  const [{ business }, doctors, services] = await Promise.all([
    getSiteConfig(),
    getDoctors(),
    getServices(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book Appointment", path: "/book-appointment" },
        ])}
      />
      <div className="bg-gradient-to-b from-slate-50 to-white pt-12 pb-32 sm:pt-16 md:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Book Appointment" }]} />
          <Badge variant="emerald" className="mb-3">
            Online Veterinary Scheduling
          </Badge>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-2">
            Book an Appointment
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mb-6">
            Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad · Instant
            confirmation &amp; WhatsApp/Email alerts.
          </p>

          <ol className="mb-8 grid grid-cols-3 gap-2 sm:gap-4 text-xs sm:text-sm">
            <li className="rounded-xl border border-[#0077C8]/25 bg-white px-3 py-2.5">
              <span className="font-bold text-[#0077C8]">1. Pet Parent Details</span>
              <p className="mt-0.5 text-[11px] text-slate-500 hidden sm:block">
                Name, phone &amp; contact email
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-white px-3 py-2.5">
              <span className="font-bold text-slate-800">2. Pet Information</span>
              <p className="mt-0.5 text-[11px] text-slate-500 hidden sm:block">
                Species, breed &amp; urgency
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-white px-3 py-2.5">
              <span className="font-bold text-slate-800">3. Doctor, Slot &amp; History</span>
              <p className="mt-0.5 text-[11px] text-slate-500 hidden sm:block">
                Vet, time slot &amp; prior reports
              </p>
            </li>
          </ol>

          <AppointmentBookingForm
            doctors={doctors}
            services={services}
            phoneDisplay={business.phone_display}
            phoneHref={business.phone_href}
            initialService={sp.service}
            initialDoctor={sp.doctor}
          />
        </div>
      </div>
    </>
  );
}
