import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { contactEnquirySchema } from "@/lib/security/validation";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    const rl = checkRateLimit(`enquiry:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute or call 078988 87888." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const admin = createAdminSupabaseClient();
    if (admin) {
      const { error } = await admin.from("contact_enquiries").insert({
        ...parsed.data,
        status: "new",
      });
      if (error) {
        return NextResponse.json(
          { error: "Unable to save enquiry right now." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Our Sun City reception desk has received your enquiry and will respond shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
