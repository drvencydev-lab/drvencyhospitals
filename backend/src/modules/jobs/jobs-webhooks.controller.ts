import { Body, Controller, Headers, HttpException, HttpStatus, Injectable, Post } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import * as crypto from "crypto";
import { SupabaseService } from "../../common/supabase.service";

@Injectable()
export class ReminderJobsService {
  constructor(private readonly db: SupabaseService) {}

  @Cron(CronExpression.EVERY_DAY_AT_9AM)
  async processUpcomingVaccinationReminders() {
    if (!this.db.admin) return;
    const in7Days = new Date(Date.now() + 7 * 86400_000).toISOString().split("T")[0];
    const { data: due } = await this.db.admin
      .from("vaccinations")
      .select("id, vaccine_name, next_due_date, pets(name, owner_id)")
      .lte("next_due_date", in7Days)
      .eq("reminder_sent", false);

    for (const row of due ?? []) {
      await this.db.admin.from("communication_logs").insert({
        channel: "whatsapp",
        template_type: "vaccination_reminder",
        status: "queued",
        metadata: { vaccination_id: row.id, next_due_date: row.next_due_date },
      });
    }
  }
}

@Controller("webhooks")
export class WebhooksController {
  constructor(private readonly db: SupabaseService) {}

  @Post("razorpay")
  async handleRazorpayWebhook(
    @Headers("x-razorpay-signature") signature: string,
    @Body() payload: Record<string, unknown>
  ) {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (secret && signature) {
      const expected = crypto
        .createHmac("sha256", secret)
        .update(JSON.stringify(payload))
        .digest("hex");
      if (expected !== signature) {
        throw new HttpException("Invalid webhook signature", HttpStatus.UNAUTHORIZED);
      }
    }
    if (this.db.admin) {
      await this.db.admin.from("audit_logs").insert({
        actor_role: "webhook",
        action: "webhook:razorpay",
        entity_type: "payments",
        metadata: payload,
      });
    }
    return { received: true };
  }
}

/**
 * Strictly isolated integration gateway with Dr. Venky's Pet Store.
 * NEVER exposes medical records, prescriptions, or clinical notes.
 */
@Controller("store-gateway")
export class StoreGatewayController {
  constructor(private readonly db: SupabaseService) {}

  @Post("consented-referral")
  async shareConsentedContact(
    @Headers("x-store-gateway-key") gatewayKey: string,
    @Body() body: { customer_id: string }
  ) {
    if (
      process.env.PET_STORE_GATEWAY_KEY &&
      gatewayKey !== process.env.PET_STORE_GATEWAY_KEY
    ) {
      throw new HttpException("Unauthorized gateway key", HttpStatus.UNAUTHORIZED);
    }
    if (!this.db.admin) return { allowed: false };

    const { data: profile } = await this.db.admin
      .from("profiles")
      .select("customer_code, full_name, phone, email, consent_store_referral")
      .eq("id", body.customer_id)
      .single();

    if (!profile?.consent_store_referral) {
      return { allowed: false, reason: "Customer consent not granted" };
    }

    // Only non-clinical contact referral fields returned
    return {
      allowed: true,
      referral: {
        customer_code: profile.customer_code,
        full_name: profile.full_name,
        phone: profile.phone,
        email: profile.email,
      },
    };
  }
}
