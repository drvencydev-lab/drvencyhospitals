import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getSiteConfig } from "@/lib/cms/data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { WhatsAppChatWidget } from "@/components/layout/WhatsAppChatWidget";
import { PwaSupport } from "@/components/pwa/PwaSupport";
import { ApplePageTransition } from "@/components/ui/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildVeterinaryCareSchema,
  buildWebSiteSchema,
} from "@/lib/seo/schema";

export const viewport: Viewport = {
  themeColor: "#169a00",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://drvenkysanimalhospital.com"),
  title: {
    default:
      "Dr. Venky's Animal Hospital | 24/7 Veterinary Hospital in Hyderabad",
    template: "%s | Dr. Venky's Animal Hospital",
  },
  description:
    "24-hour veterinary hospital in Sun City, Hydershakote & Bandlaguda Jagir, Hyderabad. Emergency vet care, orthopaedic & soft tissue surgery, digital X-ray, ultrasound, blood tests & vaccination.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/images/brand/favicon-emblem.png",
    shortcut: "/images/brand/favicon-emblem.png",
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://drvenkysanimalhospital.com",
    siteName: "Dr. Venky's Animal Hospital",
    images: [{ url: "/images/brand/logo-full.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Venky's Animal Hospital | 24/7 Vet Care in Hyderabad",
    description:
      "24/7 Emergency Veterinary Care, Surgery, Digital X-Ray, Ultrasound & Diagnostics in Sun City, Hyderabad.",
    images: ["/images/brand/logo-full.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { business, theme, reviews, headerNav, footerServicesNav, footerQuickNav } =
    await getSiteConfig();

  const themeVars = {
    "--brand-emerald": theme.primary_emerald || "#169A00",
    "--brand-blue": theme.primary_blue || "#0077C8",
    "--brand-orange": theme.accent_orange || "#F97316",
  } as React.CSSProperties;

  return (
    <html lang="en" style={themeVars}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <JsonLd data={buildVeterinaryCareSchema(business, reviews)} />
        <JsonLd data={buildWebSiteSchema(business)} />
        <SiteHeader
          business={business}
          theme={theme}
          navItems={headerNav}
        />
        <main className="flex-1 pb-safe">
          <ApplePageTransition>{children}</ApplePageTransition>
        </main>
        <SiteFooter
          business={business}
          theme={theme}
          servicesNav={footerServicesNav}
          quickNav={footerQuickNav}
        />
        <WhatsAppChatWidget
          phoneHref={business.phone_href}
          phoneDisplay={business.phone_display}
          hospitalName={business.name}
        />
        <MobileBottomNav business={business} />
        <PwaSupport />
      </body>
    </html>
  );
}
