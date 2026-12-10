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
    .select("role, full_name")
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
    let petId: string | null = body.pet_id || null;

    // Resolve or create pet if pet_id was not supplied directly
    if (!petId) {
      if (!body.pet_name) {
        return NextResponse.json(
          { error: "Please select an existing pet or enter a pet name." },
          { status: 400 }
        );
      }

      let ownerId: string | null = null;
      if (body.owner_email) {
        const { data: ownerByEmail } = await admin
          .from("profiles")
          .select("id")
          .eq("email", String(body.owner_email).trim().toLowerCase())
          .maybeSingle();
        ownerId = ownerByEmail?.id ?? null;
      }
      if (!ownerId && body.owner_phone) {
        const { data: ownerByPhone } = await admin
          .from("profiles")
          .select("id")
          .eq("phone", String(body.owner_phone).trim())
          .maybeSingle();
        ownerId = ownerByPhone?.id ?? null;
      }
      if (!ownerId) {
        ownerId = user.id;
      }

      const { data: createdPet, error: petErr } = await admin
        .from("pets")
        .insert({
          owner_id: ownerId,
          name: String(body.pet_name).trim(),
          species: body.species || "dog",
          breed: body.breed || "",
          age_display: body.age_display || "",
          weight_kg: body.weight_kg ? Number(body.weight_kg) : null,
        })
        .select("id")
        .single();

      if (petErr || !createdPet) {
        return NextResponse.json(
          { error: petErr?.message || "Unable to create pet profile" },
          { status: 400 }
        );
      }
      petId = createdPet.id;
    } else if (body.weight_kg) {
      await admin
        .from("pets")
        .update({ weight_kg: Number(body.weight_kg) })
        .eq("id", petId);
    }

    const chiefComplaint = String(body.chief_complaint || "").trim();
    if (!chiefComplaint) {
      return NextResponse.json(
        { error: "Chief complaint / visit reason is required." },
        { status: 400 }
      );
    }

    const vitals: Record<string, string> = {};
    if (body.weight_kg) vitals.weight_kg = String(body.weight_kg);
    if (body.temperature) vitals.temperature = String(body.temperature);

    const { data: visitRecord, error: visitErr } = await admin
      .from("medical_records")
      .insert({
        pet_id: petId,
        appointment_id: body.appointment_id || null,
        chief_complaint: chiefComplaint,
        vitals,
        diagnosis: body.diagnosis || "",
        treatment_notes: body.treatment_notes || "",
        follow_up_date: body.follow_up_date || null,
        follow_up_instructions: body.follow_up_instructions || "",
      })
      .select("*")
      .single();

    if (visitErr) {
      return NextResponse.json({ error: visitErr.message }, { status: 400 });
    }

    let vaccinationRecord = null;
    if (body.vaccine_name && String(body.vaccine_name).trim()) {
      const today = new Date().toISOString().split("T")[0];
      const { data: vacData, error: vacErr } = await admin
        .from("vaccinations")
        .insert({
          pet_id: petId,
          vaccine_name: String(body.vaccine_name).trim(),
          batch_number: body.batch_number || "",
          administered_date: body.administered_date || today,
          next_due_date: body.next_due_date || null,
          administered_by: profile?.full_name || "Hospital Clinical Team",
          notes: body.treatment_notes || "",
        })
        .select("*")
        .single();

      if (vacErr) {
        return NextResponse.json({ error: vacErr.message }, { status: 400 });
      }
      vaccinationRecord = vacData;
    }

    if (body.appointment_id) {
      await admin
        .from("appointments")
        .update({ status: "completed" })
        .eq("id", body.appointment_id);
    }

    await admin.from("audit_logs").insert({
      actor_id: user.id,
      actor_role: profile?.role || "staff",
      action: "log_op_visit",
      entity_type: "medical_records",
      entity_id: visitRecord.id,
      metadata: {
        pet_id: petId,
        follow_up_date: body.follow_up_date || null,
        vaccine_name: body.vaccine_name || null,
      },
    });

    return NextResponse.json(
      { ok: true, pet_id: petId, visit: visitRecord, vaccination: vaccinationRecord },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
