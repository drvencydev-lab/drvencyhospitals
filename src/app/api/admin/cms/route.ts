import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isAdminRole, isStaffRole } from "@/lib/auth/roles";

const ADMIN_TABLES = new Set([
  "site_settings",
  "doctors",
  "services",
  "blog_posts",
  "faqs",
  "testimonials",
  "pages",
  "media_assets",
  "navigation_items",
  "redirects",
  "integrations_config",
  "profiles",
]);

const STAFF_TABLES = new Set([
  "appointments",
  "pets",
  "medical_records",
  "prescriptions",
  "diagnostic_reports",
  "vaccinations",
  "hospitalisations",
  "invoices",
  "contact_enquiries",
]);

export async function GET(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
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

  const table = request.nextUrl.searchParams.get("table");
  if (!table || (!ADMIN_TABLES.has(table) && !STAFF_TABLES.has(table))) {
    return NextResponse.json({ error: "Invalid table" }, { status: 400 });
  }

  if (table === "integrations_config" && !isAdminRole(profile?.role)) {
    return NextResponse.json({ error: "Admin only" }, { status: 403 });
  }

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json({ rows: [] });
  }

  // Never send secret_config values to the browser; mask them
  if (table === "integrations_config") {
    const { data, error } = await admin
      .from("integrations_config")
      .select("provider, is_enabled, public_config, updated_at");
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ rows: data ?? [] });
  }

  const { data, error } = await admin.from(table).select("*").limit(200);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ rows: data ?? [] });
}

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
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

  const { table, action, payload, id, keyField = "id" } = await request.json();

  if (!table || (!ADMIN_TABLES.has(table) && !STAFF_TABLES.has(table))) {
    return NextResponse.json({ error: "Invalid table" }, { status: 400 });
  }

  if (ADMIN_TABLES.has(table) && !isAdminRole(profile?.role)) {
    return NextResponse.json({ error: "Admin role required" }, { status: 403 });
  }

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  let dbError: { message: string } | null = null;
  let resultData: unknown = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const queryTable = (admin as any).from(table);

  if (action === "upsert") {
    const { data, error } = await queryTable
      .upsert(payload, { onConflict: keyField })
      .select("*");
    dbError = error;
    resultData = data;
  } else if (action === "insert") {
    const { data, error } = await queryTable.insert(payload).select("*");
    dbError = error;
    resultData = data;
  } else if (action === "update" && id) {
    const { data, error } = await queryTable
      .update(payload)
      .eq(keyField, id)
      .select("*");
    dbError = error;
    resultData = data;
  } else if (action === "delete" && id) {
    const { error } = await queryTable.delete().eq(keyField, id);
    dbError = error;
  } else {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 400 });
  }

  await admin.from("audit_logs").insert({
    actor_id: user.id,
    actor_role: profile?.role,
    action: `${action}:${table}`,
    entity_type: table,
    entity_id: String(id ?? ""),
  });

  return NextResponse.json({ ok: true, data: resultData });
}
