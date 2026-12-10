import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isStaffRole } from "@/lib/auth/roles";
import { DoctorDashboardClient } from "@/components/portals/DoctorDashboardClient";

export const dynamic = "force-dynamic";

export default async function DoctorDashboardPage() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) redirect("/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .single();

  if (!isStaffRole(profile?.role)) {
    redirect("/portal");
  }

  const admin = createAdminSupabaseClient();
  const [apptsRes, visitsRes] = admin
    ? await Promise.all([
        admin
          .from("appointments")
          .select("*")
          .order("preferred_date", { ascending: true })
          .limit(50),
        admin
          .from("medical_records")
          .select("id, pet_id, visit_date, chief_complaint, diagnosis, treatment_notes, follow_up_date, pets(name, species)")
          .order("visit_date", { ascending: false })
          .limit(20),
      ])
    : [{ data: [] }, { data: [] }];

  return (
    <DoctorDashboardClient
      doctorName={profile?.full_name || "Veterinary Doctor"}
      appointments={apptsRes.data ?? []}
      recentVisits={(visitsRes.data ?? []).map((v) => {
        const pet = Array.isArray(v.pets) ? v.pets[0] : v.pets;
        return {
          id: v.id,
          pet_id: v.pet_id,
          pet_name: pet?.name || "Pet",
          pet_species: pet?.species || "",
          visit_date: v.visit_date,
          chief_complaint: v.chief_complaint,
          diagnosis: v.diagnosis,
          treatment_notes: v.treatment_notes,
          follow_up_date: v.follow_up_date,
        };
      })}
    />
  );
}
