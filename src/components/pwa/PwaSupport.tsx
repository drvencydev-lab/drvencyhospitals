"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaSupport() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Service worker registration failed silently
      });
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!deferredPrompt || dismissed) return null;

  const handleInstall = async () => {
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 z-40 max-w-xs rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl md:bottom-6">
      <div className="flex items-start gap-3">
        <img
          src="/icons/icon-192.png"
          alt="Dr. Venky's App Icon"
          className="h-10 w-10 rounded-xl object-contain shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-slate-900">
            Install Dr. Venky&apos;s App
          </p>
          <p className="text-[11px] text-slate-600 mt-0.5">
            One-tap 24/7 emergency call, pet records &amp; booking.
          </p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={handleInstall}
              className="inline-flex items-center gap-1 rounded-lg bg-[#169A00] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#117A00] cursor-pointer"
            >
              <Download className="h-3 w-3" />
              Install
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="text-xs text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              Later
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close install prompt"
          className="text-slate-400 hover:text-slate-600 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
