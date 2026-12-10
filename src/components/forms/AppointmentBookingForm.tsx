"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  FileUp,
  MessageCircle,
  PhoneCall,
  Siren,
} from "lucide-react";
import { DoctorProfile, ServiceItem } from "@/lib/cms/types";
import { Button } from "@/components/ui/Button";

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:30 PM",
  "04:00 PM",
  "06:00 PM",
  "07:30 PM",
  "09:00 PM",
];

export function AppointmentBookingForm({
  doctors,
  services,
  phoneDisplay,
  phoneHref,
  initialService,
  initialDoctor,
}: {
  doctors: DoctorProfile[];
  services: ServiceItem[];
  phoneDisplay: string;
  phoneHref: string;
  initialService?: string;
  initialDoctor?: string;
}) {
  const today = new Date().toISOString().split("T")[0];
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmation, setConfirmation] = useState<{
    appointment_code: string;
    pet_name: string;
    preferred_date: string;
    preferred_time: string;
  } | null>(null);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    parent_name: "",
    parent_phone: "",
    parent_email: "",
    parent_address: "",
    pet_name: "",
    pet_type: "dog",
    pet_breed: "",
    pet_age: "",
    pet_gender: "unknown",
    reason: "",
    service_slug: initialService || "",
    doctor_id: initialDoctor || doctors[0]?.id || "",
    preferred_date: today,
    preferred_time: TIME_SLOTS[0],
    previous_medical_history: "",
    triage_level: "routine",
    uploaded_documents: [] as string[],
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/uploads", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.path) {
        setForm((prev) => ({
          ...prev,
          uploaded_documents: [...prev.uploaded_documents, data.path],
        }));
      } else {
        setErrorMsg(data.error || "File upload failed");
      }
    } catch {
      setErrorMsg("File upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not confirm booking.");
        return;
      }
      setConfirmation(data.appointment);
      setStatus("done");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please call 078988 87888.");
    }
  };

  if (status === "done" && confirmation) {
    const cleanPhone = phoneHref.replace(/[^0-9]/g, "");
    const hospitalWa = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const bookingWaText = encodeURIComponent(
      `Hello Dr. Venky's Animal Hospital! My appointment is confirmed.\nRef: ${confirmation.appointment_code}\nPet: ${confirmation.pet_name}\nDate & Time: ${confirmation.preferred_date} at ${confirmation.preferred_time}\nParent: ${form.parent_name} (${form.parent_phone})`
    );
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#169A00]" />
        <p className="text-xs font-bold uppercase tracking-wider text-[#117A00]">
          Appointment Confirmed
        </p>
        <h2 className="text-2xl font-extrabold text-slate-900">
          Reference: {confirmation.appointment_code}
        </h2>
        <p className="text-sm text-slate-700 max-w-md mx-auto">
          Your appointment for <strong>{confirmation.pet_name}</strong> is
          scheduled on <strong>{confirmation.preferred_date}</strong> at{" "}
          <strong>{confirmation.preferred_time}</strong>.
        </p>
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/${hospitalWa}?text=${bookingWaText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#169A00] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#117A00]"
          >
            <MessageCircle className="h-4 w-4" />
            Send Booking on WhatsApp
          </a>
          <Link
            href="/portal"
            className="rounded-xl bg-[#0077C8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#005A99]"
          >
            Manage / Reschedule in Portal
          </Link>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setStatus("idle");
              setConfirmation(null);
            }}
          >
            Book Another Visit
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Emergency Triage Banner */}
      <div className="rounded-2xl border-2 border-[#F97316] bg-orange-50 p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Siren className="h-6 w-6 shrink-0 text-[#F97316] mt-0.5" />
          <div>
            <p className="text-sm font-extrabold text-slate-900">
              Is your pet having a medical emergency right now?
            </p>
            <p className="text-xs text-slate-700 mt-0.5">
              Do not wait for an online appointment slot—call our 24/7 Sun City
              emergency desk immediately for trauma, poisoning, breathing
              distress, or collapse.
            </p>
          </div>
        </div>
        <a
          href={`tel:${phoneHref}`}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#C2410C]"
        >
          <PhoneCall className="h-4 w-4" />
          Call {phoneDisplay}
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-8"
      >
        {/* 1. Pet Parent Details */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Pet Parent Details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                required
                value={form.parent_name}
                onChange={(e) =>
                  setForm({ ...form, parent_name: e.target.value })
                }
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone / WhatsApp Number *
              </label>
              <input
                required
                value={form.parent_phone}
                onChange={(e) =>
                  setForm({ ...form, parent_phone: e.target.value })
                }
                placeholder="e.g. 9876543210"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={form.parent_email}
                onChange={(e) =>
                  setForm({ ...form, parent_email: e.target.value })
                }
                placeholder="For digital receipts & reports"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Locality / Address
              </label>
              <input
                value={form.parent_address}
                onChange={(e) =>
                  setForm({ ...form, parent_address: e.target.value })
                }
                placeholder="e.g. Sun City, Bandlaguda Jagir"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Pet Details */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
            2. Pet Information
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pet Name *
              </label>
              <input
                required
                value={form.pet_name}
                onChange={(e) => setForm({ ...form, pet_name: e.target.value })}
                placeholder="e.g. Bruno"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pet Type *
              </label>
              <select
                value={form.pet_type}
                onChange={(e) => setForm({ ...form, pet_type: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="bird">Bird</option>
                <option value="rabbit">Rabbit</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Breed
              </label>
              <input
                value={form.pet_breed}
                onChange={(e) =>
                  setForm({ ...form, pet_breed: e.target.value })
                }
                placeholder="e.g. Golden Retriever / Indie"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Age
              </label>
              <input
                value={form.pet_age}
                onChange={(e) => setForm({ ...form, pet_age: e.target.value })}
                placeholder="e.g. 2 years / 4 months"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Gender
              </label>
              <select
                value={form.pet_gender}
                onChange={(e) =>
                  setForm({ ...form, pet_gender: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="unknown">Not sure</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Service Department
              </label>
              <select
                value={form.service_slug}
                onChange={(e) =>
                  setForm({ ...form, service_slug: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              >
                <option value="">General Consultation</option>
                {services.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 3. Schedule, Doctor & Medical History */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
            3. Doctor, Slot &amp; Medical History
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Doctor
              </label>
              <select
                value={form.doctor_id}
                onChange={(e) =>
                  setForm({ ...form, doctor_id: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              >
                <option value="">Any Available Veterinarian</option>
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Date *
              </label>
              <input
                type="date"
                required
                min={today}
                value={form.preferred_date}
                onChange={(e) =>
                  setForm({ ...form, preferred_date: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Time *
              </label>
              <select
                value={form.preferred_time}
                onChange={(e) =>
                  setForm({ ...form, preferred_time: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Reason for Visit / Symptoms *
            </label>
            <input
              required
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              placeholder="e.g. Annual vaccination, limping on right hind leg, skin itching"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Previous Medical History (Optional)
            </label>
            <textarea
              rows={3}
              value={form.previous_medical_history}
              onChange={(e) =>
                setForm({ ...form, previous_medical_history: e.target.value })
              }
              placeholder="Ongoing medications, allergies, prior surgeries..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Upload Previous Prescriptions, Lab Reports, or Photos (JPG/PNG/PDF, max 5MB)
            </label>
            <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-600 hover:border-[#0077C8] cursor-pointer">
              <FileUp className="h-4 w-4 text-[#0077C8]" />
              <span>
                {uploading
                  ? "Uploading securely..."
                  : form.uploaded_documents.length > 0
                  ? `${form.uploaded_documents.length} file(s) attached — click to add more`
                  : "Click to upload medical documents or pet images"}
              </span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {status === "error" && (
          <p className="text-sm font-medium text-red-600">{errorMsg}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full"
        >
          <Calendar className="h-5 w-5" />
          {status === "submitting"
            ? "Confirming Appointment..."
            : "Confirm Veterinary Appointment"}
        </Button>
      </form>
    </div>
  );
}
