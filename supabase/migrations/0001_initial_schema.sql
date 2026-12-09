-- Dr. Venky's Animal Hospital — Complete Production PostgreSQL Schema & RLS
-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Custom Enums
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'doctor', 'receptionist', 'pet_parent');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE appointment_status AS ENUM ('pending', 'confirmed', 'checked_in', 'in_consultation', 'completed', 'rescheduled', 'cancelled');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE triage_level AS ENUM ('routine', 'urgent', 'emergency');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- 1. Profiles (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'pet_parent',
  full_name TEXT NOT NULL DEFAULT '',
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  address TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper function for RLS role checks
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS user_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('super_admin', 'admin', 'doctor', 'receptionist') AND is_active = true
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('super_admin', 'admin') AND is_active = true
  );
$$;

-- Trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    'pet_parent'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Doctors
CREATE TABLE IF NOT EXISTS public.doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT 'Veterinary Physician & Surgeon',
  qualifications TEXT NOT NULL,
  specialization TEXT NOT NULL,
  registration_number TEXT DEFAULT '',
  experience_years INTEGER NOT NULL DEFAULT 5,
  bio TEXT NOT NULL DEFAULT '',
  photo_url TEXT NOT NULL DEFAULT '/images/doctors/dr-venky.jpg',
  languages TEXT[] DEFAULT ARRAY['English', 'Telugu', 'Hindi'],
  consultation_fee NUMERIC(10,2) DEFAULT 500,
  is_available_emergency BOOLEAN NOT NULL DEFAULT true,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  seo_title TEXT DEFAULT '',
  seo_description TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Services
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'wellness',
  short_description TEXT NOT NULL,
  direct_answer TEXT NOT NULL DEFAULT '',
  full_content TEXT NOT NULL DEFAULT '',
  key_procedures JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT DEFAULT '',
  icon_name TEXT DEFAULT 'Stethoscope',
  is_emergency_priority BOOLEAN NOT NULL DEFAULT false,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  seo_title TEXT DEFAULT '',
  seo_description TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Pets
CREATE TABLE IF NOT EXISTS public.pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  species TEXT NOT NULL DEFAULT 'dog',
  breed TEXT DEFAULT '',
  age_display TEXT DEFAULT '',
  date_of_birth DATE,
  gender TEXT DEFAULT '',
  weight_kg NUMERIC(5,2),
  microchip_number TEXT DEFAULT '',
  allergies TEXT DEFAULT '',
  chronic_conditions TEXT DEFAULT '',
  photo_url TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Appointments
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  appointment_code TEXT UNIQUE NOT NULL,
  pet_parent_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  pet_id UUID REFERENCES public.pets(id) ON DELETE SET NULL,
  parent_name TEXT NOT NULL,
  parent_phone TEXT NOT NULL,
  parent_email TEXT DEFAULT '',
  parent_address TEXT DEFAULT '',
  pet_name TEXT NOT NULL,
  pet_type TEXT NOT NULL,
  pet_breed TEXT DEFAULT '',
  pet_age TEXT DEFAULT '',
  pet_gender TEXT DEFAULT '',
  reason TEXT NOT NULL,
  service_slug TEXT DEFAULT '',
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  previous_medical_history TEXT DEFAULT '',
  uploaded_documents JSONB NOT NULL DEFAULT '[]'::jsonb,
  status appointment_status NOT NULL DEFAULT 'pending',
  triage_level triage_level NOT NULL DEFAULT 'routine',
  notes TEXT DEFAULT '',
  reminder_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Medical Records
CREATE TABLE IF NOT EXISTS public.medical_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  visit_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  chief_complaint TEXT NOT NULL,
  vitals JSONB NOT NULL DEFAULT '{}'::jsonb,
  diagnosis TEXT NOT NULL DEFAULT '',
  treatment_notes TEXT NOT NULL DEFAULT '',
  follow_up_date DATE,
  follow_up_instructions TEXT DEFAULT '',
  is_hospitalised BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Prescriptions
CREATE TABLE IF NOT EXISTS public.prescriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  medical_record_id UUID REFERENCES public.medical_records(id) ON DELETE SET NULL,
  pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  medications JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes TEXT DEFAULT '',
  pdf_url TEXT DEFAULT '',
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Diagnostic Reports
CREATE TABLE IF NOT EXISTS public.diagnostic_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  medical_record_id UUID REFERENCES public.medical_records(id) ON DELETE SET NULL,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  report_type TEXT NOT NULL DEFAULT 'blood_test',
  title TEXT NOT NULL,
  summary TEXT DEFAULT '',
  findings TEXT DEFAULT '',
  file_url TEXT NOT NULL DEFAULT '',
  report_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Vaccinations
CREATE TABLE IF NOT EXISTS public.vaccinations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  vaccine_name TEXT NOT NULL,
  batch_number TEXT DEFAULT '',
  administered_date DATE NOT NULL,
  next_due_date DATE,
  administered_by TEXT DEFAULT '',
  reminder_sent BOOLEAN NOT NULL DEFAULT false,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Hospitalisations (Inpatient ICU / Ward)
CREATE TABLE IF NOT EXISTS public.hospitalisations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  admission_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  discharge_date TIMESTAMPTZ,
  ward_cage TEXT DEFAULT '',
  condition_status TEXT NOT NULL DEFAULT 'stable',
  daily_notes JSONB NOT NULL DEFAULT '[]'::jsonb,
  discharge_summary TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Invoices
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number TEXT UNIQUE NOT NULL,
  pet_parent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  pet_id UUID REFERENCES public.pets(id) ON DELETE SET NULL,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  subtotal NUMERIC(10,2) NOT NULL DEFAULT 0,
  tax_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  total_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  payment_method TEXT DEFAULT '',
  payment_reference TEXT DEFAULT '',
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Testimonials & Reviews
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  pet_name TEXT DEFAULT '',
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  source TEXT NOT NULL DEFAULT 'google',
  content TEXT NOT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT true,
  is_approved BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. FAQs
CREATE TABLE IF NOT EXISTS public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  direct_answer TEXT NOT NULL,
  detailed_answer TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'general',
  page_slug TEXT DEFAULT 'faqs',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. Blog Posts
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  direct_answer TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL,
  cover_image_url TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Pet Care',
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  author_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  medical_reviewer_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  references_list JSONB NOT NULL DEFAULT '[]'::jsonb,
  seo_title TEXT DEFAULT '',
  seo_description TEXT DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT true,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. CMS Pages
CREATE TABLE IF NOT EXISTS public.pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  hero_headline TEXT DEFAULT '',
  hero_subheadline TEXT DEFAULT '',
  content_blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
  seo_title TEXT DEFAULT '',
  seo_description TEXT DEFAULT '',
  canonical_url TEXT DEFAULT '',
  og_image_url TEXT DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. Contact & Emergency Enquiries
CREATE TABLE IF NOT EXISTS public.contact_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  pet_type TEXT DEFAULT '',
  subject TEXT DEFAULT '',
  message TEXT NOT NULL,
  enquiry_type TEXT NOT NULL DEFAULT 'general',
  status TEXT NOT NULL DEFAULT 'new',
  assigned_to UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Media Gallery
CREATE TABLE IF NOT EXISTS public.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  file_url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'hospital',
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. Navigation Menus
CREATE TABLE IF NOT EXISTS public.navigation_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location TEXT NOT NULL DEFAULT 'header',
  label TEXT NOT NULL,
  href TEXT NOT NULL,
  parent_id UUID REFERENCES public.navigation_items(id) ON DELETE CASCADE,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true
);

-- 19. Dynamic Redirects
CREATE TABLE IF NOT EXISTS public.redirects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_path TEXT UNIQUE NOT NULL,
  destination_path TEXT NOT NULL,
  is_permanent BOOLEAN NOT NULL DEFAULT true,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 20. Site Settings (100% Dynamic Hospital Config)
CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 21. Integrations Config (Secrets strictly protected)
CREATE TABLE IF NOT EXISTS public.integrations_config (
  provider TEXT PRIMARY KEY,
  is_enabled BOOLEAN NOT NULL DEFAULT false,
  public_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  secret_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 22. Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_role TEXT DEFAULT '',
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT DEFAULT '',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==========================================
-- ROW-LEVEL SECURITY (RLS)
-- ==========================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prescriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnostic_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vaccinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hospitalisations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.redirects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.integrations_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Public Read Policies for CMS Content
CREATE POLICY "Public read active doctors" ON public.doctors FOR SELECT USING (is_active = true OR public.is_staff());
CREATE POLICY "Public read active services" ON public.services FOR SELECT USING (is_active = true OR public.is_staff());
CREATE POLICY "Public read approved testimonials" ON public.testimonials FOR SELECT USING (is_approved = true OR public.is_staff());
CREATE POLICY "Public read active faqs" ON public.faqs FOR SELECT USING (is_active = true OR public.is_staff());
CREATE POLICY "Public read published blogs" ON public.blog_posts FOR SELECT USING (is_published = true OR public.is_staff());
CREATE POLICY "Public read published pages" ON public.pages FOR SELECT USING (is_published = true OR public.is_staff());
CREATE POLICY "Public read published media" ON public.media_assets FOR SELECT USING (is_published = true OR public.is_staff());
CREATE POLICY "Public read active navigation" ON public.navigation_items FOR SELECT USING (is_active = true OR public.is_staff());
CREATE POLICY "Public read active redirects" ON public.redirects FOR SELECT USING (is_active = true OR public.is_admin());
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (true);

-- Admin Write Policies for CMS Content
CREATE POLICY "Admin manage doctors" ON public.doctors FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage services" ON public.services FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage testimonials" ON public.testimonials FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage faqs" ON public.faqs FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage blogs" ON public.blog_posts FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage pages" ON public.pages FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage media" ON public.media_assets FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage navigation" ON public.navigation_items FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage redirects" ON public.redirects FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage site_settings" ON public.site_settings FOR ALL USING (public.is_admin());
CREATE POLICY "Admin only integrations" ON public.integrations_config FOR ALL USING (public.is_admin());
CREATE POLICY "Admin read audit_logs" ON public.audit_logs FOR SELECT USING (public.is_admin());
CREATE POLICY "Staff insert audit_logs" ON public.audit_logs FOR INSERT WITH CHECK (public.is_staff());

-- Profiles Policies
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT USING (id = auth.uid() OR public.is_staff());
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (id = auth.uid() OR public.is_admin());
CREATE POLICY "Admin manage all profiles" ON public.profiles FOR ALL USING (public.is_admin());

-- Pets Policies
CREATE POLICY "Owners read own pets" ON public.pets FOR SELECT USING (owner_id = auth.uid() OR public.is_staff());
CREATE POLICY "Owners manage own pets" ON public.pets FOR ALL USING (owner_id = auth.uid() OR public.is_staff());

-- Appointments Policies
CREATE POLICY "Anyone can create appointment" ON public.appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Owners read own appointments" ON public.appointments FOR SELECT USING (pet_parent_id = auth.uid() OR public.is_staff());
CREATE POLICY "Owners update own appointments" ON public.appointments FOR UPDATE USING (pet_parent_id = auth.uid() OR public.is_staff());
CREATE POLICY "Staff manage appointments" ON public.appointments FOR ALL USING (public.is_staff());

-- Medical Records, Prescriptions, Diagnostics, Vaccinations, Hospitalisations
CREATE POLICY "Owners read own pet medical_records" ON public.medical_records FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.pets WHERE pets.id = medical_records.pet_id AND pets.owner_id = auth.uid()) OR public.is_staff()
);
CREATE POLICY "Staff manage medical_records" ON public.medical_records FOR ALL USING (public.is_staff());

CREATE POLICY "Owners read own pet prescriptions" ON public.prescriptions FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.pets WHERE pets.id = prescriptions.pet_id AND pets.owner_id = auth.uid()) OR public.is_staff()
);
CREATE POLICY "Staff manage prescriptions" ON public.prescriptions FOR ALL USING (public.is_staff());

CREATE POLICY "Owners read own pet diagnostics" ON public.diagnostic_reports FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.pets WHERE pets.id = diagnostic_reports.pet_id AND pets.owner_id = auth.uid()) OR public.is_staff()
);
CREATE POLICY "Staff manage diagnostics" ON public.diagnostic_reports FOR ALL USING (public.is_staff());

CREATE POLICY "Owners read own pet vaccinations" ON public.vaccinations FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.pets WHERE pets.id = vaccinations.pet_id AND pets.owner_id = auth.uid()) OR public.is_staff()
);
CREATE POLICY "Staff manage vaccinations" ON public.vaccinations FOR ALL USING (public.is_staff());

CREATE POLICY "Owners read own pet hospitalisations" ON public.hospitalisations FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.pets WHERE pets.id = hospitalisations.pet_id AND pets.owner_id = auth.uid()) OR public.is_staff()
);
CREATE POLICY "Staff manage hospitalisations" ON public.hospitalisations FOR ALL USING (public.is_staff());

CREATE POLICY "Owners read own invoices" ON public.invoices FOR SELECT USING (pet_parent_id = auth.uid() OR public.is_staff());
CREATE POLICY "Staff manage invoices" ON public.invoices FOR ALL USING (public.is_staff());

-- Contact Enquiries
CREATE POLICY "Anyone can submit enquiry" ON public.contact_enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Staff manage enquiries" ON public.contact_enquiries FOR ALL USING (public.is_staff());

-- Storage Buckets (Run via Supabase SQL or Dashboard)
INSERT INTO storage.buckets (id, name, public) VALUES ('medical-documents', 'medical-documents', false) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('public-media', 'public-media', true) ON CONFLICT (id) DO NOTHING;
