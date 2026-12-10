"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BellRing,
  CalendarPlus,
  CheckCircle,
  ClipboardPlus,
  LogOut,
  MessageCircle,
  Syringe,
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

export function ReceptionistDashboardClient({
  staffName,
  appointments: initialAppointments,
  enquiries,
  pets = [],
  dueVaccinations: initialDueVaccinations = [],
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
}) {
  const router = useRouter();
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

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-32 md:pb-10 sm:px-6 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-slate-200 bg-white p-5">
        <div>
          <Badge variant="emerald" className="mb-1">
            Front Desk &amp; Receptionist CRM
          </Badge>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Receptionist Desk — {staffName}
          </h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="whitespace-nowrap shrink-0 self-start sm:self-auto"
          onClick={handleSignOut}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Walk-In + OP Visit Logger */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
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
              <div className="grid grid-cols-2 gap-2">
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

          {/* OP Visit & Vaccination Log (syncs to Pet Book + Doctor + Admin) */}
          <div className="rounded-2xl border border-[#0077C8]/25 bg-white p-5 space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ClipboardPlus className="h-4 w-4 text-[#0077C8]" />
              Log OP Visit &amp; Vaccination (Syncs to Pet Book)
            </h2>
            <form onSubmit={handleLogVisit} className="space-y-3 text-sm">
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
                    placeholder="Parent Email (to link Portal)"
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
              <div className="grid grid-cols-2 gap-2">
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
                rows={2}
                placeholder="Diagnosis / Treatment Given"
                value={visitForm.treatment_notes}
                onChange={(e) =>
                  setVisitForm({ ...visitForm, treatment_notes: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2"
              />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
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
                    className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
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
                    className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 space-y-2">
                <p className="text-xs font-bold text-[#117A00] flex items-center gap-1.5">
                  <Syringe className="h-3.5 w-3.5" />
                  Optional: Vaccination Given Today
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Vaccine (e.g. Rabies / DHPPi)"
                    value={visitForm.vaccine_name}
                    onChange={(e) =>
                      setVisitForm({
                        ...visitForm,
                        vaccine_name: e.target.value,
                      })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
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
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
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
            </form>
          </div>
        </div>

        {/* Right Column: Check-Ins, Vaccination Reminders & Enquiries */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-[#0077C8]" />
              Appointment Check-Ins ({appointments.length})
            </h2>
            <div className="space-y-2.5 max-h-[340px] overflow-y-auto">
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
                    <div className="flex items-center gap-2">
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

          {/* Vaccination Due & CRM Reminders */}
          <div className="rounded-2xl border border-orange-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BellRing className="h-4 w-4 text-[#F97316]" />
              Vaccination Due &amp; Reminder Queue ({dueVaccinations.length})
            </h2>
            {dueVaccinations.length === 0 ? (
              <p className="text-xs text-slate-500">
                No upcoming vaccination boosters due.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[300px] overflow-y-auto">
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
                      <div className="flex flex-wrap items-center gap-2">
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

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Recent Contact &amp; Callback Enquiries ({enquiries.length})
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
      </div>
    </div>
  );
}
