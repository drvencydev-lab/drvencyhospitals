import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isStaffRole } from "@/lib/auth/roles";
import { sendAppointmentNotifications } from "@/lib/integrations/notifications";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database not configured" },
      { status: 503 }
    );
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

  const body = await request.json();
  const allowedUpdates: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (body.status) allowedUpdates.status = body.status;
  if (body.preferred_date) allowedUpdates.preferred_date = body.preferred_date;
  if (body.preferred_time) allowedUpdates.preferred_time = body.preferred_time;
  if (isStaffRole(profile?.role)) {
    if (body.doctor_id !== undefined) allowedUpdates.doctor_id = body.doctor_id;
    if (body.notes !== undefined) allowedUpdates.notes = body.notes;
  }

  const { data: updated, error } = await supabase
    .from("appointments")
    .update(allowedUpdates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (updated && (body.status === "rescheduled" || body.status === "cancelled")) {
    await sendAppointmentNotifications({
      toPhone: updated.parent_phone,
      toEmail: updated.parent_email,
      parentName: updated.parent_name,
      petName: updated.pet_name,
      appointmentCode: updated.appointment_code,
      date: updated.preferred_date,
      time: updated.preferred_time,
      event: body.status,
    });
  }

  return NextResponse.json({ ok: true, appointment: updated });
}
