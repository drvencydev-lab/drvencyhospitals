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
      supabase.from("profiles").select("full_name").eq("id", user.id).single(),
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
  const [vacRes, rxRes, diagRes] = petIds.length
    ? await Promise.all([
        supabase.from("vaccinations").select("*").in("pet_id", petIds),
        supabase.from("prescriptions").select("*").in("pet_id", petIds),
        supabase.from("diagnostic_reports").select("*").in("pet_id", petIds),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }];

  const portalData: PortalData = {
    userEmail: user.email || "",
    fullName: profile?.full_name || "",
    pets: pets ?? [],
    appointments: appointments ?? [],
    vaccinations: vacRes.data ?? [],
    prescriptions: rxRes.data ?? [],
    diagnostics: diagRes.data ?? [],
    invoices: invoices ?? [],
  };

  return <PetParentPortalClient data={portalData} />;
}
