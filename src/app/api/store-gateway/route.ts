import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

/**
 * Isolated Gateway for Dr. Venky's Pet Store (separate domain & database).
 * Shares ONLY consented contact/referral fields. NEVER shares medical records, prescriptions, or clinical notes.
 */
export async function POST(request: NextRequest) {
  const gatewayKey = request.headers.get("x-store-gateway-key");
  if (
    process.env.PET_STORE_GATEWAY_KEY &&
    gatewayKey !== process.env.PET_STORE_GATEWAY_KEY
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json({ allowed: false, reason: "DB not configured" });
  }

  const { data: profile } = await admin
    .from("profiles")
    .select("customer_code, full_name, phone, email, consent_store_referral")
    .eq("id", body.customer_id)
    .single();

  if (!profile?.consent_store_referral) {
    return NextResponse.json({
      allowed: false,
      reason: "Customer consent not granted for Pet Store referral.",
    });
  }

  return NextResponse.json({
    allowed: true,
    referral: {
      customer_code: profile.customer_code,
      full_name: profile.full_name,
      phone: profile.phone,
      email: profile.email,
    },
  });
}
