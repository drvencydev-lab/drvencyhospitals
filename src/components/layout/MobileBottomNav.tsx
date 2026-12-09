"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  FileText,
  Home,
  PawPrint,
  PhoneCall,
  UserCircle,
} from "lucide-react";
import { BusinessInfo } from "@/lib/cms/types";
import { cn } from "@/lib/cn";

const MOBILE_TABS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Appointments", href: "/book-appointment", icon: Calendar },
  { label: "My Pets", href: "/portal", icon: PawPrint },
  { label: "Records", href: "/portal?tab=records", icon: FileText },
  { label: "Profile", href: "/login", icon: UserCircle },
];

export function MobileBottomNav({ business }: { business: BusinessInfo }) {
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      {/* Persistent Mobile Emergency Call CTA */}
      <a
        href={`tel:${business.phone_href}`}
        className="fixed bottom-[4.35rem] left-3 right-3 z-40 flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white shadow-lg ring-2 ring-white/90 active:scale-[0.99]"
      >
        <PhoneCall className="h-4 w-4 animate-pulse" />
        <span>24/7 Emergency Vet Call: {business.phone_display}</span>
      </a>

      {/* Native-Style 5-Tab Bottom Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom,0px)]"
      >
        <div className="grid grid-cols-5">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active =
              tab.href === "/"
                ? pathname === "/"
                : pathname.startsWith(tab.href.split("?")[0]);
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={cn(
                  "flex flex-col items-center justify-center py-2 text-[11px] font-medium transition-colors",
                  active ? "text-[#0077C8] font-semibold" : "text-slate-500"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 mb-0.5",
                    active ? "text-[#0077C8]" : "text-slate-500"
                  )}
                />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
