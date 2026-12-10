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
  const [apptsRes, enqRes, petsRes, vacRes, invRes] = admin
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
        admin
          .from("pets")
          .select("id, name, species, breed, owner_id, profiles(full_name, phone, email)")
          .order("created_at", { ascending: false })
          .limit(60),
        admin
          .from("vaccinations")
          .select("id, pet_id, vaccine_name, administered_date, next_due_date, reminder_sent, pets(name, profiles(full_name, phone, email))")
          .not("next_due_date", "is", null)
          .order("next_due_date", { ascending: true })
          .limit(40),
        admin
          .from("invoices")
          .select("id, invoice_number, pet_id, total_amount, payment_status, payment_method, payment_reference, issued_at, pets(name)")
          .order("issued_at", { ascending: false })
          .limit(20),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }, { data: [] }, { data: [] }];

  return (
    <ReceptionistDashboardClient
      staffName={profile?.full_name || "Front Desk"}
      appointments={apptsRes.data ?? []}
      enquiries={enqRes.data ?? []}
      pets={(petsRes.data ?? []).map((p) => {
        const owner = Array.isArray(p.profiles) ? p.profiles[0] : p.profiles;
        return {
          id: p.id,
          name: p.name,
          species: p.species,
          breed: p.breed || "",
          owner_name: owner?.full_name || "",
          owner_phone: owner?.phone || "",
          owner_email: owner?.email || "",
        };
      })}
      dueVaccinations={(vacRes.data ?? []).map((v) => {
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
      })}
      invoices={(invRes.data ?? []).map((inv) => {
        const pet = Array.isArray(inv.pets) ? inv.pets[0] : inv.pets;
        return {
          id: inv.id,
          invoice_number: inv.invoice_number,
          pet_name: pet?.name || "Walk-In",
          total_amount: Number(inv.total_amount),
          payment_status: inv.payment_status,
          payment_method: inv.payment_method || "cash",
          payment_reference: inv.payment_reference || "",
          issued_at: inv.issued_at,
        };
      })}
    />
  );
}
