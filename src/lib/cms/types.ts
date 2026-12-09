export type UserRole =
  | "super_admin"
  | "admin"
  | "hospital_administrator"
  | "hospital_manager"
  | "doctor"
  | "veterinary_doctor"
  | "surgeon"
  | "receptionist"
  | "veterinary_nurse"
  | "lab_technician"
  | "pharmacist"
  | "accountant"
  | "pet_parent";

export interface BusinessInfo {
  name: string;
  legal_name: string;
  tagline: string;
  phone_display: string;
  phone_href: string;
  whatsapp_number: string;
  email: string;
  operating_hours: string;
  operational_address: string;
  registered_address: string;
  map_embed_url: string;
  map_directions_url: string;
  instagram_url: string;
  instagram_handle: string;
  youtube_url: string;
  pet_store_url: string;
}

export interface BrandTheme {
  logo_url: string;
  emblem_url: string;
  primary_emerald: string;
  primary_blue: string;
  accent_orange: string;
}

export interface GoogleReviewsMeta {
  rating: number;
  total_reviews: number;
  profile_url: string;
  source_label: string;
  note?: string;
}

export interface DoctorProfile {
  id: string;
  slug: string;
  name: string;
  title: string;
  qualifications: string;
  specialization: string;
  registration_number?: string;
  experience_years: number;
  bio: string;
  photo_url: string;
  languages: string[];
  consultation_fee?: number;
  is_available_emergency: boolean;
  is_active: boolean;
  display_order: number;
  seo_title?: string;
  seo_description?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category:
    | "emergency"
    | "surgery"
    | "diagnostics"
    | "wellness"
    | "inpatient"
    | "grooming";
  short_description: string;
  direct_answer: string;
  full_content: string;
  key_procedures: string[];
  faqs: { question: string; answer: string }[];
  image_url?: string;
  icon_name: string;
  is_emergency_priority?: boolean;
  is_featured?: boolean;
  seo_title: string;
  seo_description: string;
}

export interface TestimonialItem {
  id: string;
  author_name: string;
  pet_name: string;
  rating: number;
  source: string;
  content: string;
  is_featured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  direct_answer: string;
  detailed_answer: string;
  category: string;
  page_slug?: string;
  is_featured?: boolean;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  direct_answer: string;
  content: string;
  cover_image_url?: string;
  category: string;
  tags: string[];
  author_name: string;
  author_credentials: string;
  reviewer_name: string;
  reviewer_credentials: string;
  references_list: { title: string; url: string }[];
  seo_title: string;
  seo_description: string;
  published_at: string;
}

export interface NavItem {
  id: string;
  location: "header" | "footer_services" | "footer_quick_links";
  label: string;
  href: string;
  display_order: number;
}

export interface SiteConfigBundle {
  business: BusinessInfo;
  theme: BrandTheme;
  reviews: GoogleReviewsMeta;
  headerNav: NavItem[];
  footerServicesNav: NavItem[];
  footerQuickNav: NavItem[];
}
