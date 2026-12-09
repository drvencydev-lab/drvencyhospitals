-- Dr. Venky's Animal Hospital — Production Seed Data
-- Run after 0001_initial_schema.sql

-- 1. Site Settings (100% Dynamic Hospital Identity & Theme)
INSERT INTO public.site_settings (key, value) VALUES
('business_info', '{
  "name": "Dr. Venky''s Animal Hospital",
  "legal_name": "DR. VENKYS ANIMAL HOSPITAL",
  "tagline": "24/7 Compassionate Veterinary & Surgical Excellence in Hyderabad",
  "phone_display": "078988 87888",
  "phone_href": "+917898887888",
  "whatsapp_number": "917898887888",
  "email": "info@drvenkysanimalhospital.com",
  "operating_hours": "Open 24 Hours · 7 Days a Week",
  "operational_address": "Above Dwaraka Honda Showroom, Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad, Telangana 500091, India",
  "registered_address": "58/p, Himagirinagar, Gandhamguda, Gandipet, Gandipet Mandal, K.V. Rangareddy, Telangana 500091, India",
  "map_embed_url": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.13782578282!2d78.3943725!3d17.3632828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97d3ea93e86b%3A0x9c94864d0aef6a5b!2sDR.VENKYS%20PET%20CLINIC!5e0!3m2!1sen!2sin!4v1737352619060!5m2!1sen!2sin",
  "map_directions_url": "https://www.google.com/maps/dir/?api=1&destination=17.3632828,78.3943725",
  "instagram_url": "https://www.instagram.com/drvenkysanimalhospital/",
  "instagram_handle": "@drvenkysanimalhospital",
  "youtube_url": "https://www.youtube.com/@DrVenkysAnimalHospital",
  "pet_store_url": "https://drvenkyspetstore.com"
}'::jsonb),
('brand_theme', '{
  "logo_url": "/images/brand/logo-full.jpg",
  "emblem_url": "/images/brand/favicon-emblem.png",
  "primary_emerald": "#169A00",
  "primary_blue": "#0077C8",
  "accent_orange": "#F97316"
}'::jsonb),
('google_reviews', '{
  "rating": 4.4,
  "total_reviews": 275,
  "profile_url": "https://www.google.com/maps/search/?api=1&query=DR.VENKYS+PET+CLINIC+Sun+City+Hyderabad",
  "source_label": "Google Business Profile",
  "note": "Editable from Admin Dashboard or synced via Google Places API"
}'::jsonb),
('seo_defaults', '{
  "site_url": "https://drvenkysanimalhospital.com",
  "default_title": "Dr. Venky''s Animal Hospital | 24/7 Veterinary Hospital in Hyderabad",
  "default_description": "24-hour veterinary hospital in Sun City, Bandlaguda Jagir & Hydershakote, Hyderabad. Emergency vet care, orthopaedic & soft tissue surgery, digital X-ray, ultrasound, blood tests & vaccination."
}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW();

-- 2. Doctors
INSERT INTO public.doctors (slug, name, title, qualifications, specialization, experience_years, bio, photo_url, is_available_emergency, is_active, display_order, seo_title, seo_description)
VALUES
(
  'dr-venkatesh-venky',
  'Dr. Venkatesh (Dr. Venky)',
  'Chief Veterinary Surgeon & Radiologist',
  'BVSc & AH, MVSc (Veterinary Surgery & Radiology)',
  'Orthopaedic Surgery, Soft Tissue Surgery & Diagnostic Radiology',
  10,
  'Dr. Venkatesh is the founder and lead veterinary surgeon at Dr. Venky''s Animal Hospital in Sun City, Hyderabad. Holding an MVSc in Veterinary Surgery & Radiology, he leads 24/7 emergency trauma care, complex orthopaedic fracture repairs, soft tissue procedures, and in-house digital radiography & ultrasonography.',
  '/images/doctors/dr-venky.jpg',
  true,
  true,
  1,
  'Dr. Venkatesh (MVSc Surgery & Radiology) | Dr. Venky''s Animal Hospital Hyderabad',
  'Meet Dr. Venkatesh (Dr. Venky), MVSc in Veterinary Surgery & Radiology, leading 24/7 emergency care, orthopaedic surgery, and diagnostics in Hyderabad.'
)
ON CONFLICT (slug) DO NOTHING;

-- 3. Integrations Config (Safe Defaults)
INSERT INTO public.integrations_config (provider, is_enabled, public_config) VALUES
('google_analytics', false, '{"measurement_id": ""}'::jsonb),
('google_tag_manager', false, '{"container_id": ""}'::jsonb),
('google_search_console', false, '{"verification_token": ""}'::jsonb),
('whatsapp', false, '{"business_phone_id": "", "template_booking": "appointment_confirmed"}'::jsonb),
('email', false, '{"from_email": "care@drvenkysanimalhospital.com", "provider": "resend"}'::jsonb),
('sms', false, '{"sender_id": "DRVENK", "provider": "msg91"}'::jsonb),
('razorpay', false, '{"key_id": ""}'::jsonb)
ON CONFLICT (provider) DO NOTHING;

-- 4. Testimonials (Editable in Admin Dashboard)
INSERT INTO public.testimonials (author_name, pet_name, rating, source, content, is_featured, is_approved, display_order) VALUES
('Priya R.', 'Bruno (Golden Retriever)', 5, 'google', 'Dr. Venky''s team saved my dog in a late-night emergency. Having 24/7 care right in Sun City with in-house X-ray and blood tests gave us immediate answers when every minute mattered.', true, true, 1),
('Karthik M.', 'Simba (Indie Cat)', 5, 'google', 'Very calm and compassionate handling for cats. Dr. Venkatesh explained the ultrasound findings clearly and followed up until Simba recovered completely.', true, true, 2),
('Ananya S.', 'Coco (Beagle)', 5, 'google', 'We came from Bandlaguda Jagir for Coco''s orthopaedic evaluation and vaccination schedule. Clean hospital, transparent billing, and genuinely caring staff.', true, true, 3)
ON CONFLICT DO NOTHING;
