"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BellRing,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  LogOut,
  PawPrint,
  Plus,
  Printer,
  Receipt,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export interface PortalData {
  userEmail: string;
  fullName: string;
  avatarUrl?: string;
  familyPhotoUrl?: string;
  pets: Array<{
    id: string;
    name: string;
    species: string;
    breed: string;
    age_display: string;
    gender: string;
    weight_kg?: number | null;
    photo_url?: string;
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
  medicalRecords: Array<{
    id: string;
    pet_id: string;
    visit_date: string;
    chief_complaint: string;
    vitals: Record<string, string>;
    diagnosis: string;
    treatment_notes: string;
    follow_up_date: string | null;
    follow_up_instructions: string;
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
    "pets" | "petbook" | "appointments" | "vaccinations" | "records" | "invoices"
  >("pets");
  const [selectedPetId, setSelectedPetId] = useState<string>(
    data.pets[0]?.id || ""
  );
  const [pushStatus, setPushStatus] = useState<string>("");
  const [avatarUrl, setAvatarUrl] = useState(data.avatarUrl || "");
  const [familyPhotoUrl, setFamilyPhotoUrl] = useState(data.familyPhotoUrl || "");
  const [petPhotos, setPetPhotos] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      data.pets.filter((p) => p.photo_url).map((p) => [p.id, p.photo_url!])
    )
  );
  const [uploadingTarget, setUploadingTarget] = useState<string>("");

  const handlePhotoUpload = async (
    file: File | undefined,
    target: "pet" | "parent" | "family",
    petId?: string
  ) => {
    if (!file) return;
    setUploadingTarget(petId ? `${target}-${petId}` : target);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("target", target);
    if (petId) fd.append("pet_id", petId);
    const res = await fetch("/api/portal/photos", { method: "POST", body: fd });
    const json = await res.json();
    setUploadingTarget("");
    if (res.ok && json.url) {
      if (target === "parent") setAvatarUrl(json.url);
      if (target === "family") setFamilyPhotoUrl(json.url);
      if (target === "pet" && petId) {
        setPetPhotos((prev) => ({ ...prev, [petId]: json.url }));
      }
      setPushStatus("Photo updated successfully!");
      router.refresh();
    } else {
      setPushStatus(json.error || "Unable to upload photo.");
    }
  };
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
    window.location.assign("/login");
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

  const todayStr = new Date().toISOString().split("T")[0];
  const isPetFullyVaccinated = (petId: string) => {
    const list = data.vaccinations.filter((v) => v.pet_id === petId);
    return (
      list.length > 0 &&
      !list.some((v) => v.next_due_date && v.next_due_date <= todayStr)
    );
  };

  const activePet =
    data.pets.find((p) => p.id === selectedPetId) || data.pets[0] || null;
  const petVisits = activePet
    ? data.medicalRecords.filter((m) => m.pet_id === activePet.id)
    : [];
  const petVaccinations = activePet
    ? data.vaccinations.filter((v) => v.pet_id === activePet.id)
    : [];
  const petPrescriptions = activePet
    ? data.prescriptions.filter((rx) => rx.pet_id === activePet.id)
    : [];
  const petDiagnostics = activePet
    ? data.diagnostics.filter((d) => d.pet_id === activePet.id)
    : [];
  const nextFollowUp = [...petVisits]
    .filter((v) => v.follow_up_date)
    .sort((a, b) => a.follow_up_date!.localeCompare(b.follow_up_date!))[0];
  const nextVaccine = [...petVaccinations]
    .filter((v) => v.next_due_date)
    .sort((a, b) => a.next_due_date!.localeCompare(b.next_due_date!))[0];

  const getCountdownLabel = (dateStr: string) => {
    const due = new Date(`${dateStr}T00:00:00`);
    const now = new Date(`${todayStr}T00:00:00`);
    const diffDays = Math.round(
      (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)}d`;
    if (diffDays === 0) return "Due Today!";
    if (diffDays === 1) return "1 day to go";
    return `${diffDays} days to go`;
  };

  const upcomingAlerts = data.vaccinations
    .filter((v) => {
      if (!v.next_due_date) return false;
      const diff = Math.round(
        (new Date(`${v.next_due_date}T00:00:00`).getTime() -
          new Date(`${todayStr}T00:00:00`).getTime()) /
          (1000 * 60 * 60 * 24)
      );
      return diff <= 5;
    })
    .map((v) => {
      const pet = data.pets.find((p) => p.id === v.pet_id);
      return {
        id: v.id,
        petName: pet?.name || "Your Pet",
        vaccineName: v.vaccine_name,
        dueDate: v.next_due_date!,
        countdown: getCountdownLabel(v.next_due_date!),
      };
    });

  const handleEnablePwaAlerts = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPushStatus("Browser notifications are not supported on this device.");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") {
      setPushStatus("Notification permission declined.");
      return;
    }
    const firstAlert = upcomingAlerts[0];
    const body = firstAlert
      ? `${firstAlert.petName}: ${firstAlert.vaccineName} — ${firstAlert.countdown} (${firstAlert.dueDate})`
      : "PWA vaccination & visit countdown alerts are now active!";
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification("Dr. Venky's Pet Book Alert", {
        body,
        icon: "/icons/icon-192.png",
        badge: "/icons/icon-192.png",
        data: { url: "/portal" },
      });
    } else {
      new Notification("Dr. Venky's Pet Book Alert", { body });
    }
    setPushStatus("PWA Push Alerts enabled! Daily 5-day countdowns active.");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-32 md:pb-10 sm:px-6 space-y-8">
      {/* Header + Family Memory Smart Grid */}
      <div className="grid gap-4 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4 min-w-0">
            <label className="relative h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 flex items-center justify-center group">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={data.fullName || "Pet Parent"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Camera className="h-5 w-5 text-slate-400 group-hover:text-[#0077C8]" />
              )}
              <span className="sr-only">Upload Parent Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => handlePhotoUpload(e.target.files?.[0], "parent")}
              />
            </label>
            <div className="min-w-0">
              <Badge variant="emerald" className="mb-1">
                Pet Parent Health Portal
              </Badge>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 truncate">
                Welcome, {data.fullName || data.userEmail}
              </h1>
              <div className="flex flex-wrap items-center gap-2.5 mt-0.5 text-xs text-slate-500">
                <span className="truncate">{data.userEmail}</span>
                <label className="cursor-pointer font-semibold text-[#0077C8] hover:underline whitespace-nowrap">
                  {uploadingTarget === "parent" ? "Uploading..." : "Parent Photo"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(e.target.files?.[0], "parent")}
                  />
                </label>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button variant="outline" size="sm" onClick={handleEnablePwaAlerts}>
              <BellRing className="h-4 w-4 text-[#F97316]" />
              PWA Alerts
            </Button>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#169A00] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#117A00] whitespace-nowrap"
            >
              <Calendar className="h-4 w-4" />
              Book Visit
            </Link>
            <Button variant="outline" size="sm" className="whitespace-nowrap" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Family Memory Photo Tile */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 flex items-center justify-center">
              {familyPhotoUrl ? (
                <img
                  src={familyPhotoUrl}
                  alt="Pet Family Photo"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Camera className="h-5 w-5 text-slate-400" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">
                Family &amp; Pet Photo
              </p>
              <p className="text-[11px] text-slate-500">
                Personalize your Pet Book
              </p>
            </div>
          </div>
          <label className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap">
            <Camera className="h-3.5 w-3.5 text-[#0077C8]" />
            {uploadingTarget === "family" ? "..." : familyPhotoUrl ? "Change" : "Upload"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => handlePhotoUpload(e.target.files?.[0], "family")}
            />
          </label>
        </div>
      </div>

      {pushStatus && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-[#117A00]">
          {pushStatus}
        </div>
      )}

      {/* 5-Day Daily Countdown Vaccination Alerts */}
      {upcomingAlerts.length > 0 && (
        <div className="rounded-2xl border border-orange-200 bg-orange-50/80 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
            <BellRing className="h-4 w-4" />
            Upcoming Vaccination Countdown (5-Day Daily Alert)
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {upcomingAlerts.map((al) => (
              <div
                key={al.id}
                className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs border border-orange-100"
              >
                <span className="font-semibold text-slate-900">
                  {al.petName} · {al.vaccineName} ({al.dueDate})
                </span>
                <Badge variant="orange">{al.countdown}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: "pets", label: `My Pets (${data.pets.length})`, icon: PawPrint },
          { id: "petbook", label: "Pet Book Diary", icon: BookOpen },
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
              {data.pets.map((p) => {
                const vacCount = data.vaccinations.filter(
                  (v) => v.pet_id === p.id
                ).length;
                const visitCount = data.medicalRecords.filter(
                  (m) => m.pet_id === p.id
                ).length;
                return (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <label className="relative h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-100 flex items-center justify-center group">
                          {petPhotos[p.id] ? (
                            <img
                              src={petPhotos[p.id]}
                              alt={p.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <PawPrint className="h-5 w-5 text-slate-400 group-hover:text-[#0077C8]" />
                          )}
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={(e) =>
                              handlePhotoUpload(e.target.files?.[0], "pet", p.id)
                            }
                          />
                        </label>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-lg font-bold text-slate-900 truncate">
                              {p.name}
                            </h3>
                            <Badge variant="blue">{p.species.toUpperCase()}</Badge>
                          </div>
                          <label className="cursor-pointer text-[11px] font-semibold text-[#0077C8] hover:underline">
                            {uploadingTarget === `pet-${p.id}`
                              ? "Uploading..."
                              : petPhotos[p.id]
                              ? "Change Pet Photo"
                              : "Add Pet Photo"}
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              className="hidden"
                              onChange={(e) =>
                                handlePhotoUpload(e.target.files?.[0], "pet", p.id)
                              }
                            />
                          </label>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600">
                        {p.breed || "Mixed / Indie"} · {p.age_display || "Age N/A"}
                        {p.weight_kg ? ` · ${p.weight_kg} kg` : ""}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1 text-xs text-slate-500">
                        <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-medium">
                          {visitCount} OP Visits
                        </span>
                        <span className="rounded-lg bg-emerald-50 text-[#117A00] px-2 py-0.5 font-medium">
                          {vacCount} Vaccines
                        </span>
                        {isPetFullyVaccinated(p.id) && (
                          <Badge variant="emerald">
                            <CheckCircle2 className="h-3 w-3" />
                            Certified 100% Vaccinated Pet
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedPetId(p.id);
                        setTab("petbook");
                      }}
                    >
                      <BookOpen className="h-4 w-4" />
                      Open Pet Book
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB: DIGITAL PET BOOK / HEALTH DIARY */}
      {tab === "petbook" && (
        <div className="space-y-6">
          {data.pets.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
              Add a pet first to open their Digital Pet Book &amp; Health Diary.
            </div>
          ) : (
            <>
              {/* Multi-Pet Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {data.pets.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPetId(p.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                        activePet?.id === p.id
                          ? "border-[#169A00] bg-[#169A00] text-white shadow-sm"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <PawPrint className="h-3.5 w-3.5" />
                      {p.name}
                    </button>
                  ))}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.print()}
                >
                  <Printer className="h-4 w-4" />
                  Print Pet Book
                </Button>
              </div>

              {activePet && (
                <div className="space-y-6">
                  {/* Pet Health Passport Banner */}
                  <div className="rounded-3xl bg-gradient-to-r from-[#0077C8] to-[#169A00] p-6 text-white shadow-md">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        {petPhotos[activePet.id] && (
                          <img
                            src={petPhotos[activePet.id]}
                            alt={activePet.name}
                            className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-2 ring-white/80"
                          />
                        )}
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                            Digital Pet Health Diary
                          </p>
                          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl flex flex-wrap items-center gap-2.5">
                            <span>{activePet.name}</span>
                            {isPetFullyVaccinated(activePet.id) && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Certified 100% Vaccinated Pet
                              </span>
                            )}
                          </h2>
                          <p className="mt-1 text-sm text-white/90">
                            {activePet.species.toUpperCase()} ·{" "}
                            {activePet.breed || "Mixed / Indie"} ·{" "}
                            {activePet.age_display || "Age N/A"}
                            {activePet.weight_kg
                              ? ` · ${activePet.weight_kg} kg`
                              : ""}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-center">
                        <div className="rounded-2xl bg-white/15 px-4 py-2.5 backdrop-blur-sm">
                          <p className="text-lg font-extrabold">
                            {petVisits.length}
                          </p>
                          <p className="text-[11px] text-white/85">
                            Logged Visits
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white/15 px-4 py-2.5 backdrop-blur-sm">
                          <p className="text-lg font-extrabold">
                            {petVaccinations.length}
                          </p>
                          <p className="text-[11px] text-white/85">
                            Vaccinations
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Next Visit & Next Vaccine Due Summary */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-blue-200 bg-[#EFF6FF]/70 p-5 flex items-start gap-3">
                      <Clock className="h-5 w-5 text-[#0077C8] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#005A99]">
                          Next Scheduled Follow-Up
                        </p>
                        {nextFollowUp?.follow_up_date ? (
                          <>
                            <p className="mt-1 text-base font-bold text-slate-900">
                              {nextFollowUp.follow_up_date}
                            </p>
                            <p className="text-xs text-slate-600 mt-0.5">
                              {nextFollowUp.follow_up_instructions ||
                                nextFollowUp.chief_complaint}
                            </p>
                          </>
                        ) : (
                          <p className="mt-1 text-sm text-slate-600">
                            No follow-up visit scheduled yet.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-5 flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-[#F97316] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                          Next Vaccination Due
                        </p>
                        {nextVaccine?.next_due_date ? (
                          <>
                            <p className="mt-1 text-base font-bold text-slate-900">
                              {nextVaccine.vaccine_name} — {nextVaccine.next_due_date}
                            </p>
                            <p className="text-xs text-slate-600 mt-0.5">
                              Last given on {nextVaccine.administered_date}
                            </p>
                          </>
                        ) : (
                          <p className="mt-1 text-sm text-slate-600">
                            All logged vaccinations are up to date.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Vaccination Tracker */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Syringe className="h-5 w-5 text-[#169A00]" />
                      Vaccination Ledger
                    </h3>
                    {petVaccinations.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No vaccinations recorded for {activePet.name} yet.
                      </p>
                    ) : (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {petVaccinations.map((v) => (
                          <div
                            key={v.id}
                            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="font-bold text-slate-900">
                                {v.vaccine_name}
                              </p>
                              <p className="text-xs text-slate-500">
                                Given: {v.administered_date}
                              </p>
                            </div>
                            {v.next_due_date ? (
                              <Badge variant="orange">
                                Due: {v.next_due_date}
                              </Badge>
                            ) : (
                              <Badge variant="emerald">
                                <CheckCircle2 className="h-3 w-3" />
                                Completed
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Chronological OP Visit & Clinical Diary */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Stethoscope className="h-5 w-5 text-[#0077C8]" />
                      OP Visit &amp; Clinical Diary ({petVisits.length})
                    </h3>
                    {petVisits.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No OP visits logged yet. Visits recorded at reception or
                        by our doctors appear here automatically.
                      </p>
                    ) : (
                      <div className="space-y-4 border-l-2 border-[#0077C8]/25 pl-4">
                        {petVisits.map((visit) => (
                          <div
                            key={visit.id}
                            className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-bold text-slate-900">
                                {visit.chief_complaint}
                              </span>
                              <span className="text-xs font-mono text-slate-500">
                                {new Date(visit.visit_date).toLocaleDateString()}
                              </span>
                            </div>
                            {visit.diagnosis && (
                              <p className="text-xs text-slate-700">
                                <strong>Diagnosis:</strong> {visit.diagnosis}
                              </p>
                            )}
                            {visit.treatment_notes && (
                              <p className="text-xs text-slate-600">
                                <strong>Treatment:</strong> {visit.treatment_notes}
                              </p>
                            )}
                            <div className="flex flex-wrap gap-2 pt-1">
                              {visit.vitals?.weight_kg && (
                                <Badge variant="blue">
                                  Weight: {visit.vitals.weight_kg} kg
                                </Badge>
                              )}
                              {visit.vitals?.temperature && (
                                <Badge variant="blue">
                                  Temp: {visit.vitals.temperature}
                                </Badge>
                              )}
                              {visit.follow_up_date && (
                                <Badge variant="emerald">
                                  Next Visit: {visit.follow_up_date}
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Prescriptions & Labs Summary */}
                  {(petPrescriptions.length > 0 || petDiagnostics.length > 0) && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
                      <h3 className="text-lg font-bold text-slate-900">
                        Prescriptions &amp; Lab Reports ({petPrescriptions.length + petDiagnostics.length})
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {petPrescriptions.map((rx) => (
                          <div
                            key={rx.id}
                            className="rounded-xl border border-slate-200 p-3 text-xs space-y-1"
                          >
                            <p className="font-bold text-slate-900">
                              Prescription ·{" "}
                              {new Date(rx.issued_at).toLocaleDateString()}
                            </p>
                            {rx.notes && <p className="text-slate-600">{rx.notes}</p>}
                          </div>
                        ))}
                        {petDiagnostics.map((d) => (
                          <div
                            key={d.id}
                            className="rounded-xl border border-slate-200 p-3 text-xs space-y-1"
                          >
                            <p className="font-bold text-slate-900">
                              {d.title} · {d.report_date}
                            </p>
                            {d.findings && <p className="text-slate-600">{d.findings}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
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
