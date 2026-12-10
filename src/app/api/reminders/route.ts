import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isStaffRole } from "@/lib/auth/roles";
import { sendAppointmentNotifications } from "@/lib/integrations/notifications";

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
    const type: "vaccination" | "follow_up" =
      body.type === "follow_up" ? "follow_up" : "vaccination";

    const notifications = await sendAppointmentNotifications({
      toPhone: body.parent_phone || "",
      toEmail: body.parent_email || "",
      parentName: body.parent_name || "Pet Parent",
      petName: body.pet_name || "Your Pet",
      appointmentCode: body.detail || (type === "vaccination" ? "Vaccination Due" : "Follow-Up Visit"),
      date: body.due_date || "Upcoming",
      time: "Hospital Hours (Open 24/7)",
      event: "reminder",
    });

    if (type === "vaccination" && body.record_id) {
      await admin
        .from("vaccinations")
        .update({ reminder_sent: true })
        .eq("id", body.record_id);
    }

    await admin.from("communication_logs").insert({
      recipient_phone: body.parent_phone || "",
      recipient_email: body.parent_email || "",
      channel: notifications.whatsappSent
        ? "whatsapp"
        : notifications.emailSent
        ? "email"
        : notifications.smsSent
        ? "sms"
        : "whatsapp",
      template_type: type === "vaccination" ? "vaccination_reminder" : "follow_up_reminder",
      status:
        notifications.whatsappSent || notifications.emailSent || notifications.smsSent
          ? "sent"
          : "logged",
      metadata: {
        pet_name: body.pet_name || "",
        due_date: body.due_date || "",
        detail: body.detail || "",
        sent_by: user.id,
      },
    });

    return NextResponse.json({ ok: true, notifications });
  } catch {
    return NextResponse.json({ error: "Failed to send reminder" }, { status: 400 });
  }
}
