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
  const { data: appointments } = admin
    ? await admin
        .from("appointments")
        .select("*")
        .order("preferred_date", { ascending: true })
        .limit(50)
    : { data: [] };

  return (
    <DoctorDashboardClient
      doctorName={profile?.full_name || "Veterinary Doctor"}
      appointments={appointments ?? []}
    />
  );
}
