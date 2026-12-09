"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const supabase = createClient();
    if (!supabase) {
      setError("Supabase is not configured yet.");
      return;
    }
    const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback`,
    });
    if (err) {
      setError(err.message);
      return;
    }
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
        <h1 className="text-2xl font-bold text-slate-900">Reset Password</h1>
        {sent ? (
          <p className="text-sm text-emerald-700">
            If an account exists for {email}, a reset link has been sent.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
            <Button type="submit" variant="secondary" className="w-full">
              Send Reset Link
            </Button>
          </form>
        )}
        <Link
          href="/login"
          className="block text-center text-xs text-[#0077C8] hover:underline"
        >
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
