import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isStaffRole } from "@/lib/auth/roles";
import { ReceptionistDashboardClient } from "@/components/portals/ReceptionistDashboardClient";

export const dynamic = "force-dynamic";

export default async function ReceptionistDashboardPage() {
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

  if (!isStaffRole(profile?.role)) redirect("/portal");

  const admin = createAdminSupabaseClient();
  const [{ data: appointments }, { data: enquiries }] = admin
    ? await Promise.all([
        admin
          .from("appointments")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(40),
        admin
          .from("contact_enquiries")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(30),
      ])
    : [{ data: [] }, { data: [] }];

  return (
    <ReceptionistDashboardClient
      staffName={profile?.full_name || "Front Desk"}
      appointments={appointments ?? []}
      enquiries={enquiries ?? []}
    />
  );
}
