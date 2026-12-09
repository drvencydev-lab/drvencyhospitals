import { createAdminSupabaseClient } from "@/lib/supabase/admin";

interface NotificationPayload {
  toPhone: string;
  toEmail?: string;
  parentName: string;
  petName: string;
  appointmentCode: string;
  date: string;
  time: string;
  event: "confirmed" | "rescheduled" | "cancelled" | "reminder";
}

export async function sendAppointmentNotifications(
  payload: NotificationPayload
): Promise<{ emailSent: boolean; whatsappSent: boolean; smsSent: boolean }> {
  const result = { emailSent: false, whatsappSent: false, smsSent: false };
  const admin = createAdminSupabaseClient();

  let configs = new Map<
    string,
    { is_enabled: boolean; public_config: Record<string, string>; secret_config: Record<string, string> }
  >();

  if (admin) {
    const { data } = await admin.from("integrations_config").select("*");
    for (const row of data ?? []) {
      configs.set(row.provider, row);
    }
  }

  // 1. Email Notification via Resend
  const resendKey =
    process.env.RESEND_API_KEY ||
    configs.get("email")?.secret_config?.api_key;
  if (payload.toEmail && resendKey) {
    try {
      const fromEmail =
        configs.get("email")?.public_config?.from_email ||
        "care@drvenkysanimalhospital.com";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Dr. Venky's Animal Hospital <${fromEmail}>`,
          to: [payload.toEmail],
          subject: `Appointment ${payload.event.toUpperCase()} — ${payload.petName} (${payload.appointmentCode})`,
          html: `<p>Dear ${payload.parentName},</p>
            <p>Your veterinary appointment for <strong>${payload.petName}</strong> is <strong>${payload.event}</strong>.</p>
            <p><strong>Reference:</strong> ${payload.appointmentCode}<br/>
            <strong>Date & Time:</strong> ${payload.date} at ${payload.time}<br/>
            <strong>Location:</strong> Above Dwaraka Honda Showroom, Sun City, Bandlaguda Jagir, Hyderabad 500091</p>
            <p>For emergencies, call <strong>078988 87888</strong> immediately (Open 24/7).</p>`,
        }),
      });
      result.emailSent = res.ok;
    } catch {
      result.emailSent = false;
    }
  }

  // 2. WhatsApp Business Cloud API
  const waToken =
    process.env.WHATSAPP_ACCESS_TOKEN ||
    configs.get("whatsapp")?.secret_config?.access_token;
  const waPhoneId =
    process.env.WHATSAPP_PHONE_NUMBER_ID ||
    configs.get("whatsapp")?.public_config?.business_phone_id;

  if (payload.toPhone && waToken && waPhoneId) {
    try {
      const cleanPhone = payload.toPhone.replace(/[^0-9]/g, "");
      const phoneWithCountry =
        cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
      const res = await fetch(
        `https://graph.facebook.com/v20.0/${waPhoneId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${waToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: phoneWithCountry,
            type: "text",
            text: {
              body: `Dr. Venky's Animal Hospital: Hi ${payload.parentName}, your appointment (${payload.appointmentCode}) for ${payload.petName} on ${payload.date} at ${payload.time} is ${payload.event}. Emergency 24/7: 078988 87888.`,
            },
          }),
        }
      );
      result.whatsappSent = res.ok;
    } catch {
      result.whatsappSent = false;
    }
  }

  return result;
}
