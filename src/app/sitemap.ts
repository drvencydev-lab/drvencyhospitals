import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/cms/data";

const BASE_URL = "https://drvenkysanimalhospital.com";

const STATIC_ROUTES = [
  "/",
  "/about-us",
  "/doctors",
  "/services",
  "/emergency-veterinary-care",
  "/veterinary-surgery",
  "/orthopaedic-surgery",
  "/soft-tissue-surgery",
  "/vaccination",
  "/pet-grooming",
  "/dental-care",
  "/diagnostic-services",
  "/blood-tests",
  "/digital-x-ray",
  "/ultrasound-scanning",
  "/laboratory-services",
  "/inpatient-hospitalisation",
  "/blog",
  "/faqs",
  "/contact-us",
  "/book-appointment",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "/" || route === "/blog" ? "daily" : "weekly",
    priority: route === "/" ? 1.0 : route.includes("emergency") ? 0.95 : 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.published_at),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...blogEntries];
}
