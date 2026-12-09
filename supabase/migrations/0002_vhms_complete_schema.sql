-- Dr. Venky's Animal Hospital — VHMS Complete Enterprise Migration
-- Adds 11 RBAC roles, auto-generated Customer/Patient IDs, immutable EMR versioning,
-- 8-step Diagnostics/Lab, Surgery, Visual Wards/MAR, Pharmacy Inventory, Configurable Tax/Billing, & Communication Logs.

-- 1. Expand user_role enum to support all 11 hospital roles
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'hospital_administrator';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'hospital_manager';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'veterinary_doctor';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'surgeon';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'veterinary_nurse';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'lab_technician';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'pharmacist';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'accountant';

-- Expand appointment_status with no_show
ALTER TYPE appointment_status ADD VALUE IF NOT EXISTS 'no_show';

-- 2. Configurable Role-Permission Matrix
CREATE TABLE IF NOT EXISTS public.role_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role TEXT NOT NULL,
  permission_key TEXT NOT NULL,
  is_allowed BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(role, permission_key)
);

-- Update helper functions to recognise all 10 staff roles
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
      AND role::text IN (
        'super_admin', 'admin', 'hospital_administrator', 'hospital_manager',
        'doctor', 'veterinary_doctor', 'surgeon', 'receptionist',
        'veterinary_nurse', 'lab_technician', 'pharmacist', 'accountant'
      )
      AND is_active = true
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
    WHERE id = auth.uid()
      AND role::text IN ('super_admin', 'admin', 'hospital_administrator', 'hospital_manager')
      AND is_active = true
  );
$$;

-- 3. Enhance Profiles (Customer ID, Emergency Contact, Communication Prefs, Store Consent)
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS customer_code TEXT UNIQUE,
  ADD COLUMN IF NOT EXISTS emergency_contact TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS communication_preferences JSONB NOT NULL DEFAULT '{"whatsapp": true, "sms": true, "email": true}'::jsonb,
  ADD COLUMN IF NOT EXISTS consent_store_referral BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS consent_updated_at TIMESTAMPTZ;

CREATE SEQUENCE IF NOT EXISTS public.customer_code_seq START 1001;
CREATE OR REPLACE FUNCTION public.assign_customer_code()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.customer_code IS NULL OR NEW.customer_code = '' THEN
    NEW.customer_code := 'CUST-' || nextval('public.customer_code_seq');
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS trg_assign_customer_code ON public.profiles;
CREATE TRIGGER trg_assign_customer_code
  BEFORE INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.assign_customer_code();

-- 4. Enhance Pets (Unique Patient ID, Colour, Sterilisation, Previous History)
ALTER TABLE public.pets
  ADD COLUMN IF NOT EXISTS patient_code TEXT UNIQUE,
  ADD COLUMN IF NOT EXISTS colour TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS sterilisation_status TEXT DEFAULT 'unknown',
  ADD COLUMN IF NOT EXISTS previous_vet_history TEXT DEFAULT '';

CREATE SEQUENCE IF NOT EXISTS public.patient_code_seq START 1001;
CREATE OR REPLACE FUNCTION public.assign_patient_code()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.patient_code IS NULL OR NEW.patient_code = '' THEN
    NEW.patient_code := 'PAT-' || to_char(NOW(), 'YYYY') || '-' || nextval('public.patient_code_seq');
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS trg_assign_patient_code ON public.pets;
CREATE TRIGGER trg_assign_patient_code
  BEFORE INSERT ON public.pets
  FOR EACH ROW EXECUTE FUNCTION public.assign_patient_code();

-- 5. Immutable EMR Versioning on medical_records
ALTER TABLE public.medical_records
  ADD COLUMN IF NOT EXISTS record_version INTEGER NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS parent_record_id UUID REFERENCES public.medical_records(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS is_finalised BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS finalised_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS finalised_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS amendment_reason TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS attachments JSONB NOT NULL DEFAULT '[]'::jsonb;

CREATE OR REPLACE FUNCTION public.prevent_finalised_emr_overwrite()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.is_finalised = true THEN
    RAISE EXCEPTION 'Finalised EMR records cannot be silently overwritten. Create a versioned amendment instead.';
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS trg_protect_finalised_emr ON public.medical_records;
CREATE TRIGGER trg_protect_finalised_emr
  BEFORE UPDATE ON public.medical_records
  FOR EACH ROW EXECUTE FUNCTION public.prevent_finalised_emr_overwrite();

-- 6. Enhance Prescriptions (Strength, Route, Duration, Quantity, Template)
ALTER TABLE public.prescriptions
  ADD COLUMN IF NOT EXISTS diagnosis TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS follow_up_date DATE,
  ADD COLUMN IF NOT EXISTS template_name TEXT DEFAULT 'Standard Hospital Rx',
  ADD COLUMN IF NOT EXISTS is_signed BOOLEAN NOT NULL DEFAULT true;

-- 7. Diagnostics Test Catalogue & 8-Step Lab Workflow
CREATE TABLE IF NOT EXISTS public.diagnostic_test_catalogue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'laboratory',
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  turnaround_minutes INTEGER DEFAULT 45,
  is_active BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS public.diagnostic_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_code TEXT UNIQUE NOT NULL,
  pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
  test_id UUID REFERENCES public.diagnostic_test_catalogue(id) ON DELETE SET NULL,
  test_name TEXT NOT NULL,
  requested_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  assigned_technician UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_by_doctor UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'requested' CHECK (
    status IN ('requested', 'sample_collected', 'processing', 'results_entered', 'doctor_reviewed', 'approved')
  ),
  sample_notes TEXT DEFAULT '',
  result_summary TEXT DEFAULT '',
  report_file_url TEXT DEFAULT '',
  is_approved_for_parent BOOLEAN NOT NULL DEFAULT false,
  requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  approved_at TIMESTAMPTZ
);

-- 8. Surgery Management Module
CREATE TABLE IF NOT EXISTS public.surgeries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  surgery_code TEXT UNIQUE NOT NULL,
  pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
  surgeon_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  surgery_type TEXT NOT NULL DEFAULT 'soft_tissue' CHECK (surgery_type IN ('orthopaedic', 'soft_tissue', 'dental', 'emergency')),
  procedure_name TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'pre_op', 'in_theatre', 'recovery', 'completed', 'cancelled')),
  consent_signed BOOLEAN NOT NULL DEFAULT false,
  consent_document_url TEXT DEFAULT '',
  preop_assessment JSONB NOT NULL DEFAULT '{}'::jsonb,
  preop_checklist JSONB NOT NULL DEFAULT '{}'::jsonb,
  anaesthesia_record JSONB NOT NULL DEFAULT '{}'::jsonb,
  intraoperative_notes TEXT DEFAULT '',
  postoperative_observations TEXT DEFAULT '',
  recovery_notes TEXT DEFAULT '',
  discharge_instructions TEXT DEFAULT '',
  follow_up_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Wards / Cages & Inpatient MAR
CREATE TABLE IF NOT EXISTS public.wards_cages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ward_name TEXT NOT NULL,
  cage_code TEXT UNIQUE NOT NULL,
  ward_type TEXT NOT NULL DEFAULT 'general' CHECK (ward_type IN ('general', 'icu', 'isolation_parvo', 'cat_ward', 'post_op')),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'cleaning', 'maintenance')),
  current_hospitalisation_id UUID REFERENCES public.hospitalisations(id) ON DELETE SET NULL
);

ALTER TABLE public.hospitalisations
  ADD COLUMN IF NOT EXISTS feeding_instructions TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS medication_admin_records JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS nursing_notes JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS vitals_log JSONB NOT NULL DEFAULT '[]'::jsonb;

-- 10. Pharmacy & Medical Inventory
CREATE TABLE IF NOT EXISTS public.suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  contact_person TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  gst_number TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.inventory_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'medicine' CHECK (category IN ('medicine', 'consumable', 'vaccine', 'surgical')),
  batch_number TEXT DEFAULT '',
  expiry_date DATE,
  stock_qty NUMERIC(10,2) NOT NULL DEFAULT 0,
  reorder_level NUMERIC(10,2) NOT NULL DEFAULT 10,
  unit TEXT NOT NULL DEFAULT 'units',
  unit_cost NUMERIC(10,2) NOT NULL DEFAULT 0,
  selling_price NUMERIC(10,2) NOT NULL DEFAULT 0,
  is_controlled_rx BOOLEAN NOT NULL DEFAULT false,
  supplier_id UUID REFERENCES public.suppliers(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.stock_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id UUID NOT NULL REFERENCES public.inventory_items(id) ON DELETE CASCADE,
  movement_type TEXT NOT NULL CHECK (movement_type IN ('purchase_grn', 'issue_to_patient', 'adjustment', 'expired_writeoff')),
  quantity NUMERIC(10,2) NOT NULL,
  pet_id UUID REFERENCES public.pets(id) ON DELETE SET NULL,
  performed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Configurable Tax Settings & Payments Ledger
CREATE TABLE IF NOT EXISTS public.tax_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  rate_percent NUMERIC(5,2) NOT NULL DEFAULT 0,
  applies_to TEXT NOT NULL DEFAULT 'all',
  is_active BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.invoices
  ADD COLUMN IF NOT EXISTS discount_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS discount_authorised_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS paid_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS balance_due NUMERIC(10,2) NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
  amount NUMERIC(10,2) NOT NULL,
  payment_type TEXT NOT NULL DEFAULT 'payment' CHECK (payment_type IN ('payment', 'advance', 'partial', 'refund', 'credit_note')),
  payment_mode TEXT NOT NULL DEFAULT 'upi' CHECK (payment_mode IN ('cash', 'upi', 'card', 'bank_transfer', 'razorpay')),
  reference_no TEXT DEFAULT '',
  recorded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Communication Logs
CREATE TABLE IF NOT EXISTS public.communication_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_phone TEXT DEFAULT '',
  recipient_email TEXT DEFAULT '',
  channel TEXT NOT NULL CHECK (channel IN ('whatsapp', 'sms', 'email', 'push')),
  template_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'queued',
  provider_message_id TEXT DEFAULT '',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS on all new VHMS tables
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnostic_test_catalogue ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnostic_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.surgeries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wards_cages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tax_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_logs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Staff read diagnostic catalogue" ON public.diagnostic_test_catalogue FOR SELECT USING (true);
CREATE POLICY "Admin manage diagnostic catalogue" ON public.diagnostic_test_catalogue FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage role permissions" ON public.role_permissions FOR ALL USING (public.is_admin());
CREATE POLICY "Staff manage diagnostic requests" ON public.diagnostic_requests FOR ALL USING (public.is_staff());
CREATE POLICY "Parents read approved diagnostic requests" ON public.diagnostic_requests FOR SELECT USING (
  is_approved_for_parent = true AND EXISTS (SELECT 1 FROM public.pets WHERE pets.id = diagnostic_requests.pet_id AND pets.owner_id = auth.uid())
);
CREATE POLICY "Staff manage surgeries" ON public.surgeries FOR ALL USING (public.is_staff());
CREATE POLICY "Parents read own pet surgeries" ON public.surgeries FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.pets WHERE pets.id = surgeries.pet_id AND pets.owner_id = auth.uid())
);
CREATE POLICY "Staff manage wards_cages" ON public.wards_cages FOR ALL USING (public.is_staff());
CREATE POLICY "Staff manage suppliers" ON public.suppliers FOR ALL USING (public.is_staff());
CREATE POLICY "Staff manage inventory" ON public.inventory_items FOR ALL USING (public.is_staff());
CREATE POLICY "Staff manage stock_movements" ON public.stock_movements FOR ALL USING (public.is_staff());
CREATE POLICY "Admin manage tax_settings" ON public.tax_settings FOR ALL USING (public.is_admin());
CREATE POLICY "Staff read tax_settings" ON public.tax_settings FOR SELECT USING (public.is_staff());
CREATE POLICY "Staff manage payments" ON public.payments FOR ALL USING (public.is_staff());
CREATE POLICY "Parents read own payments" ON public.payments FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.invoices WHERE invoices.id = payments.invoice_id AND invoices.pet_parent_id = auth.uid())
);
CREATE POLICY "Staff read communication_logs" ON public.communication_logs FOR ALL USING (public.is_staff());

-- Seed Diagnostic Test Catalogue & Default Wards
INSERT INTO public.diagnostic_test_catalogue (code, name, category, price, turnaround_minutes) VALUES
('LAB-CBC', 'Complete Blood Count (CBC)', 'laboratory', 550, 25),
('LAB-LFT', 'Liver Function Test (LFT)', 'laboratory', 850, 35),
('LAB-KFT', 'Kidney Function Test (KFT)', 'laboratory', 850, 35),
('LAB-THY', 'Thyroid Profile (T4 / TSH)', 'laboratory', 1200, 60),
('LAB-URN', 'Complete Urine Analysis', 'laboratory', 450, 30),
('LAB-SDMA', 'SDMA Renal Biomarker', 'laboratory', 1500, 45),
('IMG-XRAY', 'Digital X-Ray (Single View)', 'imaging', 900, 15),
('IMG-USG', 'Abdominal / Pregnancy Ultrasound', 'imaging', 1400, 20),
('CRD-BPD', 'Blood Pressure Doppler', 'cardiology', 600, 15)
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.wards_cages (ward_name, cage_code, ward_type, status) VALUES
('General Recovery Ward', 'GEN-01', 'general', 'available'),
('General Recovery Ward', 'GEN-02', 'general', 'available'),
('Critical Care ICU', 'ICU-01', 'icu', 'available'),
('Critical Care ICU', 'ICU-02', 'icu', 'available'),
('Parvo & Infectious Isolation', 'ISO-01', 'isolation_parvo', 'available'),
('Feline Calm Ward', 'CAT-01', 'cat_ward', 'available')
ON CONFLICT (cage_code) DO NOTHING;
