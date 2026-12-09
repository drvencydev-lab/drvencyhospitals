import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getSiteConfig } from "@/lib/cms/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Dr. Venky's Animal Hospital, Hyderabad—how we protect pet parent accounts, veterinary medical records, and diagnostic data.",
  alternates: { canonical: "https://drvenkysanimalhospital.com/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const { business } = await getSiteConfig();

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1 className="text-3xl font-extrabold text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500">
          Effective Date: December 2026 · {business.legal_name}
        </p>
        <div className="space-y-4 text-sm leading-relaxed text-slate-700">
          <p>
            Dr. Venky&apos;s Animal Hospital (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
            &ldquo;us&rdquo;) respects the privacy of pet parents and visitors.
            This policy explains how we collect, store, and protect personal and
            veterinary medical information when you use our website,
            Progressive Web App, appointment system, and Pet Parent Portal.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-2">
            1. Information We Collect
          </h2>
          <p>
            We collect contact details (name, phone number, email, address), pet
            profiles (name, species, breed, age, gender, microchip number), and
            clinical records (appointment history, prescriptions, X-rays,
            ultrasound reports, blood test results, and vaccination dates).
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-2">
            2. Security &amp; Access Control
          </h2>
          <p>
            All medical records, diagnostic uploads, and invoices are protected
            with encrypted HTTPS transport, Supabase Row-Level Security (RLS),
            and strict role-based access control so only authorised pet parents
            and treating hospital staff can view sensitive records.
          </p>
          <h2 className="text-lg font-bold text-slate-900 pt-2">
            3. Contact for Privacy Requests
          </h2>
          <p>
            For data access, correction, or deletion requests, email{" "}
            <a
              href={`mailto:${business.email}`}
              className="text-[#0077C8] underline"
            >
              {business.email}
            </a>{" "}
            or call {business.phone_display}. Registered office:{" "}
            {business.registered_address}.
          </p>
        </div>
      </div>
    </div>
  );
}
