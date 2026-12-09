import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { SupabaseService } from "../../common/supabase.service";
import { Roles, RolesGuard } from "../../common/roles.guard";

@Controller("operations")
@UseGuards(RolesGuard)
export class OperationsController {
  constructor(private readonly db: SupabaseService) {}

  @Get("pharmacy/inventory")
  @Roles("super_admin", "hospital_administrator", "hospital_manager", "pharmacist", "veterinary_doctor")
  async getInventory() {
    if (!this.db.admin) return { items: [], lowStock: [], expiringSoon: [] };
    const { data } = await this.db.admin.from("inventory_items").select("*").order("name");
    const items = data ?? [];
    const lowStock = items.filter((i) => Number(i.stock_qty) <= Number(i.reorder_level));
    const in30Days = new Date(Date.now() + 30 * 86400_000).toISOString().split("T")[0];
    const expiringSoon = items.filter((i) => i.expiry_date && i.expiry_date <= in30Days);
    return { items, lowStock, expiringSoon };
  }

  @Post("pharmacy/issue")
  @Roles("super_admin", "hospital_administrator", "pharmacist", "veterinary_doctor")
  async issueStock(@Body() body: { item_id: string; quantity: number; pet_id?: string; notes?: string }) {
    if (!this.db.admin) return { ok: false };
    const { data: item } = await this.db.admin
      .from("inventory_items")
      .select("stock_qty")
      .eq("id", body.item_id)
      .single();

    if (!item || Number(item.stock_qty) < body.quantity) {
      return { ok: false, error: "Insufficient stock" };
    }

    await this.db.admin
      .from("inventory_items")
      .update({ stock_qty: Number(item.stock_qty) - body.quantity })
      .eq("id", body.item_id);

    await this.db.admin.from("stock_movements").insert({
      item_id: body.item_id,
      movement_type: "issue_to_patient",
      quantity: body.quantity,
      pet_id: body.pet_id ?? null,
      notes: body.notes ?? "",
    });

    return { ok: true };
  }

  @Get("billing/summary")
  @Roles("super_admin", "hospital_administrator", "hospital_manager", "accountant")
  async getBillingSummary() {
    if (!this.db.admin) return { invoices: [], payments: [], taxSettings: [] };
    const [inv, pay, tax] = await Promise.all([
      this.db.admin.from("invoices").select("*").order("issued_at", { ascending: false }).limit(50),
      this.db.admin.from("payments").select("*").order("created_at", { ascending: false }).limit(50),
      this.db.admin.from("tax_settings").select("*"),
    ]);
    return {
      invoices: inv.data ?? [],
      payments: pay.data ?? [],
      taxSettings: tax.data ?? [],
    };
  }
}
