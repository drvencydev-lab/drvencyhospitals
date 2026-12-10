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

  try {
    const body = await request.json();
    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json(
        { error: "Add at least one billable item." },
        { status: 400 }
      );
    }

    let petParentId: string | null = body.pet_parent_id || null;
    if (!petParentId && body.pet_id) {
      const { data: petRow } = await admin
        .from("pets")
        .select("owner_id")
        .eq("id", body.pet_id)
        .maybeSingle();
      petParentId = petRow?.owner_id ?? null;
    }
    if (!petParentId) {
      petParentId = user.id;
    }

    const subtotal = items.reduce(
      (sum: number, it: { qty?: number; price?: number }) =>
        sum + Number(it.qty || 1) * Number(it.price || 0),
      0
    );
    const taxAmount = Number(body.tax_amount || 0);
    const discountAmount = Number(body.discount_amount || 0);
    const totalAmount = Math.max(0, subtotal + taxAmount - discountAmount);

    const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const paymentStatus = body.payment_status === "pending" ? "pending" : "paid";
    const paymentMethod = body.payment_method === "online" ? "online" : "cash";

    const { data: invoice, error: invErr } = await admin
      .from("invoices")
      .insert({
        invoice_number: invoiceNumber,
        pet_parent_id: petParentId,
        pet_id: body.pet_id || null,
        items,
        subtotal,
        tax_amount: taxAmount,
        total_amount: totalAmount,
        payment_status: paymentStatus,
        payment_method: paymentMethod,
        payment_reference: body.payment_reference || "",
      })
      .select("*")
      .single();

    if (invErr || !invoice) {
      return NextResponse.json(
        { error: invErr?.message || "Failed to create invoice" },
        { status: 400 }
      );
    }

    if (paymentStatus === "paid") {
      await admin.from("payments").insert({
        invoice_id: invoice.id,
        amount: totalAmount,
        payment_type: "payment",
        payment_mode: paymentMethod === "online" ? "upi" : "cash",
        reference_no: body.payment_reference || "",
        recorded_by: user.id,
      });
    }

    await admin.from("audit_logs").insert({
      actor_id: user.id,
      actor_role: profile?.role || "staff",
      action: "create_pos_invoice",
      entity_type: "invoices",
      entity_id: invoice.id,
      metadata: {
        invoice_number: invoiceNumber,
        total_amount: totalAmount,
        payment_method: paymentMethod,
        payment_status: paymentStatus,
      },
    });

    return NextResponse.json({ ok: true, invoice }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid invoice payload" }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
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

  try {
    const body = await request.json();
    const { id, payment_status, payment_method, payment_reference } = body;
    if (!id) {
      return NextResponse.json({ error: "Invoice ID required" }, { status: 400 });
    }

    const { data: invoice, error } = await admin
      .from("invoices")
      .update({
        payment_status: payment_status || "paid",
        payment_method: payment_method || "cash",
        payment_reference: payment_reference || "",
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error || !invoice) {
      return NextResponse.json(
        { error: error?.message || "Failed to update invoice" },
        { status: 400 }
      );
    }

    if (invoice.payment_status === "paid") {
      await admin.from("payments").insert({
        invoice_id: invoice.id,
        amount: invoice.total_amount,
        payment_type: "payment",
        payment_mode: invoice.payment_method === "online" ? "upi" : "cash",
        reference_no: invoice.payment_reference || "",
        recorded_by: user.id,
      });
    }

    return NextResponse.json({ ok: true, invoice });
  } catch {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }
}
