"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Bone,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Droplets,
  FlaskConical,
  HeartPulse,
  Microscope,
  ScanLine,
  Scissors,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { ServiceItem } from "@/lib/cms/types";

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

export function HeroServicesCarousel({
  services,
}: {
  services: ServiceItem[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const items = services.slice(0, 6);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, items.length]);

  if (items.length === 0) return null;

  const active = items[index] ?? items[0];
  const Icon = ICON_MAP[active.icon_name] ?? Stethoscope;
  const isEmergency = active.category === "emergency";
  const isDiag = active.category === "diagnostics";

  const gradientClass = isEmergency
    ? "from-[#F97316] via-[#EA580C] to-[#C2410C]"
    : isDiag
    ? "from-[#0077C8] via-[#0284C7] to-[#0369A1]"
    : "from-[#169A00] via-[#15803D] to-[#047857]";

  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-slate-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Photo + Gradient Overlay */}
      <div className="relative min-h-[250px] sm:min-h-[270px] flex flex-col justify-between p-5">
        <img
          src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80"
          alt="Veterinary care at Dr. Venky's Animal Hospital"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-slate-950/95" />

        {/* Top Row: Slide Pill + Arrows */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${gradientClass} px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm`}
          >
            {active.category} Department · {index + 1}/{items.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous service"
              onClick={() =>
                setIndex((prev) => (prev - 1 + items.length) % items.length)
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next service"
              onClick={() => setIndex((prev) => (prev + 1) % items.length)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Center: Active Service Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-4 flex items-start gap-4"
          >
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradientClass} text-white shadow-lg ring-2 ring-white/20`}
            >
              <Icon className="h-7 w-7" strokeWidth={2.2} />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                {active.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                {active.short_description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Row: Actions + Dots */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Link
              href={`/${active.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 transition-colors"
            >
              Explore
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/book-appointment?service=${active.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#169A00] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#117A00] transition-colors"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book
            </Link>
          </div>

          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.title}`}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === index ? "w-5 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
