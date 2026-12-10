"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  FilePlus2,
  LogOut,
  Stethoscope,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface AppointmentRow {
  id: string;
  appointment_code: string;
  pet_name: string;
  pet_type: string;
  parent_name: string;
  parent_phone: string;
  reason: string;
  preferred_date: string;
  preferred_time: string;
  status: string;
  triage_level: string;
  pet_id: string | null;
}

export interface DoctorVisitRow {
  id: string;
  pet_id: string;
  pet_name: string;
  pet_species: string;
  visit_date: string;
  chief_complaint: string;
  diagnosis: string;
  treatment_notes: string;
  follow_up_date: string | null;
}

export function DoctorDashboardClient({
  doctorName,
  appointments,
  recentVisits = [],
}: {
  doctorName: string;
  appointments: AppointmentRow[];
  recentVisits?: DoctorVisitRow[];
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<AppointmentRow | null>(
    appointments[0] ?? null
  );
  const [noteForm, setNoteForm] = useState({
    chief_complaint: "",
    diagnosis: "",
    treatment_notes: "",
    follow_up_instructions: "",
    med_name: "",
    med_dosage: "",
    med_frequency: "",
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    window.location.assign("/login");
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  };

  const handleSaveClinicalNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected?.pet_id) {
      setMsg(
        "Link this walk-in appointment to a registered Pet ID in Reception/Admin to save permanent medical records."
      );
      return;
    }
    setSaving(true);
    setMsg("");
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: "medical_records",
        action: "insert",
        payload: {
          pet_id: selected.pet_id,
          appointment_id: selected.id,
          chief_complaint: noteForm.chief_complaint || selected.reason,
          diagnosis: noteForm.diagnosis,
          treatment_notes: noteForm.treatment_notes,
          follow_up_instructions: noteForm.follow_up_instructions,
        },
      }),
    });
    if (res.ok && noteForm.med_name) {
      await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table: "prescriptions",
          action: "insert",
          payload: {
            pet_id: selected.pet_id,
            medications: [
              {
                name: noteForm.med_name,
                dosage: noteForm.med_dosage,
                frequency: noteForm.med_frequency,
              },
            ],
            notes: noteForm.follow_up_instructions,
          },
        }),
      });
    }
    setSaving(false);
    setMsg(res.ok ? "Clinical note & prescription saved!" : "Failed to save.");
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-slate-200 bg-white p-5">
        <div>
          <Badge variant="blue" className="mb-1">
            Doctor Clinical Workspace
          </Badge>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Stethoscope className="h-6 w-6 text-[#0077C8]" />
            {doctorName}
          </h1>
        </div>
        <Button variant="outline" size="sm" className="whitespace-nowrap shrink-0" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Appointment Queue */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <ClipboardList className="h-4 w-4" />
            Assigned &amp; Daily Queue ({appointments.length})
          </h2>
          {appointments.map((a) => (
            <div
              key={a.id}
              onClick={() => setSelected(a)}
              className={`rounded-2xl border p-4 cursor-pointer transition-all ${
                selected?.id === a.id
                  ? "border-[#0077C8] bg-[#EFF6FF]/60"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#0077C8]">
                  {a.appointment_code}
                </span>
                <Badge
                  variant={a.triage_level === "emergency" ? "orange" : "emerald"}
                >
                  {a.status.toUpperCase()}
                </Badge>
              </div>
              <p className="font-bold text-slate-900 mt-1">
                {a.pet_name} ({a.pet_type})
              </p>
              <p className="text-xs text-slate-600">
                Parent: {a.parent_name} · {a.parent_phone}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {a.preferred_date} · {a.preferred_time} — {a.reason}
              </p>
            </div>
          ))}
        </div>

        {/* Clinical Notes & Prescription Builder */}
        <div className="lg:col-span-7">
          {selected ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Patient: {selected.pet_name} ({selected.pet_type})
                  </h2>
                  <p className="text-xs text-slate-500">
                    Reason: {selected.reason}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() =>
                      handleStatusUpdate(selected.id, "in_consultation")
                    }
                  >
                    Start Consult
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => handleStatusUpdate(selected.id, "completed")}
                  >
                    Complete
                  </Button>
                </div>
              </div>

              <form onSubmit={handleSaveClinicalNote} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    placeholder="Chief Complaint"
                    value={noteForm.chief_complaint}
                    onChange={(e) =>
                      setNoteForm({
                        ...noteForm,
                        chief_complaint: e.target.value,
                      })
                    }
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Clinical Diagnosis *"
                    value={noteForm.diagnosis}
                    onChange={(e) =>
                      setNoteForm({ ...noteForm, diagnosis: e.target.value })
                    }
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Treatment Notes & Procedures *"
                  value={noteForm.treatment_notes}
                  onChange={(e) =>
                    setNoteForm({
                      ...noteForm,
                      treatment_notes: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <div className="rounded-xl bg-slate-50 p-4 space-y-3">
                  <p className="text-xs font-bold uppercase text-slate-700 flex items-center gap-1.5">
                    <FilePlus2 className="h-4 w-4 text-[#169A00]" />
                    Prescription &amp; Follow-up
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <input
                      placeholder="Medication Name"
                      value={noteForm.med_name}
                      onChange={(e) =>
                        setNoteForm({ ...noteForm, med_name: e.target.value })
                      }
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      placeholder="Dosage (e.g. 250mg)"
                      value={noteForm.med_dosage}
                      onChange={(e) =>
                        setNoteForm({ ...noteForm, med_dosage: e.target.value })
                      }
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      placeholder="Frequency (e.g. BID x 5d)"
                      value={noteForm.med_frequency}
                      onChange={(e) =>
                        setNoteForm({
                          ...noteForm,
                          med_frequency: e.target.value,
                        })
                      }
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <input
                    placeholder="Follow-up Instructions"
                    value={noteForm.follow_up_instructions}
                    onChange={(e) =>
                      setNoteForm({
                        ...noteForm,
                        follow_up_instructions: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                </div>
                {msg && <p className="text-xs font-medium text-[#0077C8]">{msg}</p>}
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save Treatment & Prescription"}
                </Button>
              </form>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500">
              Select an appointment from the queue to record clinical notes.
            </div>
          )}
        </div>
      </div>

      {/* Synced OP Visits & Pet Book Updates */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-[#0077C8]" />
          Synced OP Visits &amp; Pet Diary Updates ({recentVisits.length})
        </h2>
        {recentVisits.length === 0 ? (
          <p className="text-xs text-slate-500">
            No OP visits logged yet. Visits logged at Reception or Doctor Desk appear here in real time.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recentVisits.map((v) => (
              <div
                key={v.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 text-sm">
                    {v.pet_name}
                  </span>
                  <span className="text-slate-500 font-mono">
                    {new Date(v.visit_date).toLocaleDateString()}
                  </span>
                </div>
                <p className="font-medium text-slate-800">{v.chief_complaint}</p>
                {v.treatment_notes && (
                  <p className="text-slate-600 line-clamp-2">{v.treatment_notes}</p>
                )}
                {v.follow_up_date && (
                  <Badge variant="emerald">Next Visit: {v.follow_up_date}</Badge>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
