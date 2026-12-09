"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Download,
  FileText,
  LogOut,
  PawPrint,
  Plus,
  Receipt,
  Syringe,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export interface PortalData {
  userEmail: string;
  fullName: string;
  pets: Array<{
    id: string;
    name: string;
    species: string;
    breed: string;
    age_display: string;
    gender: string;
  }>;
  appointments: Array<{
    id: string;
    appointment_code: string;
    pet_name: string;
    reason: string;
    preferred_date: string;
    preferred_time: string;
    status: string;
  }>;
  vaccinations: Array<{
    id: string;
    pet_id: string;
    vaccine_name: string;
    administered_date: string;
    next_due_date: string | null;
  }>;
  prescriptions: Array<{
    id: string;
    pet_id: string;
    notes: string;
    issued_at: string;
    medications: Array<{ name: string; dosage: string; frequency: string }>;
  }>;
  diagnostics: Array<{
    id: string;
    pet_id: string;
    report_type: string;
    title: string;
    findings: string;
    file_url: string;
    report_date: string;
  }>;
  invoices: Array<{
    id: string;
    invoice_number: string;
    total_amount: number;
    payment_status: string;
    issued_at: string;
  }>;
}

export function PetParentPortalClient({ data }: { data: PortalData }) {
  const router = useRouter();
  const [tab, setTab] = useState<
    "pets" | "appointments" | "vaccinations" | "records" | "invoices"
  >("pets");
  const [addingPet, setAddingPet] = useState(false);
  const [petForm, setPetForm] = useState({
    name: "",
    species: "dog",
    breed: "",
    age_display: "",
    gender: "male",
  });

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const handleAddPet = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("pets").insert({
      owner_id: user.id,
      ...petForm,
    });
    setAddingPet(false);
    setPetForm({
      name: "",
      species: "dog",
      breed: "",
      age_display: "",
      gender: "male",
    });
    router.refresh();
  };

  const handleCancelAppointment = async (id: string) => {
    await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "cancelled" }),
    });
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <Badge variant="emerald" className="mb-2">
            Pet Parent Health Portal
          </Badge>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Welcome, {data.fullName || data.userEmail}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">{data.userEmail}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#169A00] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#117A00]"
          >
            <Calendar className="h-4 w-4" />
            Book Visit
          </Link>
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: "pets", label: `My Pets (${data.pets.length})`, icon: PawPrint },
          {
            id: "appointments",
            label: `Appointments (${data.appointments.length})`,
            icon: Calendar,
          },
          {
            id: "vaccinations",
            label: `Vaccinations (${data.vaccinations.length})`,
            icon: Syringe,
          },
          {
            id: "records",
            label: `Prescriptions & Labs (${
              data.prescriptions.length + data.diagnostics.length
            })`,
            icon: FileText,
          },
          {
            id: "invoices",
            label: `Invoices (${data.invoices.length})`,
            icon: Receipt,
          },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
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

      {/* TAB: PETS */}
      {tab === "pets" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Registered Pets Under Your Account
            </h2>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setAddingPet(!addingPet)}
            >
              <Plus className="h-4 w-4" />
              Add Pet
            </Button>
          </div>

          {addingPet && (
            <form
              onSubmit={handleAddPet}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 grid gap-3 sm:grid-cols-5"
            >
              <input
                required
                placeholder="Pet Name"
                value={petForm.name}
                onChange={(e) =>
                  setPetForm({ ...petForm, name: e.target.value })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <select
                value={petForm.species}
                onChange={(e) =>
                  setPetForm({ ...petForm, species: e.target.value })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="bird">Bird</option>
                <option value="rabbit">Rabbit</option>
              </select>
              <input
                placeholder="Breed"
                value={petForm.breed}
                onChange={(e) =>
                  setPetForm({ ...petForm, breed: e.target.value })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <input
                placeholder="Age (e.g. 2 yrs)"
                value={petForm.age_display}
                onChange={(e) =>
                  setPetForm({ ...petForm, age_display: e.target.value })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <Button type="submit" size="sm">
                Save Pet
              </Button>
            </form>
          )}

          {data.pets.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
              No pets added yet. Click &ldquo;Add Pet&rdquo; to create your
              pet&apos;s digital health profile.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.pets.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900">
                      {p.name}
                    </h3>
                    <Badge variant="blue">{p.species.toUpperCase()}</Badge>
                  </div>
                  <p className="text-sm text-slate-600">
                    {p.breed || "Mixed / Indie"} · {p.age_display || "Age N/A"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: APPOINTMENTS */}
      {tab === "appointments" && (
        <div className="space-y-3">
          {data.appointments.length === 0 ? (
            <p className="text-sm text-slate-500">No appointments found.</p>
          ) : (
            data.appointments.map((a) => (
              <div
                key={a.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0077C8]">
                      {a.appointment_code}
                    </span>
                    <Badge
                      variant={
                        a.status === "cancelled"
                          ? "red"
                          : a.status === "completed"
                          ? "emerald"
                          : "blue"
                      }
                    >
                      {a.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="font-bold text-slate-900 mt-1">
                    {a.pet_name} — {a.reason}
                  </p>
                  <p className="text-xs text-slate-500">
                    {a.preferred_date} at {a.preferred_time}
                  </p>
                </div>
                {a.status !== "cancelled" && a.status !== "completed" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCancelAppointment(a.id)}
                  >
                    Cancel Visit
                  </Button>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB: VACCINATIONS */}
      {tab === "vaccinations" && (
        <div className="space-y-3">
          {data.vaccinations.length === 0 ? (
            <p className="text-sm text-slate-500">
              No vaccination records yet. Records added by Dr. Venky&apos;s
              team appear here with upcoming booster reminders.
            </p>
          ) : (
            data.vaccinations.map((v) => (
              <div
                key={v.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-bold text-slate-900">{v.vaccine_name}</p>
                  <p className="text-xs text-slate-500">
                    Given on: {v.administered_date}
                  </p>
                </div>
                {v.next_due_date && (
                  <Badge variant="orange">Next Due: {v.next_due_date}</Badge>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB: PRESCRIPTIONS & DIAGNOSTIC REPORTS */}
      {tab === "records" && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Prescriptions
            </h2>
            {data.prescriptions.length === 0 ? (
              <p className="text-sm text-slate-500">No prescriptions yet.</p>
            ) : (
              data.prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2"
                >
                  <p className="text-xs text-slate-500">
                    Issued: {new Date(rx.issued_at).toLocaleDateString()}
                  </p>
                  <ul className="text-sm space-y-1">
                    {(rx.medications ?? []).map((m, idx) => (
                      <li key={idx}>
                        <strong>{m.name}</strong> — {m.dosage} ({m.frequency})
                      </li>
                    ))}
                  </ul>
                  {rx.notes && (
                    <p className="text-xs text-slate-600">{rx.notes}</p>
                  )}
                </div>
              ))
            )}
          </div>
          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Diagnostic &amp; Lab Reports
            </h2>
            {data.diagnostics.length === 0 ? (
              <p className="text-sm text-slate-500">
                No diagnostic reports uploaded yet.
              </p>
            ) : (
              data.diagnostics.map((d) => (
                <div
                  key={d.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between"
                >
                  <div>
                    <Badge variant="blue" className="mb-1">
                      {d.report_type}
                    </Badge>
                    <p className="font-bold text-sm text-slate-900">
                      {d.title}
                    </p>
                    <p className="text-xs text-slate-500">{d.report_date}</p>
                  </div>
                  {d.file_url && (
                    <a
                      href={d.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0077C8]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      View
                    </a>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB: INVOICES */}
      {tab === "invoices" && (
        <div className="space-y-3">
          {data.invoices.length === 0 ? (
            <p className="text-sm text-slate-500">No invoices available.</p>
          ) : (
            data.invoices.map((inv) => (
              <div
                key={inv.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex items-center justify-between"
              >
                <div>
                  <p className="font-mono text-sm font-bold text-slate-900">
                    {inv.invoice_number}
                  </p>
                  <p className="text-xs text-slate-500">
                    Issued {new Date(inv.issued_at).toLocaleDateString()} ·{" "}
                    {inv.payment_status.toUpperCase()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900">
                    ₹{Number(inv.total_amount).toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Print / PDF
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
