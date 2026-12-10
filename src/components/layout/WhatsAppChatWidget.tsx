"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MessageCircle, Send, Siren, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function WhatsAppChatWidget({
  phoneHref,
  phoneDisplay,
  hospitalName,
}: {
  phoneHref: string;
  phoneDisplay: string;
  hospitalName: string;
}) {
  const [open, setOpen] = useState(false);
  const [petName, setPetName] = useState("");
  const [topic, setTopic] = useState("Book an Appointment");
  const [note, setNote] = useState("");

  const cleanDigits = phoneHref.replace(/[^0-9]/g, "");
  const waNumber = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;

  const buildWaUrl = (customText?: string) => {
    const msg =
      customText ||
      `Hello ${hospitalName}! Topic: ${topic}${
        petName ? ` | Pet: ${petName}` : ""
      }${note ? ` | Details: ${note}` : ""}`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed bottom-32 right-4 z-40 flex flex-col items-end md:bottom-6 md:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[320px] sm:w-[350px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="bg-gradient-to-r from-[#169A00] to-[#0077C8] px-4 py-3.5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    24/7 Vet Desk Assistant
                  </p>
                  <p className="text-[11px] text-white/85">
                    Instant WhatsApp &amp; Booking
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-xs">
              <p className="text-slate-600">
                Choose a quick option or send your pet&apos;s details directly
                to our Sun City desk on WhatsApp.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {[
                  "Book an Appointment",
                  "24/7 Emergency Triage",
                  "Vaccination & Booster",
                  "X-Ray / Ultrasound",
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTopic(opt)}
                    className={`rounded-full border px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                      topic === opt
                        ? "border-[#169A00] bg-emerald-50 text-[#117A00]"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <input
                placeholder="Your Pet's Name (optional)"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0077C8] focus:outline-none"
              />
              <textarea
                rows={2}
                placeholder="Symptoms, preferred time, or question..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0077C8] focus:outline-none"
              />

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={buildWaUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#169A00] px-3 py-2.5 font-bold text-white hover:bg-[#117A00] transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  WhatsApp Chat
                </a>
                <Link
                  href="/book-appointment"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0077C8] px-3 py-2.5 font-bold text-white hover:bg-[#005A99] transition-colors"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book Slot
                </Link>
              </div>

              <a
                href={`tel:${phoneHref}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 font-bold text-[#C2410C] hover:bg-orange-100"
              >
                <Siren className="h-3.5 w-3.5" />
                Emergency Call: {phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp Vet Assistant"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#169A00] text-white shadow-xl ring-4 ring-white hover:bg-[#117A00] transition-colors cursor-pointer"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
