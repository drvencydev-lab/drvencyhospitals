import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { appointmentSchema } from "@/lib/security/validation";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sendAppointmentNotifications } from "@/lib/integrations/notifications";
import { isStaffRole } from "@/lib/auth/roles";

export async function GET(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ appointments: [] });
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

  const doctorId = request.nextUrl.searchParams.get("doctor_id");
  let query = supabase
    .from("appointments")
    .select("*, doctors(name, qualifications)")
    .order("preferred_date", { ascending: true });

  if (!isStaffRole(profile?.role)) {
    query = query.eq("pet_parent_id", user.id);
  } else if (doctorId) {
    query = query.eq("doctor_id", doctorId);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ appointments: data ?? [] });
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    const rl = checkRateLimit(`appt:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many booking attempts. Please call 078988 87888 for immediate help.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid booking details" },
        { status: 400 }
      );
    }

    const code = `DVAH-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const supabase = await createServerSupabaseClient();
    const admin = createAdminSupabaseClient();

    let userId: string | null = null;
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      userId = user?.id ?? null;
    }

    const isUuid =
      typeof parsed.data.doctor_id === "string" &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        parsed.data.doctor_id
      );

    const payload = {
      appointment_code: code,
      pet_parent_id: userId,
      parent_name: parsed.data.parent_name,
      parent_phone: parsed.data.parent_phone,
      parent_email: parsed.data.parent_email || "",
      parent_address: parsed.data.parent_address || "",
      pet_name: parsed.data.pet_name,
      pet_type: parsed.data.pet_type,
      pet_breed: parsed.data.pet_breed || "",
      pet_age: parsed.data.pet_age || "",
      pet_gender: parsed.data.pet_gender || "unknown",
      reason: parsed.data.reason,
      service_slug: parsed.data.service_slug || "",
      doctor_id: isUuid ? parsed.data.doctor_id : null,
      preferred_date: parsed.data.preferred_date,
      preferred_time: parsed.data.preferred_time,
      previous_medical_history: parsed.data.previous_medical_history || "",
      uploaded_documents: parsed.data.uploaded_documents || [],
      triage_level: parsed.data.triage_level || "routine",
      status: "confirmed",
    };

    if (admin) {
      const { error } = await admin.from("appointments").insert(payload);
      if (error) {
        return NextResponse.json(
          { error: "Unable to save appointment. Please call 078988 87888." },
          { status: 500 }
        );
      }
    }

    const notifications = await sendAppointmentNotifications({
      toPhone: parsed.data.parent_phone,
      toEmail: parsed.data.parent_email,
      parentName: parsed.data.parent_name,
      petName: parsed.data.pet_name,
      appointmentCode: code,
      date: parsed.data.preferred_date,
      time: parsed.data.preferred_time,
      event: "confirmed",
    });

    return NextResponse.json(
      {
        ok: true,
        appointment: payload,
        notifications,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
