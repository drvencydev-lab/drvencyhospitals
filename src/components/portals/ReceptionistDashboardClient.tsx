"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, CheckCircle, LogOut, UserCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function ReceptionistDashboardClient({
  staffName,
  appointments,
  enquiries,
}: {
  staffName: string;
  appointments: Array<{
    id: string;
    appointment_code: string;
    parent_name: string;
    parent_phone: string;
    pet_name: string;
    pet_type: string;
    preferred_date: string;
    preferred_time: string;
    status: string;
  }>;
  enquiries: Array<{
    id: string;
    name: string;
    phone: string;
    message: string;
    enquiry_type: string;
    status: string;
  }>;
}) {
  const router = useRouter();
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

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const handleWalkInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(walkIn),
    });
    if (res.ok) {
      setFeedback("Walk-in appointment registered!");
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
    await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-slate-200 bg-white p-5">
        <div>
          <Badge variant="emerald" className="mb-1">
            Front Desk &amp; Receptionist CRM
          </Badge>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Receptionist Desk — {staffName}
          </h1>
        </div>
        <Button variant="outline" size="sm" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Quick Walk-In / Phone Registration */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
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

        {/* Check-In Queue & Enquiries */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-[#0077C8]" />
              Appointment Check-Ins ({appointments.length})
            </h2>
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto">
              {appointments.map((a) => (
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
                    <Badge variant="blue">{a.status.toUpperCase()}</Badge>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => updateStatus(a.id, "checked_in")}
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                      Check In
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Recent Contact &amp; Callback Enquiries ({enquiries.length})
            </h2>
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
          </div>
        </div>
      </div>
    </div>
  );
}
