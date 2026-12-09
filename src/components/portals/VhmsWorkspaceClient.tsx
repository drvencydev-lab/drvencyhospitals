"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  BedDouble,
  Download,
  Microscope,
  Package,
  Receipt,
  Scissors,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type VhmsTab =
  | "patients"
  | "diagnostics"
  | "surgery"
  | "wards"
  | "pharmacy"
  | "billing"
  | "analytics";

export interface VhmsInitialData {
  staffName: string;
  staffRole: string;
  patients: Array<{
    id: string;
    patient_code: string;
    name: string;
    species: string;
    breed: string;
    allergies: string;
    profiles?: { full_name: string; phone: string; customer_code: string } | null;
  }>;
  testCatalogue: Array<{
    id: string;
    code: string;
    name: string;
    category: string;
    price: number;
  }>;
  diagnosticRequests: Array<{
    id: string;
    request_code: string;
    test_name: string;
    status: string;
    result_summary: string;
    pets?: { name: string; patient_code: string } | null;
  }>;
  surgeries: Array<{
    id: string;
    surgery_code: string;
    surgery_type: string;
    procedure_name: string;
    status: string;
    consent_signed: boolean;
    pets?: { name: string; patient_code: string } | null;
  }>;
  wards: Array<{
    id: string;
    ward_name: string;
    cage_code: string;
    ward_type: string;
    status: string;
  }>;
  inventory: Array<{
    id: string;
    sku: string;
    name: string;
    category: string;
    batch_number: string;
    expiry_date: string | null;
    stock_qty: number;
    reorder_level: number;
    selling_price: number;
  }>;
  invoices: Array<{
    id: string;
    invoice_number: string;
    total_amount: number;
    paid_amount: number;
    balance_due: number;
    payment_status: string;
  }>;
  kpis: {
    totalPatients: number;
    todayAppointments: number;
    emergencyCases: number;
    totalSurgeries: number;
    totalDiagnostics: number;
    occupiedCages: number;
    totalCages: number;
    totalRevenue: number;
    totalCollected: number;
    totalOutstanding: number;
    inventoryValue: number;
    expiringCount: number;
  };
}

export function VhmsWorkspaceClient({ data }: { data: VhmsInitialData }) {
  const router = useRouter();
  const [tab, setTab] = useState<VhmsTab>("patients");
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");
  const [newSku, setNewSku] = useState({
    sku: "",
    name: "",
    category: "medicine",
    batch_number: "",
    expiry_date: "",
    stock_qty: 20,
    selling_price: 0,
  });

  const callVhms = async (action: string, payload: Record<string, unknown>, okText: string) => {
    setMsg("");
    const res = await fetch("/api/vhms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, payload }),
    });
    const out = await res.json();
    if (!res.ok) {
      setMsg(`Error: ${out.error}`);
      return;
    }
    setMsg(okText);
    router.refresh();
  };

  const filteredPatients = data.patients.filter((p) => {
    const q = search.toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.patient_code || "").toLowerCase().includes(q) ||
      (p.profiles?.full_name || "").toLowerCase().includes(q) ||
      (p.profiles?.phone || "").includes(q)
    );
  });

  const exportCsv = () => {
    const rows = [
      ["KPI", "Value"],
      ["Total Patients", String(data.kpis.totalPatients)],
      ["Surgeries", String(data.kpis.totalSurgeries)],
      ["Diagnostic Requests", String(data.kpis.totalDiagnostics)],
      ["Ward Occupancy", `${data.kpis.occupiedCages}/${data.kpis.totalCages}`],
      ["Total Revenue (INR)", String(data.kpis.totalRevenue)],
      ["Collected (INR)", String(data.kpis.totalCollected)],
      ["Outstanding (INR)", String(data.kpis.totalOutstanding)],
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dr-venkys-vhms-kpis-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: VhmsTab; label: string; icon: typeof Activity }[] = [
    { id: "patients", label: "Patients & EMR", icon: Search },
    { id: "diagnostics", label: "Diagnostics & Lab", icon: Microscope },
    { id: "surgery", label: "Surgery & OT", icon: Scissors },
    { id: "wards", label: "Inpatient Wards", icon: BedDouble },
    { id: "pharmacy", label: "Pharmacy & Stock", icon: Package },
    { id: "billing", label: "Billing & Accounts", icon: Receipt },
    { id: "analytics", label: "Management KPIs", icon: BarChart3 },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge variant="blue" className="mb-1.5">
            Veterinary Hospital Management System (VHMS)
          </Badge>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Clinical Operations &amp; Practice Software
          </h1>
          <p className="text-xs text-slate-500">
            Signed in as {data.staffName} · Role:{" "}
            <strong className="uppercase">{data.staffRole}</strong>
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={exportCsv}>
            <Download className="h-4 w-4" />
            Export KPIs CSV
          </Button>
        </div>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-[#117A00]">
          {msg}
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                tab === t.id
                  ? "bg-[#0077C8] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* PATIENTS & EMR */}
      {tab === "patients" && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Patient ID (PAT-...), Pet Name, Owner Name, or Mobile..."
              className="w-full max-w-lg rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPatients.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#0077C8]">
                    {p.patient_code || "PAT-PENDING"}
                  </span>
                  <Badge variant="emerald">{p.species.toUpperCase()}</Badge>
                </div>
                <h2 className="text-lg font-bold text-slate-900">{p.name}</h2>
                <p className="text-xs text-slate-600">
                  Breed: {p.breed || "N/A"} · Allergies:{" "}
                  {p.allergies || "None recorded"}
                </p>
                {p.profiles && (
                  <p className="text-xs text-slate-500 border-t border-slate-100 pt-2">
                    Parent: {p.profiles.full_name} ({p.profiles.customer_code}) ·{" "}
                    {p.profiles.phone}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DIAGNOSTICS & LAB */}
      {tab === "diagnostics" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Hospital Diagnostic Test Catalogue
            </h2>
            {data.testCatalogue.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm"
              >
                <div>
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">
                    {t.code} · {t.category}
                  </p>
                </div>
                <span className="font-mono font-bold text-slate-800">
                  ₹{Number(t.price).toFixed(0)}
                </span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Active Lab &amp; Imaging Requests ({data.diagnosticRequests.length})
            </h2>
            {data.diagnosticRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-100 p-4"
              >
                <div>
                  <p className="font-bold text-sm text-slate-900">
                    {req.request_code} · {req.test_name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Patient: {req.pets?.name} ({req.pets?.patient_code})
                  </p>
                </div>
                <select
                  value={req.status}
                  onChange={(e) =>
                    callVhms(
                      "advance_diagnostic",
                      { id: req.id, status: e.target.value },
                      `Updated ${req.request_code} to ${e.target.value}`
                    )
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="requested">1. requested</option>
                  <option value="sample_collected">2. sample_collected</option>
                  <option value="processing">3. processing</option>
                  <option value="results_entered">4. results_entered</option>
                  <option value="doctor_reviewed">5. doctor_reviewed</option>
                  <option value="approved">6. approved (parent visible)</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SURGERY & OT */}
      {tab === "surgery" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Orthopaedic &amp; Soft Tissue Surgery Schedule ({data.surgeries.length})
          </h2>
          {data.surgeries.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <div>
                <p className="font-bold text-sm text-slate-900">
                  {s.surgery_code} · {s.procedure_name} ({s.surgery_type})
                </p>
                <p className="text-xs text-slate-500">
                  Patient: {s.pets?.name} · Consent:{" "}
                  {s.consent_signed ? "Signed" : "Pending"}
                </p>
              </div>
              <Badge variant="blue">{s.status.toUpperCase()}</Badge>
            </div>
          ))}
        </div>
      )}

      {/* VISUAL INPATIENT WARD BOARD */}
      {tab === "wards" && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Visual Hospitalisation &amp; Ward Occupancy Board
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.wards.map((w) => (
              <div
                key={w.id}
                className={`rounded-2xl border p-5 space-y-3 ${
                  w.status === "occupied"
                    ? "border-orange-200 bg-orange-50/50"
                    : "border-emerald-200 bg-emerald-50/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-extrabold text-slate-900">
                    {w.cage_code}
                  </span>
                  <Badge
                    variant={w.status === "occupied" ? "orange" : "emerald"}
                  >
                    {w.status.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  {w.ward_name}
                </p>
                <p className="text-xs text-slate-500 uppercase">
                  Type: {w.ward_type.replace("_", " ")}
                </p>
                <select
                  value={w.status}
                  onChange={(e) =>
                    callVhms(
                      "update_ward_cage",
                      { id: w.id, status: e.target.value },
                      `Cage ${w.cage_code} marked ${e.target.value}.`
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold"
                >
                  <option value="available">available</option>
                  <option value="occupied">occupied</option>
                  <option value="cleaning">cleaning</option>
                  <option value="maintenance">maintenance</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHARMACY & INVENTORY */}
      {tab === "pharmacy" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Add Medicine / Consumable Batch
            </h2>
            <input
              placeholder="SKU (e.g. MED-AMOX-250)"
              value={newSku.sku}
              onChange={(e) => setNewSku({ ...newSku, sku: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              placeholder="Medicine Name"
              value={newSku.name}
              onChange={(e) => setNewSku({ ...newSku, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Batch #"
                value={newSku.batch_number}
                onChange={(e) =>
                  setNewSku({ ...newSku, batch_number: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="date"
                value={newSku.expiry_date}
                onChange={(e) =>
                  setNewSku({ ...newSku, expiry_date: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <Button
              size="sm"
              onClick={() =>
                callVhms("add_inventory_item", newSku, "Inventory batch added!")
              }
            >
              Add to Pharmacy Stock
            </Button>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
            <h2 className="text-base font-bold text-slate-900">
              Hospital Inventory ({data.inventory.length})
            </h2>
            {data.inventory.map((item) => {
              const isLow = Number(item.stock_qty) <= Number(item.reorder_level);
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5 text-sm"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {item.name} ({item.sku})
                    </p>
                    <p className="text-xs text-slate-500">
                      Batch: {item.batch_number || "N/A"} · Exp:{" "}
                      {item.expiry_date || "N/A"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={isLow ? "orange" : "emerald"}>
                      Qty: {item.stock_qty}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* BILLING & ACCOUNTS */}
      {tab === "billing" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Hospital Invoices &amp; Collections ({data.invoices.length})
          </h2>
          {data.invoices.map((inv) => (
            <div
              key={inv.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm"
            >
              <div>
                <p className="font-mono font-bold text-slate-900">
                  {inv.invoice_number}
                </p>
                <p className="text-xs text-slate-500">
                  Paid: ₹{Number(inv.paid_amount).toFixed(2)} · Balance: ₹
                  {Number(inv.balance_due).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold">
                  ₹{Number(inv.total_amount).toFixed(2)}
                </span>
                <Badge
                  variant={inv.payment_status === "paid" ? "emerald" : "orange"}
                >
                  {inv.payment_status.toUpperCase()}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MANAGEMENT ANALYTICS & KPIs */}
      {tab === "analytics" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Registered Patients", val: data.kpis.totalPatients },
            { label: "Scheduled / Active Appointments", val: data.kpis.todayAppointments },
            { label: "Emergency Cases", val: data.kpis.emergencyCases },
            { label: "Surgeries Recorded", val: data.kpis.totalSurgeries },
            { label: "Diagnostic Requests", val: data.kpis.totalDiagnostics },
            {
              label: "Ward Occupancy",
              val: `${data.kpis.occupiedCages} / ${data.kpis.totalCages}`,
            },
            {
              label: "Total Billed Revenue",
              val: `₹${data.kpis.totalRevenue.toFixed(0)}`,
            },
            {
              label: "Outstanding Balances",
              val: `₹${data.kpis.totalOutstanding.toFixed(0)}`,
            },
          ].map((k) => (
            <div
              key={k.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold text-slate-500">{k.label}</p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">
                {k.val}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
