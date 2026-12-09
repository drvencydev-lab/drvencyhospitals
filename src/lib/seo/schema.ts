import {
  BlogPostItem,
  BusinessInfo,
  DoctorProfile,
  FaqItem,
  GoogleReviewsMeta,
  ServiceItem,
} from "@/lib/cms/types";

const BASE_URL = "https://drvenkysanimalhospital.com";

export function buildVeterinaryCareSchema(
  business: BusinessInfo,
  reviews: GoogleReviewsMeta
) {
  return {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    "@id": `${BASE_URL}/#organization`,
    name: business.name,
    legalName: business.legal_name,
    url: BASE_URL,
    logo: `${BASE_URL}/images/brand/logo-full.jpg`,
    image: `${BASE_URL}/images/brand/logo-full.jpg`,
    telephone: business.phone_href,
    email: business.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Above Dwaraka Honda Showroom, Sun City, Hydershakote, Bandlaguda Jagir",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500091",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.3632828,
      longitude: 78.3943725,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [business.instagram_url, business.youtube_url].filter(Boolean),
    aggregateRating:
      reviews.total_reviews > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: reviews.rating,
            reviewCount: reviews.total_reviews,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
  };
}

export function buildWebSiteSchema(business: BusinessInfo) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: business.name,
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${BASE_URL}/services?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

export function buildServiceSchema(
  service: ServiceItem,
  business: BusinessInfo
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.short_description,
    serviceType: service.title,
    url: `${BASE_URL}/${service.slug}`,
    provider: {
      "@type": "VeterinaryCare",
      name: business.name,
      telephone: business.phone_href,
      url: BASE_URL,
    },
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
  };
}

export function buildDoctorPersonSchema(
  doctor: DoctorProfile,
  business: BusinessInfo
) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: doctor.name,
    jobTitle: doctor.title,
    description: doctor.bio,
    image: `${BASE_URL}${doctor.photo_url}`,
    knowsAbout: doctor.specialization,
    hasCredential: doctor.qualifications,
    worksFor: {
      "@type": "VeterinaryCare",
      name: business.name,
      url: BASE_URL,
    },
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[]
) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function buildArticleSchema(
  post: BlogPostItem,
  business: BusinessInfo
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    url: `${BASE_URL}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: post.author_name,
      jobTitle: post.author_credentials,
    },
    reviewedBy: {
      "@type": "Person",
      name: post.reviewer_name,
      jobTitle: post.reviewer_credentials,
    },
    publisher: {
      "@type": "VeterinaryCare",
      name: business.name,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/images/brand/logo-full.jpg`,
      },
    },
  };
}
