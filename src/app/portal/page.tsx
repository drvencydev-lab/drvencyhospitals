import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  PetParentPortalClient,
  PortalData,
} from "@/components/portals/PetParentPortalClient";

export const dynamic = "force-dynamic";

export default async function PetParentPortalPage() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect("/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const [{ data: profile }, { data: pets }, { data: appointments }, { data: invoices }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("full_name, avatar_url")
        .eq("id", user.id)
        .single(),
      supabase.from("pets").select("*").eq("owner_id", user.id),
      supabase
        .from("appointments")
        .select("*")
        .eq("pet_parent_id", user.id)
        .order("preferred_date", { ascending: false }),
      supabase
        .from("invoices")
        .select("*")
        .eq("pet_parent_id", user.id)
        .order("issued_at", { ascending: false }),
    ]);

  const petIds = (pets ?? []).map((p) => p.id);
  const [vacRes, rxRes, diagRes, medRes] = petIds.length
    ? await Promise.all([
        supabase
          .from("vaccinations")
          .select("*")
          .in("pet_id", petIds)
          .order("administered_date", { ascending: false }),
        supabase
          .from("prescriptions")
          .select("*")
          .in("pet_id", petIds)
          .order("issued_at", { ascending: false }),
        supabase
          .from("diagnostic_reports")
          .select("*")
          .in("pet_id", petIds)
          .order("report_date", { ascending: false }),
        supabase
          .from("medical_records")
          .select("*")
          .in("pet_id", petIds)
          .order("visit_date", { ascending: false }),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }, { data: [] }];

  const portalData: PortalData = {
    userEmail: user.email || "",
    fullName: profile?.full_name || "",
    avatarUrl: profile?.avatar_url || "",
    familyPhotoUrl:
      typeof user.user_metadata?.family_photo_url === "string"
        ? user.user_metadata.family_photo_url
        : "",
    pets: pets ?? [],
    appointments: appointments ?? [],
    vaccinations: vacRes.data ?? [],
    prescriptions: rxRes.data ?? [],
    diagnostics: diagRes.data ?? [],
    medicalRecords: medRes.data ?? [],
    invoices: invoices ?? [],
  };

  return <PetParentPortalClient data={portalData} />;
}
