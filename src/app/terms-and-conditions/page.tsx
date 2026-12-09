import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getSiteConfig } from "@/lib/cms/data";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions for veterinary services, online appointments, and portal usage at Dr. Venky's Animal Hospital, Hyderabad.",
  alternates: {
    canonical: "https://drvenkysanimalhospital.com/terms-and-conditions",
  },
};

export default async function TermsAndConditionsPage() {
  const { business } = await getSiteConfig();

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
        <h1 className="text-3xl font-extrabold text-slate-900">
          Terms and Conditions
        </h1>
        <p className="text-sm text-slate-500">
          Legal Entity: {business.legal_name} · {business.registered_address}
        </p>
        <div className="space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            By accessing {business.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
            &ldquo;our&rdquo;) website, booking appointments, or using the Pet
            Parent Portal, you agree to the following terms:
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-2">
            1. Medical Disclaimer &amp; Emergencies
          </h2>
          <p>
            Content on this website is for educational purposes and does not
            constitute a veterinary diagnosis. For life-threatening pet
            emergencies, do not rely on online forms—call{" "}
            <strong>{business.phone_display}</strong> immediately or bring your
            pet directly to our 24/7 Sun City hospital.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-2">
            2. Appointments, Rescheduling &amp; Cancellations
          </h2>
          <p>
            Online appointment requests are subject to clinical triage priority.
            Emergency trauma cases receive immediate priority. You may
            reschedule or cancel appointments via your Pet Parent Portal or by
            calling our reception desk.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-2">
            3. Intellectual Property &amp; Jurisdiction
          </h2>
          <p>
            All original content and the official Dr. Venky&apos;s Animal
            Hospital brand assets remain our property. Any dispute arising out
            of use of our website or clinical services is subject to the
            jurisdiction of courts in Hyderabad, Telangana, India.
          </p>
        </div>
      </div>
    </div>
  );
}
