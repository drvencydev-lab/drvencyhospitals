import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { getSiteConfig } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Contact Us | 24/7 Vet Hospital Sun City, Bandlaguda, Hyderabad",
  description:
    "Contact Dr. Venky's Animal Hospital in Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad. Open 24 hours. Call 078988 87888 for emergencies or directions.",
  alternates: { canonical: "https://drvenkysanimalhospital.com/contact-us" },
};

export default async function ContactUsPage() {
  const { business } = await getSiteConfig();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact-us" },
        ])}
      />
      <div className="bg-gradient-to-b from-slate-50 to-white pt-12 pb-32 sm:pt-16 md:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <Badge variant="orange" className="mb-4">
            Open 24 Hours · 7 Days a Week
          </Badge>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-5xl">
            Contact Dr. Venky&apos;s Animal Hospital
          </h1>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Hospital Contact &amp; Directions
                </h2>
                <div className="space-y-3 text-sm text-slate-600">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#169A00] mt-1" />
                    <span>{business.operational_address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <PhoneCall className="h-4 w-4 shrink-0 text-[#F97316]" />
                    <a
                      href={`tel:${business.phone_href}`}
                      className="font-mono font-bold text-slate-900"
                    >
                      {business.phone_display}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#0077C8]" />
                    <a href={`mailto:${business.email}`}>{business.email}</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#169A00]" />
                    <span className="font-semibold text-[#117A00]">
                      {business.operating_hours}
                    </span>
                  </p>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={business.map_directions_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0077C8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#005A99]"
                  >
                    <MapPin className="h-4 w-4" />
                    Google Maps
                  </a>
                  <a
                    href={`https://wa.me/${business.phone_href.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#169A00] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#117A00]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Desk
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 h-[280px]">
                <iframe
                  title="Dr. Venky's Animal Hospital Map"
                  src={business.map_embed_url}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-1">
                  Send Us a Message
                </h2>
                <p className="text-sm text-slate-500 mb-6">
                  For emergencies, please call{" "}
                  <strong className="text-[#F97316]">
                    {business.phone_display}
                  </strong>{" "}
                  directly instead of submitting a form.
                </p>
                <ContactEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
