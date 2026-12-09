import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isStaffRole } from "@/lib/auth/roles";
import {
  VhmsInitialData,
  VhmsWorkspaceClient,
} from "@/components/portals/VhmsWorkspaceClient";

export const dynamic = "force-dynamic";

export default async function VhmsWorkspacePage() {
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
  if (!admin) redirect("/login");

  const [
    petsRes,
    catRes,
    diagRes,
    surgRes,
    wardsRes,
    invRes,
    billsRes,
    apptsRes,
  ] = await Promise.all([
    admin
      .from("pets")
      .select("*, profiles:owner_id(full_name, phone, customer_code)")
      .order("created_at", { ascending: false })
      .limit(60),
    admin.from("diagnostic_test_catalogue").select("*").order("name"),
    admin
      .from("diagnostic_requests")
      .select("*, pets(name, patient_code)")
      .order("requested_at", { ascending: false })
      .limit(40),
    admin
      .from("surgeries")
      .select("*, pets(name, patient_code)")
      .order("scheduled_at", { ascending: false })
      .limit(40),
    admin.from("wards_cages").select("*").order("cage_code"),
    admin.from("inventory_items").select("*").order("name").limit(60),
    admin.from("invoices").select("*").order("issued_at", { ascending: false }).limit(60),
    admin.from("appointments").select("id, triage_level"),
  ]);

  const wards = wardsRes.data ?? [];
  const bills = billsRes.data ?? [];
  const appts = apptsRes.data ?? [];
  const invItems = invRes.data ?? [];
  const in30Days = new Date(Date.now() + 30 * 86400_000).toISOString().split("T")[0];

  const initialData: VhmsInitialData = {
    staffName: profile?.full_name || user.email || "Hospital Staff",
    staffRole: profile?.role || "staff",
    patients: petsRes.data ?? [],
    testCatalogue: catRes.data ?? [],
    diagnosticRequests: diagRes.data ?? [],
    surgeries: surgRes.data ?? [],
    wards,
    inventory: invItems,
    invoices: bills,
    kpis: {
      totalPatients: petsRes.data?.length ?? 0,
      todayAppointments: appts.length,
      emergencyCases: appts.filter((a) => a.triage_level === "emergency").length,
      totalSurgeries: surgRes.data?.length ?? 0,
      totalDiagnostics: diagRes.data?.length ?? 0,
      occupiedCages: wards.filter((w) => w.status === "occupied").length,
      totalCages: wards.length,
      totalRevenue: bills.reduce((acc, b) => acc + Number(b.total_amount || 0), 0),
      totalCollected: bills.reduce((acc, b) => acc + Number(b.paid_amount || 0), 0),
      totalOutstanding: bills.reduce((acc, b) => acc + Number(b.balance_due || 0), 0),
      inventoryValue: invItems.reduce(
        (acc, i) => acc + Number(i.stock_qty || 0) * Number(i.selling_price || 0),
        0
      ),
      expiringCount: invItems.filter((i) => i.expiry_date && i.expiry_date <= in30Days).length,
    },
  };

  return <VhmsWorkspaceClient data={initialData} />;
}
