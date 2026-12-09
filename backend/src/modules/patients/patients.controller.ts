import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common";
import { SupabaseService } from "../../common/supabase.service";
import { Roles, RolesGuard } from "../../common/roles.guard";

@Controller("patients")
@UseGuards(RolesGuard)
export class PatientsController {
  constructor(private readonly db: SupabaseService) {}

  @Get("search")
  @Roles(
    "super_admin",
    "hospital_administrator",
    "hospital_manager",
    "veterinary_doctor",
    "surgeon",
    "receptionist",
    "veterinary_nurse"
  )
  async search(@Query("q") q = "") {
    if (!this.db.admin) return { patients: [] };
    const term = q.trim();
    const query = this.db.admin
      .from("pets")
      .select("*, profiles:owner_id(customer_code, full_name, phone, email)")
      .limit(50);

    const { data, error } = term
      ? await query.or(`name.ilike.%${term}%,patient_code.ilike.%${term}%`)
      : await query.order("created_at", { ascending: false });

    if (error) return { error: error.message, patients: [] };
    return { patients: data ?? [] };
  }

  @Post("register")
  @Roles(
    "super_admin",
    "hospital_administrator",
    "hospital_manager",
    "receptionist",
    "veterinary_doctor"
  )
  async registerPatient(@Body() body: Record<string, unknown>) {
    if (!this.db.admin) return { ok: false, error: "DB not configured" };
    const { data, error } = await this.db.admin
      .from("pets")
      .insert(body)
      .select("*")
      .single();
    return error ? { ok: false, error: error.message } : { ok: true, patient: data };
  }
}
