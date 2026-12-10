import Link from "next/link";
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  PhoneCall,
  Youtube,
} from "lucide-react";
import { BrandTheme, BusinessInfo, NavItem } from "@/lib/cms/types";

export function SiteFooter({
  business,
  theme,
  servicesNav,
  quickNav,
}: {
  business: BusinessInfo;
  theme: BrandTheme;
  servicesNav: NavItem[];
  quickNav: NavItem[];
}) {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-36 sm:px-6 md:pb-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & NAP */}
          <div className="space-y-4">
            <div className="inline-block rounded-2xl bg-white p-3">
              <img
                src={theme.logo_url || "/images/brand/logo-full.jpg"}
                alt="Dr. Venky's Animal Hospital"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {business.tagline}. Trusted 24/7 emergency care, veterinary
              surgery, orthopaedics, digital radiography, and diagnostics.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={business.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-300 hover:bg-[#0077C8] hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={business.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-300 hover:bg-red-600 hover:text-white transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Veterinary Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Clinical Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesNav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Hospital &amp; Portal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickNav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Staff &amp; Doctor Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location (NAP) */}
          <div className="space-y-3.5 text-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              24/7 Hospital Location
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#169A00] mt-1" />
              <p className="text-slate-400 leading-relaxed">
                {business.operational_address}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <PhoneCall className="h-4 w-4 shrink-0 text-[#F97316]" />
              <a
                href={`tel:${business.phone_href}`}
                className="font-mono font-semibold text-white hover:text-orange-300"
              >
                {business.phone_display}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#0077C8]" />
              <a
                href={`mailto:${business.email}`}
                className="text-slate-400 hover:text-white"
              >
                {business.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#169A00]" />
              <span className="text-emerald-400 font-medium">
                {business.operating_hours}
              </span>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer & Copyright */}
        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.legal_name}. All rights
            reserved. Educational articles do not replace an in-person
            veterinary examination.
          </p>
          <p>
            Serving Sun City, Hydershakote, Bandlaguda Jagir, Gandipet &amp;
            Hyderabad.
          </p>
        </div>
      </div>
    </footer>
  );
}
