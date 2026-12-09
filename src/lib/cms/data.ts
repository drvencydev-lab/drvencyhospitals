import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_BRAND_THEME,
  DEFAULT_BUSINESS_INFO,
  DEFAULT_DOCTORS,
  DEFAULT_FAQS,
  DEFAULT_FOOTER_QUICK_NAV,
  DEFAULT_FOOTER_SERVICES_NAV,
  DEFAULT_GOOGLE_REVIEWS,
  DEFAULT_HEADER_NAV,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
} from "./defaults";
import {
  BlogPostItem,
  BrandTheme,
  BusinessInfo,
  DoctorProfile,
  FaqItem,
  GoogleReviewsMeta,
  NavItem,
  ServiceItem,
  SiteConfigBundle,
  TestimonialItem,
} from "./types";

export async function getSiteConfig(): Promise<SiteConfigBundle> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return {
        business: DEFAULT_BUSINESS_INFO,
        theme: DEFAULT_BRAND_THEME,
        reviews: DEFAULT_GOOGLE_REVIEWS,
        headerNav: DEFAULT_HEADER_NAV,
        footerServicesNav: DEFAULT_FOOTER_SERVICES_NAV,
        footerQuickNav: DEFAULT_FOOTER_QUICK_NAV,
      };
    }

    const [{ data: settingsRows }, { data: navRows }] = await Promise.all([
      supabase.from("site_settings").select("key, value"),
      supabase
        .from("navigation_items")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),
    ]);

    const settingsMap = new Map<string, unknown>(
      (settingsRows ?? []).map((r) => [r.key, r.value])
    );

    const business =
      (settingsMap.get("business_info") as BusinessInfo | undefined) ??
      DEFAULT_BUSINESS_INFO;
    const theme =
      (settingsMap.get("brand_theme") as BrandTheme | undefined) ??
      DEFAULT_BRAND_THEME;
    const reviews =
      (settingsMap.get("google_reviews") as GoogleReviewsMeta | undefined) ??
      DEFAULT_GOOGLE_REVIEWS;

    const navList = (navRows ?? []) as NavItem[];
    const headerNav = navList.filter((n) => n.location === "header");
    const footerServicesNav = navList.filter(
      (n) => n.location === "footer_services"
    );
    const footerQuickNav = navList.filter(
      (n) => n.location === "footer_quick_links"
    );

    return {
      business,
      theme,
      reviews,
      headerNav: headerNav.length > 0 ? headerNav : DEFAULT_HEADER_NAV,
      footerServicesNav:
        footerServicesNav.length > 0
          ? footerServicesNav
          : DEFAULT_FOOTER_SERVICES_NAV,
      footerQuickNav:
        footerQuickNav.length > 0 ? footerQuickNav : DEFAULT_FOOTER_QUICK_NAV,
    };
  } catch {
    return {
      business: DEFAULT_BUSINESS_INFO,
      theme: DEFAULT_BRAND_THEME,
      reviews: DEFAULT_GOOGLE_REVIEWS,
      headerNav: DEFAULT_HEADER_NAV,
      footerServicesNav: DEFAULT_FOOTER_SERVICES_NAV,
      footerQuickNav: DEFAULT_FOOTER_QUICK_NAV,
    };
  }
}

export async function getDoctors(): Promise<DoctorProfile[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_DOCTORS;
    const { data } = await supabase
      .from("doctors")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    return data && data.length > 0
      ? (data as DoctorProfile[])
      : DEFAULT_DOCTORS;
  } catch {
    return DEFAULT_DOCTORS;
  }
}

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_SERVICES;
    const { data } = await supabase
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    return data && data.length > 0
      ? (data as ServiceItem[])
      : DEFAULT_SERVICES;
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItem | undefined> {
  const services = await getServices();
  return (
    services.find((s) => s.slug === slug) ??
    DEFAULT_SERVICES.find((s) => s.slug === slug)
  );
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_TESTIMONIALS;
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_approved", true)
      .order("display_order", { ascending: true });
    return data && data.length > 0
      ? (data as TestimonialItem[])
      : DEFAULT_TESTIMONIALS;
  } catch {
    return DEFAULT_TESTIMONIALS;
  }
}

export async function getFaqs(category?: string): Promise<FaqItem[]> {
  try {
    const supabase = await createServerSupabaseClient();
    let list = DEFAULT_FAQS;
    if (supabase) {
      const { data } = await supabase
        .from("faqs")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true });
      if (data && data.length > 0) {
        list = data as FaqItem[];
      }
    }
    return category ? list.filter((f) => f.category === category) : list;
  } catch {
    return category
      ? DEFAULT_FAQS.filter((f) => f.category === category)
      : DEFAULT_FAQS;
  }
}

export async function getBlogPosts(): Promise<BlogPostItem[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_BLOG_POSTS;
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    if (!data || data.length === 0) return DEFAULT_BLOG_POSTS;
    return data.map((row) => ({
      ...row,
      author_name: row.author_name ?? "Dr. Venkatesh (Dr. Venky)",
      author_credentials:
        row.author_credentials ?? "BVSc & AH, MVSc (Surgery & Radiology)",
      reviewer_name: row.reviewer_name ?? "Dr. Venkatesh (Dr. Venky)",
      reviewer_credentials:
        row.reviewer_credentials ?? "MVSc (Surgery & Radiology)",
    })) as BlogPostItem[];
  } catch {
    return DEFAULT_BLOG_POSTS;
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostItem | undefined> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug);
}
