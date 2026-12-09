# Deployment, Environment & Admin Setup Guide

## 1. Supabase Database & Storage Setup
1. Create a new Supabase project at https://supabase.com.
2. Open the **SQL Editor** and execute `supabase/migrations/0001_initial_schema.sql` to create all 22 tables, RLS policies, enums, triggers, and storage buckets (`medical-documents` and `public-media`).
3. Execute `supabase/seed.sql` to populate initial hospital NAP info, brand theme tokens, Google reviews metadata, Dr. Venkatesh's profile, and integration placeholders.

## 2. Admin Credentials Setup Procedure
1. Register your primary hospital administrator account via `/register` (or create a user in **Supabase Auth > Users**).
2. Promote that user to `super_admin` in the Supabase SQL Editor:
   ```sql
   UPDATE public.profiles
   SET role = 'super_admin'
   WHERE email = 'admin@drvenkysanimalhospital.com';
   ```
3. Sign in at `/login` — you will be automatically redirected to `/admin`.
4. From `/admin` > **Users & RBAC**, you can assign `doctor`, `receptionist`, `admin`, or `pet_parent` roles to any team member.

## 3. Environment Variables & Vercel Deployment
1. Copy `.env.example` to `.env.local` for local development, or configure the same keys in **Vercel > Project Settings > Environment Variables**.
2. Never expose `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `WHATSAPP_ACCESS_TOKEN`, or `MSG91_AUTH_KEY` with a `NEXT_PUBLIC_` prefix.
3. Deploy with `vercel --prod` or connect your Git repository to Vercel.
