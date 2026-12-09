"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pet_type: "Dog",
    enquiry_type: "general",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not submit enquiry.");
        return;
      }
      setStatus("done");
      setFeedback(data.message);
      setForm({
        name: "",
        phone: "",
        email: "",
        pet_type: "Dog",
        enquiry_type: "general",
        subject: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please call 078988 87888 directly.");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center space-y-3">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#169A00]" />
        <h3 className="text-lg font-bold text-slate-900">Enquiry Received</h3>
        <p className="text-sm text-slate-700">{feedback}</p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStatus("idle")}
          className="mt-2"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Your Name *
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Phone Number *
          </label>
          <input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="e.g. 9876543210"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Email (Optional)
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Enquiry Type
          </label>
          <select
            value={form.enquiry_type}
            onChange={(e) => setForm({ ...form, enquiry_type: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
          >
            <option value="general">General Enquiry</option>
            <option value="emergency_callback">Urgent Callback Request</option>
            <option value="grooming">Grooming / Wellness</option>
            <option value="feedback">Feedback</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Message *
        </label>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your pet or question..."
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0077C8] focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="text-xs font-medium text-red-600">{feedback}</p>
      )}

      <Button
        type="submit"
        variant="secondary"
        size="lg"
        disabled={status === "submitting"}
        className="w-full"
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Sending..." : "Submit Enquiry"}
      </Button>
    </form>
  );
}
