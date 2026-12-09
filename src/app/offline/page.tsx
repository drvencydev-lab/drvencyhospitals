import Link from "next/link";
import { PhoneCall, WifiOff } from "lucide-react";
import { DEFAULT_BUSINESS_INFO } from "@/lib/cms/defaults";

export default function OfflinePage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#F97316]">
        <WifiOff className="h-8 w-8" />
      </div>
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        You are currently offline
      </h1>
      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
        If your pet has an urgent or life-threatening emergency, you can still
        call our 24/7 Sun City hospital desk directly without internet access.
      </p>
      <a
        href={`tel:${DEFAULT_BUSINESS_INFO.phone_href}`}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-base font-bold text-white shadow-md"
      >
        <PhoneCall className="h-5 w-5" />
        Call 24/7 Emergency: {DEFAULT_BUSINESS_INFO.phone_display}
      </a>
      <p className="mt-6 text-xs text-slate-500">
        {DEFAULT_BUSINESS_INFO.operational_address}
      </p>
      <Link
        href="/"
        className="mt-6 text-sm font-semibold text-[#0077C8] hover:underline"
      >
        Try reconnecting to Home
      </Link>
    </div>
  );
}
