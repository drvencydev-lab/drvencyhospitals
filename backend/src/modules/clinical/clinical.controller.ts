import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { SupabaseService } from "../../common/supabase.service";
import { Roles, RolesGuard } from "../../common/roles.guard";

@Controller("clinical")
@UseGuards(RolesGuard)
export class ClinicalController {
  constructor(private readonly db: SupabaseService) {}

  // Immutable EMR: Finalised records cannot be overwritten; amendments create a new version
  @Post("emr/amend")
  @Roles("super_admin", "hospital_administrator", "veterinary_doctor", "surgeon")
  async createEmrAmendment(@Body() body: { parent_record_id: string; amendment_reason: string; diagnosis: string; treatment_notes: string; pet_id: string }) {
    if (!this.db.admin) return { ok: false };
    const { data: prev } = await this.db.admin
      .from("medical_records")
      .select("record_version, chief_complaint")
      .eq("id", body.parent_record_id)
      .single();

    const { data, error } = await this.db.admin
      .from("medical_records")
      .insert({
        pet_id: body.pet_id,
        parent_record_id: body.parent_record_id,
        record_version: (prev?.record_version ?? 1) + 1,
        chief_complaint: prev?.chief_complaint ?? "Amendment",
        diagnosis: body.diagnosis,
        treatment_notes: body.treatment_notes,
        amendment_reason: body.amendment_reason,
      })
      .select("*")
      .single();

    return error ? { ok: false, error: error.message } : { ok: true, record: data };
  }

  // 8-Step Diagnostics Workflow
  @Get("diagnostics/requests")
  @Roles("super_admin", "hospital_administrator", "veterinary_doctor", "surgeon", "lab_technician", "veterinary_nurse")
  async listDiagnosticRequests() {
    if (!this.db.admin) return { requests: [] };
    const { data } = await this.db.admin
      .from("diagnostic_requests")
      .select("*, pets(name, patient_code)")
      .order("requested_at", { ascending: false });
    return { requests: data ?? [] };
  }

  @Patch("diagnostics/requests/:id")
  @Roles("super_admin", "hospital_administrator", "veterinary_doctor", "surgeon", "lab_technician")
  async advanceDiagnosticStatus(
    @Param("id") id: string,
    @Body() body: { status: string; result_summary?: string; report_file_url?: string; is_approved_for_parent?: boolean }
  ) {
    if (!this.db.admin) return { ok: false };
    const { data, error } = await this.db.admin
      .from("diagnostic_requests")
      .update({
        ...body,
        approved_at: body.status === "approved" ? new Date().toISOString() : undefined,
      })
      .eq("id", id)
      .select("*")
      .single();
    return error ? { ok: false, error: error.message } : { ok: true, request: data };
  }

  // Surgery Management
  @Get("surgeries")
  @Roles("super_admin", "hospital_administrator", "veterinary_doctor", "surgeon", "veterinary_nurse")
  async listSurgeries() {
    if (!this.db.admin) return { surgeries: [] };
    const { data } = await this.db.admin
      .from("surgeries")
      .select("*, pets(name, patient_code), doctors(name)")
      .order("scheduled_at", { ascending: false });
    return { surgeries: data ?? [] };
  }

  // Visual Inpatient & Ward Board
  @Get("wards")
  @Roles("super_admin", "hospital_administrator", "veterinary_doctor", "surgeon", "veterinary_nurse", "receptionist")
  async getWardBoard() {
    if (!this.db.admin) return { cages: [] };
    const { data } = await this.db.admin
      .from("wards_cages")
      .select("*, hospitalisations(*, pets(name, patient_code))")
      .order("cage_code");
    return { cages: data ?? [] };
  }
}
