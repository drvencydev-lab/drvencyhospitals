"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  Menu,
  PhoneCall,
  ShieldCheck,
  UserCircle,
  X,
} from "lucide-react";
import { BrandTheme, BusinessInfo, NavItem } from "@/lib/cms/types";
import { cn } from "@/lib/cn";

export function SiteHeader({
  business,
  theme,
  navItems,
}: {
  business: BusinessInfo;
  theme: BrandTheme;
  navItems: NavItem[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top 24/7 Clinical Trust Bar */}
      <div className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#169A00] animate-pulse" />
            <span className="font-medium">
              {business.operating_hours} · Sun City, Bandlaguda Jagir, Hyderabad
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${business.phone_href}`}
              className="inline-flex items-center gap-1.5 font-semibold text-orange-300 hover:text-orange-200"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              24/7 Emergency: {business.phone_display}
            </a>
            <Link
              href="/portal"
              className="inline-flex items-center gap-1 text-slate-200 hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#169A00]" />
              Pet Parent Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label={business.name}
        >
          <img
            src={theme.logo_url || "/images/brand/logo-full.jpg"}
            alt="Dr. Venky's Animal Hospital"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#EFF6FF] text-[#0077C8] font-semibold"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href={`tel:${business.phone_href}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#C2410C] transition-colors"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Emergency</span>
          </a>
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#169A00] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#117A00] transition-colors"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Appointment</span>
          </Link>
          <Link
            href="/portal"
            aria-label="Pet Parent & Staff Portal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <UserCircle className="h-5 w-5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-3.5 py-2.5 text-sm font-medium",
                  pathname === item.href
                    ? "bg-[#EFF6FF] text-[#0077C8] font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
              <Link
                href="/portal"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-800"
              >
                <UserCircle className="h-4 w-4" />
                Portal
              </Link>
              <Link
                href="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#169A00] py-2.5 text-sm font-semibold text-white"
              >
                <Calendar className="h-4 w-4" />
                Book Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
