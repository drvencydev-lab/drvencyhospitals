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
      <div className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Book Appointment" }]} />
          <Badge variant="emerald" className="mb-3">
            Online Veterinary Scheduling
          </Badge>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-2">
            Book an Appointment
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mb-8">
            Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad · Instant
            confirmation &amp; WhatsApp/Email alerts.
          </p>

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
