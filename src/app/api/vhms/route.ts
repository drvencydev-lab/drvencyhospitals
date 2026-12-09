import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isStaffRole } from "@/lib/auth/roles";

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB not configured" }, { status: 503 });
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!isStaffRole(profile?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin DB unavailable" }, { status: 503 });
  }

  const { action, payload } = await request.json();

  if (action === "create_diagnostic_request") {
    const code = `LAB-${Date.now().toString().slice(-6)}`;
    const { data, error } = await admin
      .from("diagnostic_requests")
      .insert({
        request_code: code,
        pet_id: payload.pet_id,
        test_id: payload.test_id || null,
        test_name: payload.test_name,
        requested_by: user.id,
        status: "requested",
      })
      .select("*")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, data });
  }

  if (action === "advance_diagnostic") {
    const { data, error } = await admin
      .from("diagnostic_requests")
      .update({
        status: payload.status,
        result_summary: payload.result_summary ?? undefined,
        is_approved_for_parent: payload.status === "approved",
        approved_at:
          payload.status === "approved" ? new Date().toISOString() : undefined,
      })
      .eq("id", payload.id)
      .select("*")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, data });
  }

  if (action === "create_surgery") {
    const code = `SURG-${Date.now().toString().slice(-6)}`;
    const { data, error } = await admin
      .from("surgeries")
      .insert({
        surgery_code: code,
        pet_id: payload.pet_id,
        surgery_type: payload.surgery_type,
        procedure_name: payload.procedure_name,
        consent_signed: Boolean(payload.consent_signed),
        status: "scheduled",
      })
      .select("*")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, data });
  }

  if (action === "update_ward_cage") {
    const { data, error } = await admin
      .from("wards_cages")
      .update({ status: payload.status })
      .eq("id", payload.id)
      .select("*")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, data });
  }

  if (action === "add_inventory_item") {
    const { data, error } = await admin
      .from("inventory_items")
      .insert(payload)
      .select("*")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, data });
  }

  if (action === "create_invoice") {
    const invNum = `INV-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const { data, error } = await admin
      .from("invoices")
      .insert({
        invoice_number: invNum,
        pet_parent_id: payload.pet_parent_id,
        pet_id: payload.pet_id || null,
        items: payload.items || [],
        subtotal: payload.subtotal || 0,
        tax_amount: payload.tax_amount || 0,
        discount_amount: payload.discount_amount || 0,
        total_amount: payload.total_amount || 0,
        paid_amount: payload.paid_amount || 0,
        balance_due:
          Number(payload.total_amount || 0) - Number(payload.paid_amount || 0),
        payment_status:
          Number(payload.paid_amount || 0) >= Number(payload.total_amount || 0)
            ? "paid"
            : "pending",
      })
      .select("*")
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, data });
  }

  await admin.from("audit_logs").insert({
    actor_id: user.id,
    actor_role: profile?.role,
    action: `vhms:${action}`,
    entity_type: "vhms",
  });

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
