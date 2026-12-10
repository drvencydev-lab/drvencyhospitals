import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, getServices, getSiteConfig } from "@/lib/cms/data";

export async function generateServiceMetadata(slug: string): Promise<Metadata> {
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  const rawTitle = service.seo_title || service.title;
  const cleanTitle = rawTitle.replace(/\s*\|\s*Dr\. Venky's Animal Hospital$/i, "");
  return {
    title: cleanTitle,
    description: service.seo_description || service.short_description,
    alternates: {
      canonical: `https://drvenkysanimalhospital.com/${service.slug}`,
    },
    openGraph: {
      title: service.seo_title || service.title,
      description: service.seo_description || service.short_description,
      url: `https://drvenkysanimalhospital.com/${service.slug}`,
    },
  };
}

export async function loadServicePageData(slug: string) {
  const [siteConfig, services, service] = await Promise.all([
    getSiteConfig(),
    getServices(),
    getServiceBySlug(slug),
  ]);
  if (!service) notFound();
  const relatedServices = services
    .filter((s) => s.slug !== slug)
    .slice(0, 4);

  return {
    business: siteConfig.business,
    service,
    relatedServices,
  };
}
