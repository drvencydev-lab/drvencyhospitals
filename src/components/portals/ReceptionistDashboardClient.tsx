"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Banknote,
  BellRing,
  CalendarPlus,
  CheckCircle,
  ClipboardPlus,
  CreditCard,
  LogOut,
  MessageCircle,
  Plus,
  Printer,
  Receipt,
  Syringe,
  Trash2,
  UserCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface AppointmentRow {
  id: string;
  appointment_code: string;
  parent_name: string;
  parent_phone: string;
  pet_name: string;
  pet_type: string;
  preferred_date: string;
  preferred_time: string;
  status: string;
}

interface DueVaccinationRow {
  id: string;
  pet_id: string;
  pet_name: string;
  vaccine_name: string;
  administered_date: string;
  next_due_date: string;
  reminder_sent: boolean;
  parent_name: string;
  parent_phone: string;
  parent_email: string;
}

interface InvoiceRow {
  id: string;
  invoice_number: string;
  pet_name: string;
  total_amount: number;
  payment_status: string;
  payment_method: string;
  payment_reference: string;
  issued_at: string;
}

const POS_PRESETS = [
  { name: "OP Consultation", price: 500 },
  { name: "Vaccination", price: 800 },
  { name: "Digital X-Ray", price: 1200 },
  { name: "Ultrasound Scan", price: 1800 },
  { name: "Blood Panel", price: 950 },
  { name: "Pet Grooming", price: 1000 },
];

type ReceptionTab = "checkin" | "op_visit" | "pos" | "reminders";

export function ReceptionistDashboardClient({
  staffName,
  appointments: initialAppointments,
  enquiries,
  pets = [],
  dueVaccinations: initialDueVaccinations = [],
  invoices: initialInvoices = [],
}: {
  staffName: string;
  appointments: AppointmentRow[];
  enquiries: Array<{
    id: string;
    name: string;
    phone: string;
    message: string;
    enquiry_type: string;
    status: string;
  }>;
  pets?: Array<{
    id: string;
    name: string;
    species: string;
    breed: string;
    owner_name: string;
    owner_phone: string;
    owner_email: string;
  }>;
  dueVaccinations?: DueVaccinationRow[];
  invoices?: InvoiceRow[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ReceptionTab>("checkin");
  const [appointments, setAppointments] =
    useState<AppointmentRow[]>(initialAppointments);
  const [dueVaccinations, setDueVaccinations] = useState<DueVaccinationRow[]>(
    initialDueVaccinations
  );

  const [walkIn, setWalkIn] = useState({
    parent_name: "",
    parent_phone: "",
    pet_name: "",
    pet_type: "dog",
    reason: "",
    preferred_date: new Date().toISOString().split("T")[0],
    preferred_time: "Walk-In Now",
  });
  const [feedback, setFeedback] = useState("");

  const [visitForm, setVisitForm] = useState({
    pet_id: pets[0]?.id || "",
    owner_email: "",
    owner_phone: "",
    pet_name: "",
    species: "dog",
    chief_complaint: "",
    weight_kg: "",
    temperature: "",
    diagnosis: "",
    treatment_notes: "",
    follow_up_date: "",
    follow_up_instructions: "",
    vaccine_name: "",
    next_due_date: "",
  });
  const [visitMsg, setVisitMsg] = useState("");
  const [visitSubmitting, setVisitSubmitting] = useState(false);
  const [remindingId, setRemindingId] = useState<string | null>(null);

  const [invoices, setInvoices] = useState<InvoiceRow[]>(initialInvoices);
  const [posPetId, setPosPetId] = useState(pets[0]?.id || "");
  const [posItems, setPosItems] = useState<
    Array<{ name: string; qty: number; price: number }>
  >([{ name: "OP Consultation", qty: 1, price: 500 }]);
  const [customItem, setCustomItem] = useState({ name: "", price: "" });
  const [posDiscount, setPosDiscount] = useState("0");
  const [posMethod, setPosMethod] = useState<"cash" | "online">("cash");
  const [posStatus, setPosStatus] = useState<"paid" | "pending">("paid");
  const [posRef, setPosRef] = useState("");
  const [posMsg, setPosMsg] = useState("");
  const [posSubmitting, setPosSubmitting] = useState(false);

  const posSubtotal = posItems.reduce((s, it) => s + it.qty * it.price, 0);
  const posTotal = Math.max(0, posSubtotal - (Number(posDiscount) || 0));

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    window.location.assign("/login");
  };

  const handleWalkInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(walkIn),
    });
    if (res.ok) {
      const json = await res.json();
      setFeedback("Walk-in appointment registered!");
      if (json.appointment) {
        setAppointments((prev) => [json.appointment, ...prev]);
      }
      setWalkIn({
        ...walkIn,
        parent_name: "",
        parent_phone: "",
        pet_name: "",
        reason: "",
      });
      router.refresh();
    }
  };

  const updateStatus = async (id: string, status: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  };

  const handleLogVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVisitSubmitting(true);
    setVisitMsg("");
    const res = await fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(visitForm),
    });
    const data = await res.json();
    setVisitSubmitting(false);
    if (res.ok) {
      setVisitMsg(
        "OP visit & vaccination logged! Patient Pet Book and Doctor Queue updated."
      );
      setVisitForm({
        ...visitForm,
        pet_name: "",
        chief_complaint: "",
        weight_kg: "",
        temperature: "",
        diagnosis: "",
        treatment_notes: "",
        follow_up_date: "",
        follow_up_instructions: "",
        vaccine_name: "",
        next_due_date: "",
      });
      router.refresh();
    } else {
      setVisitMsg(data.error || "Unable to log OP visit.");
    }
  };

  const handleSendReminder = async (vac: DueVaccinationRow) => {
    setRemindingId(vac.id);
    const res = await fetch("/api/reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "vaccination",
        record_id: vac.id,
        pet_name: vac.pet_name,
        parent_name: vac.parent_name,
        parent_phone: vac.parent_phone,
        parent_email: vac.parent_email,
        due_date: vac.next_due_date,
        detail: `${vac.vaccine_name} Booster`,
      }),
    });
    setRemindingId(null);
    if (res.ok) {
      setDueVaccinations((prev) =>
        prev.map((item) =>
          item.id === vac.id ? { ...item, reminder_sent: true } : item
        )
      );
    }
  };

  const addPosItem = (name: string, price: number) => {
    if (!name.trim() || price <= 0) return;
    setPosItems((prev) => {
      const idx = prev.findIndex((p) => p.name === name);
      if (idx >= 0) {
        return prev.map((p, i) => (i === idx ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { name, qty: 1, price }];
    });
  };

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (posItems.length === 0) return;
    setPosSubmitting(true);
    setPosMsg("");
    const res = await fetch("/api/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pet_id: posPetId || null,
        items: posItems,
        discount_amount: Number(posDiscount) || 0,
        payment_method: posMethod,
        payment_status: posStatus,
        payment_reference: posRef,
      }),
    });
    const json = await res.json();
    setPosSubmitting(false);
    if (res.ok && json.invoice) {
      const petName = pets.find((p) => p.id === posPetId)?.name || "Walk-In";
      setInvoices((prev) => [
        {
          id: json.invoice.id,
          invoice_number: json.invoice.invoice_number,
          pet_name: petName,
          total_amount: Number(json.invoice.total_amount),
          payment_status: json.invoice.payment_status,
          payment_method: json.invoice.payment_method,
          payment_reference: json.invoice.payment_reference || "",
          issued_at: json.invoice.issued_at,
        },
        ...prev,
      ]);
      setPosMsg(
        `Invoice ${json.invoice.invoice_number} issued (₹${json.invoice.total_amount}) via ${posMethod.toUpperCase()}!`
      );
      setPosRef("");
      router.refresh();
    } else {
      setPosMsg(json.error || "Unable to create invoice.");
    }
  };

  const handleMarkInvoicePaid = async (
    id: string,
    method: "cash" | "online"
  ) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === id
          ? { ...inv, payment_status: "paid", payment_method: method }
          : inv
      )
    );
    await fetch("/api/invoices", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        payment_status: "paid",
        payment_method: method,
      }),
    });
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-32 md:pb-10 sm:px-6 space-y-5">
      {/* ERP Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div>
          <Badge variant="emerald" className="mb-1">
            Front Desk &amp; Receptionist ERP
          </Badge>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Receptionist Desk — {staffName}
          </h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="whitespace-nowrap shrink-0"
          onClick={handleSignOut}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            label: "Appointments",
            value: appointments.length,
            tab: "checkin" as ReceptionTab,
            accent: "text-[#0077C8]",
          },
          {
            label: "Registered Pets",
            value: pets.length,
            tab: "op_visit" as ReceptionTab,
            accent: "text-[#169A00]",
          },
          {
            label: "POS Invoices",
            value: invoices.length,
            tab: "pos" as ReceptionTab,
            accent: "text-slate-900",
          },
          {
            label: "Due Vaccines",
            value: dueVaccinations.length,
            tab: "reminders" as ReceptionTab,
            accent: "text-[#F97316]",
          },
        ].map((kpi) => (
          <button
            key={kpi.label}
            type="button"
            onClick={() => setActiveTab(kpi.tab)}
            className={`rounded-2xl border bg-white p-4 text-left transition-all cursor-pointer ${
              activeTab === kpi.tab
                ? "border-[#0077C8] ring-1 ring-[#0077C8]/20 shadow-sm"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-semibold text-slate-500">{kpi.label}</p>
            <p className={`mt-1 text-2xl font-extrabold ${kpi.accent}`}>
              {kpi.value}
            </p>
          </button>
        ))}
      </div>

      {/* Workspace Navigation Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 border-b border-slate-200">
        {[
          { id: "checkin" as ReceptionTab, label: "Check-Ins & Walk-Ins", icon: UserCheck },
          { id: "op_visit" as ReceptionTab, label: "OP Visit & Pet Book Log", icon: ClipboardPlus },
          { id: "pos" as ReceptionTab, label: "POS Billing & Invoices", icon: Receipt },
          { id: "reminders" as ReceptionTab, label: "Reminders & Enquiries", icon: BellRing },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                active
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

      {/* TAB 1: CHECK-INS & WALK-INS */}
      {activeTab === "checkin" && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarPlus className="h-4 w-4 text-[#169A00]" />
              Register Walk-In / Phone Visit
            </h2>
            <form onSubmit={handleWalkInSubmit} className="space-y-3">
              <input
                required
                placeholder="Pet Parent Name"
                value={walkIn.parent_name}
                onChange={(e) =>
                  setWalkIn({ ...walkIn, parent_name: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Phone Number"
                value={walkIn.parent_phone}
                onChange={(e) =>
                  setWalkIn({ ...walkIn, parent_phone: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  required
                  placeholder="Pet Name"
                  value={walkIn.pet_name}
                  onChange={(e) =>
                    setWalkIn({ ...walkIn, pet_name: e.target.value })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <select
                  value={walkIn.pet_type}
                  onChange={(e) =>
                    setWalkIn({ ...walkIn, pet_type: e.target.value })
                  }
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <input
                required
                placeholder="Reason / Symptoms"
                value={walkIn.reason}
                onChange={(e) => setWalkIn({ ...walkIn, reason: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              {feedback && (
                <p className="text-xs font-medium text-[#169A00]">{feedback}</p>
              )}
              <Button type="submit" className="w-full">
                Register &amp; Check In
              </Button>
            </form>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-[#0077C8]" />
              Appointment Check-Ins ({appointments.length})
            </h2>
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {appointments.map((a) => {
                const isCheckedIn = a.status === "checked_in";
                return (
                  <div
                    key={a.id}
                    className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {a.pet_name} ({a.parent_name} · {a.parent_phone})
                      </p>
                      <p className="text-xs text-slate-500">
                        {a.appointment_code} · {a.preferred_date}{" "}
                        {a.preferred_time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant={isCheckedIn ? "emerald" : "blue"}>
                        {a.status.toUpperCase()}
                      </Badge>
                      <Button
                        size="sm"
                        variant={isCheckedIn ? "outline" : "primary"}
                        disabled={isCheckedIn}
                        onClick={() => updateStatus(a.id, "checked_in")}
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                        {isCheckedIn ? "Checked In" : "Check In"}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: OP VISIT & PET BOOK LOG */}
      {activeTab === "op_visit" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
            <ClipboardPlus className="h-4 w-4 text-[#0077C8]" />
            Log OP Visit &amp; Vaccination (Auto-Syncs to Pet Book &amp; Doctor Queue)
          </h2>
          <form onSubmit={handleLogVisit} className="grid gap-4 lg:grid-cols-12 text-sm">
            <div className="lg:col-span-6 space-y-3">
              <select
                value={visitForm.pet_id}
                onChange={(e) =>
                  setVisitForm({ ...visitForm, pet_id: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2"
              >
                <option value="">+ Register New Pet Below</option>
                {pets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.species}) — {p.owner_name || p.owner_phone}
                  </option>
                ))}
              </select>

              {!visitForm.pet_id && (
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3">
                  <input
                    required
                    placeholder="Pet Name"
                    value={visitForm.pet_name}
                    onChange={(e) =>
                      setVisitForm({ ...visitForm, pet_name: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <select
                    value={visitForm.species}
                    onChange={(e) =>
                      setVisitForm({ ...visitForm, species: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                  </select>
                  <input
                    placeholder="Parent Email (links Portal)"
                    value={visitForm.owner_email}
                    onChange={(e) =>
                      setVisitForm({ ...visitForm, owner_email: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs col-span-2"
                  />
                </div>
              )}

              <input
                required
                placeholder="Chief Complaint / OP Visit Reason"
                value={visitForm.chief_complaint}
                onChange={(e) =>
                  setVisitForm({ ...visitForm, chief_complaint: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  placeholder="Weight (kg)"
                  value={visitForm.weight_kg}
                  onChange={(e) =>
                    setVisitForm({ ...visitForm, weight_kg: e.target.value })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
                <input
                  placeholder="Temp (e.g. 101.5°F)"
                  value={visitForm.temperature}
                  onChange={(e) =>
                    setVisitForm({ ...visitForm, temperature: e.target.value })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Diagnosis / Treatment Given"
                value={visitForm.treatment_notes}
                onChange={(e) =>
                  setVisitForm({ ...visitForm, treatment_notes: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Next Visit Date
                  </label>
                  <input
                    type="date"
                    value={visitForm.follow_up_date}
                    onChange={(e) =>
                      setVisitForm({
                        ...visitForm,
                        follow_up_date: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Follow-Up Note
                  </label>
                  <input
                    placeholder="e.g. Suture check"
                    value={visitForm.follow_up_instructions}
                    onChange={(e) =>
                      setVisitForm({
                        ...visitForm,
                        follow_up_instructions: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5">
                <p className="text-xs font-bold text-[#117A00] flex items-center gap-1.5">
                  <Syringe className="h-3.5 w-3.5" />
                  Optional: Vaccination Given Today
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="Vaccine (e.g. Rabies / DHPPi)"
                    value={visitForm.vaccine_name}
                    onChange={(e) =>
                      setVisitForm({
                        ...visitForm,
                        vaccine_name: e.target.value,
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs"
                  />
                  <input
                    type="date"
                    title="Next Vaccination Due Date"
                    value={visitForm.next_due_date}
                    onChange={(e) =>
                      setVisitForm({
                        ...visitForm,
                        next_due_date: e.target.value,
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs"
                  />
                </div>
              </div>

              {visitMsg && (
                <p className="text-xs font-semibold text-[#169A00]">
                  {visitMsg}
                </p>
              )}
              <Button
                type="submit"
                variant="secondary"
                className="w-full"
                disabled={visitSubmitting}
              >
                {visitSubmitting ? "Saving..." : "Save OP Visit & Sync Pet Book"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: POS BILLING & INVOICES */}
      {activeTab === "pos" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Receipt className="h-5 w-5 text-[#169A00]" />
                POS Billing &amp; Invoice Counter (Cash / Store Online UPI &amp; Card)
              </h2>
            </div>
            <Button size="sm" variant="outline" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              Print Counter Receipt
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <form onSubmit={handleCreateInvoice} className="lg:col-span-7 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Select Pet / Pet Parent
                  </label>
                  <select
                    value={posPetId}
                    onChange={(e) => setPosPetId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  >
                    <option value="">Walk-In Counter Customer</option>
                    {pets.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.species}) — {p.owner_name || p.owner_phone}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Discount (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={posDiscount}
                    onChange={(e) => setPosDiscount(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Quick-Add Hospital Services
                </p>
                <div className="flex flex-wrap gap-2">
                  {POS_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => addPosItem(preset.name, preset.price)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-[#0077C8] hover:bg-[#EFF6FF] cursor-pointer"
                    >
                      <Plus className="h-3 w-3 text-[#169A00]" />
                      {preset.name} (₹{preset.price})
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <input
                  placeholder="Custom item / medicine name"
                  value={customItem.name}
                  onChange={(e) =>
                    setCustomItem({ ...customItem, name: e.target.value })
                  }
                  className="flex-1 min-w-[160px] rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  placeholder="Price (₹)"
                  value={customItem.price}
                  onChange={(e) =>
                    setCustomItem({ ...customItem, price: e.target.value })
                  }
                  className="w-28 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    addPosItem(customItem.name, Number(customItem.price));
                    setCustomItem({ name: "", price: "" });
                  }}
                >
                  Add Item
                </Button>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                {posItems.length === 0 ? (
                  <p className="text-xs text-slate-500">No items added yet.</p>
                ) : (
                  posItems.map((it, idx) => (
                    <div
                      key={`${it.name}-${idx}`}
                      className="flex items-center justify-between gap-2 text-xs bg-white rounded-lg px-3 py-2 border border-slate-100"
                    >
                      <span className="font-semibold text-slate-900">
                        {it.name} × {it.qty}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-slate-800">
                          ₹{it.qty * it.price}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPosItems((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Remove ${it.name}`}
                          className="text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
                <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                  <span>Total Payable</span>
                  <span className="font-mono text-lg text-[#169A00]">
                    ₹{posTotal}
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setPosMethod("cash")}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold cursor-pointer ${
                    posMethod === "cash"
                      ? "border-[#169A00] bg-emerald-50 text-[#117A00]"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <Banknote className="h-4 w-4" />
                  Cash at Desk
                </button>
                <button
                  type="button"
                  onClick={() => setPosMethod("online")}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold cursor-pointer ${
                    posMethod === "online"
                      ? "border-[#0077C8] bg-[#EFF6FF] text-[#005A99]"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  Online (GPay / UPI / Card)
                </button>
                <select
                  value={posStatus}
                  onChange={(e) =>
                    setPosStatus(e.target.value as "paid" | "pending")
                  }
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value="paid">Mark Paid Now</option>
                  <option value="pending">Save as Pending</option>
                </select>
              </div>

              {posMethod === "online" && (
                <input
                  placeholder="Optional UPI / GPay / Card Reference Number"
                  value={posRef}
                  onChange={(e) => setPosRef(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              )}

              {posMsg && (
                <p className="text-xs font-semibold text-[#169A00]">{posMsg}</p>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={posSubmitting || posItems.length === 0}
              >
                {posSubmitting
                  ? "Issuing Invoice..."
                  : `Generate Invoice & ${
                      posStatus === "paid" ? `Collect ₹${posTotal}` : "Save Pending"
                    }`}
              </Button>
            </form>

            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Recent POS Invoices ({invoices.length})
              </h3>
              {invoices.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No invoices issued yet. Use the POS counter to create a bill.
                </p>
              ) : (
                <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {invoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="font-mono font-bold text-[#0077C8]">
                            {inv.invoice_number}
                          </span>{" "}
                          <span className="font-semibold text-slate-900">
                            · {inv.pet_name}
                          </span>
                        </div>
                        <span className="font-mono text-sm font-extrabold text-slate-900">
                          ₹{inv.total_amount}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <Badge
                            variant={
                              inv.payment_status === "paid" ? "emerald" : "orange"
                            }
                          >
                            {inv.payment_status.toUpperCase()}
                          </Badge>
                          <Badge variant="slate">
                            {inv.payment_method.toUpperCase()}
                          </Badge>
                        </div>
                        {inv.payment_status !== "paid" && (
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleMarkInvoicePaid(inv.id, "cash")}
                              className="rounded-lg bg-[#169A00] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#117A00] cursor-pointer"
                            >
                              Paid Cash
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMarkInvoicePaid(inv.id, "online")}
                              className="rounded-lg bg-[#0077C8] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#005A99] cursor-pointer"
                            >
                              Paid Online
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: VACCINATION REMINDERS & ENQUIRIES */}
      {activeTab === "reminders" && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-orange-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BellRing className="h-4 w-4 text-[#F97316]" />
              Vaccination Due &amp; Reminder Queue ({dueVaccinations.length})
            </h2>
            {dueVaccinations.length === 0 ? (
              <p className="text-xs text-slate-500">
                No upcoming vaccination boosters due.
              </p>
            ) : (
              <div className="space-y-2.5">
                {dueVaccinations.map((v) => {
                  const todayStr = new Date().toISOString().split("T")[0];
                  const diffDays = Math.round(
                    (new Date(`${v.next_due_date}T00:00:00`).getTime() -
                      new Date(`${todayStr}T00:00:00`).getTime()) /
                      (1000 * 60 * 60 * 24)
                  );
                  const countdown =
                    diffDays < 0
                      ? `Overdue ${Math.abs(diffDays)}d`
                      : diffDays === 0
                      ? "Due Today!"
                      : diffDays === 1
                      ? "1 day to go"
                      : `${diffDays} days to go`;
                  const cleanPhone = v.parent_phone.replace(/[^0-9]/g, "");
                  const waPhone =
                    cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
                  const waText = encodeURIComponent(
                    `Hello ${v.parent_name}, reminder from Dr. Venky's Animal Hospital: ${v.pet_name}'s ${v.vaccine_name} booster is due on ${v.next_due_date} (${countdown}). Call 078988 87888 to confirm your slot.`
                  );
                  return (
                    <div
                      key={v.id}
                      className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-orange-100 bg-orange-50/40 p-3.5 text-xs"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-slate-900">
                            {v.pet_name} — {v.vaccine_name}
                          </p>
                          <Badge variant={diffDays <= 5 ? "orange" : "blue"}>
                            {countdown}
                          </Badge>
                        </div>
                        <p className="text-slate-600">
                          Parent: {v.parent_name} ({v.parent_phone || v.parent_email}) ·{" "}
                          <strong className="text-[#C2410C]">
                            Due: {v.next_due_date}
                          </strong>
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {v.reminder_sent && (
                          <Badge variant="emerald">Reminder Sent</Badge>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={remindingId === v.id}
                          onClick={() => handleSendReminder(v)}
                        >
                          <BellRing className="h-3.5 w-3.5" />
                          {remindingId === v.id ? "Sending..." : "Send Reminder"}
                        </Button>
                        {waPhone && (
                          <a
                            href={`https://wa.me/${waPhone}?text=${waText}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#169A00] px-2.5 py-1.5 font-semibold text-white hover:bg-[#117A00]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Contact &amp; Callback Enquiries ({enquiries.length})
            </h2>
            {enquiries.length === 0 ? (
              <p className="text-xs text-slate-500">
                No pending contact or callback enquiries.
              </p>
            ) : (
              <div className="space-y-2">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-xl border border-slate-100 p-3 text-xs flex justify-between items-start"
                  >
                    <div>
                      <p className="font-bold text-slate-900">
                        {enq.name} ({enq.phone}) — {enq.enquiry_type}
                      </p>
                      <p className="text-slate-600 mt-0.5">{enq.message}</p>
                    </div>
                    <Badge variant="slate">{enq.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
