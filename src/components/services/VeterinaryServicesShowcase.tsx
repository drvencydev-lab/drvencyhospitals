"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Bone,
  Calendar,
  CheckCircle2,
  Droplets,
  FlaskConical,
  HeartPulse,
  Microscope,
  PhoneCall,
  ScanLine,
  Scissors,
  Search,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  X,
} from "lucide-react";
import { ServiceItem } from "@/lib/cms/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

const ICON_MAP: Record<string, typeof Stethoscope> = {
  Siren,
  Scissors,
  Bone,
  HeartPulse,
  Syringe,
  Sparkles,
  Smile,
  Microscope,
  Droplets,
  ScanLine,
  Activity,
  FlaskConical,
  BedDouble,
  Stethoscope,
};

const CATEGORY_TABS = [
  { id: "all", label: "All Departments" },
  { id: "emergency", label: "24/7 Emergency" },
  { id: "surgery", label: "Surgery & OT" },
  { id: "diagnostics", label: "Diagnostics & Lab" },
  { id: "wellness", label: "Vaccination & Dental" },
  { id: "inpatient", label: "ICU & Wards" },
  { id: "grooming", label: "Grooming" },
] as const;

export function VeterinaryServicesShowcase({
  services,
  phoneDisplay,
  phoneHref,
  enableSearch = false,
  maxItems,
}: {
  services: ServiceItem[];
  phoneDisplay: string;
  phoneHref: string;
  enableSearch?: boolean;
  maxItems?: number;
}) {
  const [activeCat, setActiveCat] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = services.filter((srv) => {
      const catMatch = activeCat === "all" || srv.category === activeCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        srv.title.toLowerCase().includes(q) ||
        srv.short_description.toLowerCase().includes(q) ||
        srv.key_procedures.some((p) => p.toLowerCase().includes(q))
      );
    });
    return maxItems && activeCat === "all" && !q ? list.slice(0, maxItems) : list;
  }, [services, activeCat, query, maxItems]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: services.length };
    for (const s of services) {
      map[s.category] = (map[s.category] ?? 0) + 1;
    }
    return map;
  }, [services]);

  return (
    <div className="space-y-7">
      {/* Controls Bar: Category Filter Pills + Optional Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter veterinary services by department"
          className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
        >
          {CATEGORY_TABS.map((tab) => {
            const count = counts[tab.id] ?? 0;
            if (tab.id !== "all" && count === 0) return null;
            const isSelected = activeCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCat(tab.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                  isSelected
                    ? tab.id === "emergency"
                      ? "border-[#F97316] bg-[#F97316] text-white shadow-sm"
                      : "border-[#0077C8] bg-[#0077C8] text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {enableSearch && (
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search X-ray, vaccine..."
              aria-label="Search veterinary services"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0077C8] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Services Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-4">
          <p className="text-sm font-semibold text-slate-700">
            No matching services found for &ldquo;{query}&rdquo;.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCat("all");
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Reset filters
            </button>
            <a
              href={`tel:${phoneHref}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2 text-xs font-bold text-white hover:bg-[#C2410C]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Ask 24/7 Triage: {phoneDisplay}
            </a>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {filtered.map((srv) => {
            const Icon = ICON_MAP[srv.icon_name] ?? Stethoscope;
            const isEmergency = srv.category === "emergency";
            const isDiag = srv.category === "diagnostics";
            const isGrooming = srv.category === "grooming";
            const isInpatient = srv.category === "inpatient";

            const iconTheme = isEmergency
              ? "bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white shadow-md shadow-orange-500/20"
              : isDiag
              ? "bg-gradient-to-br from-[#0077C8] to-[#0284C7] text-white shadow-md shadow-blue-500/20"
              : isGrooming || isInpatient
              ? "bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/20"
              : "bg-gradient-to-br from-[#169A00] to-[#059669] text-white shadow-md shadow-emerald-500/20";

            const topBarTheme = isEmergency
              ? "bg-gradient-to-r from-[#F97316] to-[#FB923C]"
              : isDiag
              ? "bg-gradient-to-r from-[#0077C8] to-[#38BDF8]"
              : "bg-gradient-to-r from-[#169A00] to-[#34D399]";

            return (
              <div
                key={srv.id}
                className={cn(
                  "group relative h-full flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg",
                  isEmergency
                    ? "border-orange-200 hover:border-[#F97316]/70"
                    : "border-slate-200/90 hover:border-[#0077C8]/50"
                )}
              >
                <div className={cn("h-1.5 w-full", topBarTheme)} />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Card Header: Gradient Icon Medallion + Category Badge */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105",
                          iconTheme
                        )}
                      >
                        <Icon className="h-6 w-6" strokeWidth={2.2} />
                      </div>
                      <Badge
                        variant={
                          isEmergency ? "orange" : isDiag ? "blue" : "emerald"
                        }
                      >
                        {isEmergency && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                        )}
                        {srv.category.toUpperCase()}
                      </Badge>
                    </div>

                    {/* Title & Description */}
                    <Link href={`/${srv.slug}`} className="block">
                      <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#0077C8] transition-colors">
                        {srv.title}
                      </h3>
                    </Link>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {srv.short_description}
                    </p>

                    {/* Key Procedures Preview */}
                    {srv.key_procedures.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
                        {srv.key_procedures.slice(0, 2).map((proc) => (
                          <li
                            key={proc}
                            className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                          >
                            <CheckCircle2
                              className={cn(
                                "h-4 w-4 shrink-0 mt-0.5",
                                isEmergency
                                  ? "text-[#F97316]"
                                  : isDiag
                                  ? "text-[#0077C8]"
                                  : "text-[#169A00]"
                              )}
                            />
                            <span>{proc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Action Footer */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      href={`/${srv.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077C8] hover:text-[#005A99] transition-colors"
                    >
                      <span>Explore Department</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    {isEmergency ? (
                      <a
                        href={`tel:${phoneHref}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#C2410C] transition-colors shrink-0"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        Call 24/7
                      </a>
                    ) : (
                      <Link
                        href={`/book-appointment?service=${srv.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-[#169A00] hover:text-white transition-colors shrink-0"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        Book
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Triage Helper Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs sm:text-sm text-slate-600">
          <strong className="text-slate-900">Not sure which service to pick?</strong>{" "}
          Our Sun City veterinary triage desk can guide you 24/7.
        </p>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={`tel:${phoneHref}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#C2410C]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            Call {phoneDisplay}
          </a>
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Book General Consult
          </Link>
        </div>
      </div>
    </div>
  );
}
