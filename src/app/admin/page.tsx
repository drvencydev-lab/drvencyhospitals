import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isAdminRole } from "@/lib/auth/roles";
import { getSiteConfig } from "@/lib/cms/data";
import {
  AdminDashboardClient,
  AdminInitialData,
} from "@/components/portals/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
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

  if (!isAdminRole(profile?.role)) {
    redirect("/portal");
  }

  const [{ business, theme, reviews }, admin] = await Promise.all([
    getSiteConfig(),
    Promise.resolve(createAdminSupabaseClient()),
  ]);

  if (!admin) {
    redirect("/login");
  }

  const [
    apptsRes,
    enqRes,
    petsRes,
    docsRes,
    srvRes,
    profRes,
    intgRes,
    logsRes,
    testiRes,
    vacRes,
  ] = await Promise.all([
    admin
      .from("appointments")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(40),
    admin.from("contact_enquiries").select("id", { count: "exact", head: true }),
    admin.from("pets").select("id", { count: "exact", head: true }),
    admin.from("doctors").select("*").order("display_order"),
    admin.from("services").select("*").order("display_order"),
    admin.from("profiles").select("id, full_name, email, role, is_active"),
    admin
      .from("integrations_config")
      .select("provider, is_enabled, public_config"),
    admin
      .from("audit_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(15),
    admin
      .from("testimonials")
      .select("*")
      .order("display_order", { ascending: true }),
    admin
      .from("vaccinations")
      .select("id, pet_id, vaccine_name, administered_date, next_due_date, reminder_sent, pets(name, profiles(full_name, phone, email))")
      .not("next_due_date", "is", null)
      .order("next_due_date", { ascending: true })
      .limit(30),
  ]);

  const initialData: AdminInitialData = {
    adminName: profile?.full_name || user.email || "Hospital Admin",
    business,
    theme,
    reviews,
    stats: {
      appointments: apptsRes.data?.length ?? 0,
      enquiries: enqRes.count ?? 0,
      pets: petsRes.count ?? 0,
      doctors: docsRes.data?.length ?? 0,
      services: srvRes.data?.length ?? 0,
    },
    appointments: apptsRes.data ?? [],
    doctors: docsRes.data ?? [],
    services: srvRes.data ?? [],
    profiles: profRes.data ?? [],
    integrations: intgRes.data ?? [],
    auditLogs: logsRes.data ?? [],
    testimonials: testiRes.data ?? [],
    dueVaccinations: (vacRes.data ?? []).map((v) => {
      const pet = Array.isArray(v.pets) ? v.pets[0] : v.pets;
      const owner = pet?.profiles
        ? Array.isArray(pet.profiles)
          ? pet.profiles[0]
          : pet.profiles
        : null;
      return {
        id: v.id,
        pet_id: v.pet_id,
        pet_name: pet?.name || "Pet",
        vaccine_name: v.vaccine_name,
        administered_date: v.administered_date,
        next_due_date: v.next_due_date || "",
        reminder_sent: Boolean(v.reminder_sent),
        parent_name: owner?.full_name || "Pet Parent",
        parent_phone: owner?.phone || "",
        parent_email: owner?.email || "",
      };
    }),
  };

  return <AdminDashboardClient data={initialData} />;
}
