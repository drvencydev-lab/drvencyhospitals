"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  BellRing,
  BookOpen,
  Calendar,
  Globe,
  LogOut,
  Palette,
  Settings,
  Shield,
  Stethoscope,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BusinessInfo, BrandTheme, GoogleReviewsMeta } from "@/lib/cms/types";

type AdminTab =
  | "overview"
  | "appointments"
  | "doctors"
  | "services"
  | "content"
  | "brand"
  | "users"
  | "integrations";

export interface AdminInitialData {
  adminName: string;
  business: BusinessInfo;
  theme: BrandTheme;
  reviews: GoogleReviewsMeta;
  stats: {
    appointments: number;
    enquiries: number;
    pets: number;
    doctors: number;
    services: number;
  };
  appointments: Array<{
    id: string;
    appointment_code: string;
    parent_name: string;
    parent_phone: string;
    pet_name: string;
    preferred_date: string;
    preferred_time: string;
    status: string;
    triage_level: string;
  }>;
  doctors: Array<{
    id: string;
    slug: string;
    name: string;
    title: string;
    qualifications: string;
    specialization: string;
    is_active: boolean;
  }>;
  services: Array<{
    id: string;
    slug: string;
    title: string;
    category: string;
    is_active: boolean;
  }>;
  profiles: Array<{
    id: string;
    full_name: string;
    email: string;
    role: string;
    is_active: boolean;
  }>;
  integrations: Array<{
    provider: string;
    is_enabled: boolean;
    public_config: Record<string, string>;
  }>;
  auditLogs: Array<{
    id: string;
    actor_role: string;
    action: string;
    entity_type: string;
    created_at: string;
  }>;
  testimonials: Array<{
    id: string;
    author_name: string;
    pet_name: string;
    rating: number;
    source: string;
    content: string;
    is_approved: boolean;
    is_featured: boolean;
    display_order: number;
  }>;
  dueVaccinations?: Array<{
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
  }>;
}

export function AdminDashboardClient({ data }: { data: AdminInitialData }) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [statusMsg, setStatusMsg] = useState("");

  const [bizForm, setBizForm] = useState<BusinessInfo>(data.business);
  const [themeForm, setThemeForm] = useState<BrandTheme>(data.theme);
  const [reviewsForm, setReviewsForm] = useState<GoogleReviewsMeta>(
    data.reviews
  );
  const [newTestimonial, setNewTestimonial] = useState({
    author_name: "",
    pet_name: "",
    rating: 5,
    source: "Google Review",
    content: "",
    display_order: (data.testimonials?.length ?? 0) + 1,
  });
  const [newFaq, setNewFaq] = useState({
    question: "",
    direct_answer: "",
    category: "General",
  });
  const [newBlog, setNewBlog] = useState({
    title: "",
    slug: "",
    category: "Pet Care",
    excerpt: "",
    direct_answer: "",
    content: "",
  });

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase?.auth.signOut();
    window.location.assign("/login");
  };

  const handleSendVaccinationReminder = async (v: NonNullable<AdminInitialData["dueVaccinations"]>[number]) => {
    const res = await fetch("/api/reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "vaccination",
        record_id: v.id,
        pet_name: v.pet_name,
        parent_name: v.parent_name,
        parent_phone: v.parent_phone,
        parent_email: v.parent_email,
        due_date: v.next_due_date,
        detail: `${v.vaccine_name} Booster`,
      }),
    });
    if (res.ok) {
      setStatusMsg(`Reminder sent for ${v.pet_name} (${v.vaccine_name})`);
      router.refresh();
    }
  };

  const cmsPost = async (body: Record<string, unknown>, successText: string) => {
    setStatusMsg("");
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const out = await res.json();
    if (!res.ok) {
      setStatusMsg(`Error: ${out.error}`);
      return;
    }
    setStatusMsg(successText);
    router.refresh();
  };

  const tabs: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { id: "overview", label: "Overview & Logs", icon: BarChart3 },
    { id: "appointments", label: "Appointments", icon: Calendar },
    { id: "doctors", label: "Doctors", icon: Stethoscope },
    { id: "services", label: "Services", icon: Activity },
    { id: "content", label: "Blogs, FAQs & Reviews", icon: BookOpen },
    { id: "brand", label: "100% Brand & NAP", icon: Palette },
    { id: "users", label: "Users & RBAC", icon: Users },
    { id: "integrations", label: "Integrations & SEO", icon: Settings },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <Badge variant="emerald" className="mb-1.5">
            Hospital CRM &amp; 100% CMS Control Center
          </Badge>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Dr. Venky&apos;s Admin Dashboard
          </h1>
          <p className="text-xs text-slate-500">
            Signed in as {data.adminName} · Every public page, doctor, service,
            and setting is dynamically managed here.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/vhms"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0077C8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#005A99]"
          >
            Open VHMS Workspace
          </a>
          <Button variant="outline" size="sm" className="whitespace-nowrap shrink-0" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-[#005A99]">
          {statusMsg}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                tab === t.id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-5">
            {[
              { label: "Appointments", val: data.stats.appointments },
              { label: "Enquiries", val: data.stats.enquiries },
              { label: "Registered Pets", val: data.stats.pets },
              { label: "Active Doctors", val: data.stats.doctors },
              { label: "Clinical Services", val: data.stats.services },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <p className="text-xs font-semibold text-slate-500">
                  {s.label}
                </p>
                <p className="mt-1 text-3xl font-extrabold text-slate-900">
                  {s.val}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-orange-200 bg-white p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <BellRing className="h-4 w-4 text-[#F97316]" />
              Vaccination Due &amp; 5-Day Countdown Reminders ({data.dueVaccinations?.length ?? 0})
            </h2>
            {!data.dueVaccinations || data.dueVaccinations.length === 0 ? (
              <p className="text-xs text-slate-500">
                No upcoming vaccination boosters due.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                {data.dueVaccinations.map((v) => {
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
                  return (
                    <div
                      key={v.id}
                      className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl bg-orange-50/50 border border-orange-100 px-3.5 py-2.5"
                    >
                      <div>
                        <span className="font-bold text-slate-900">
                          {v.pet_name} — {v.vaccine_name}
                        </span>{" "}
                        <span className="text-slate-600">
                          ({v.parent_name} · Due {v.next_due_date})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={diffDays <= 5 ? "orange" : "blue"}>
                          {countdown}
                        </Badge>
                        {v.reminder_sent && (
                          <Badge variant="emerald">Sent</Badge>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSendVaccinationReminder(v)}
                        >
                          Send Reminder
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#0077C8]" />
              Security Audit Logs (Latest)
            </h2>
            {data.auditLogs.length === 0 ? (
              <p className="text-xs text-slate-500">
                No audit events recorded yet.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                {data.auditLogs.map((l) => (
                  <div
                    key={l.id}
                    className="flex justify-between rounded-lg bg-slate-50 px-3 py-2"
                  >
                    <span>
                      <strong>{l.action}</strong> ({l.actor_role})
                    </span>
                    <span className="text-slate-500" suppressHydrationWarning>
                      {new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* APPOINTMENTS */}
      {tab === "appointments" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Hospital Appointment Calendar &amp; Triage
          </h2>
          {data.appointments.map((a) => (
            <div
              key={a.id}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {a.appointment_code} · {a.pet_name} ({a.parent_name} ·{" "}
                  {a.parent_phone})
                </p>
                <p className="text-xs text-slate-500">
                  {a.preferred_date} at {a.preferred_time} · Triage:{" "}
                  {a.triage_level}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="blue">{a.status}</Badge>
                <select
                  value={a.status}
                  onChange={(e) =>
                    cmsPost(
                      {
                        table: "appointments",
                        action: "update",
                        id: a.id,
                        payload: { status: e.target.value },
                      },
                      "Appointment status updated."
                    )
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option value="pending">pending</option>
                  <option value="confirmed">confirmed</option>
                  <option value="checked_in">checked_in</option>
                  <option value="in_consultation">in_consultation</option>
                  <option value="completed">completed</option>
                  <option value="cancelled">cancelled</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DOCTORS */}
      {tab === "doctors" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Manage Veterinary Doctors
          </h2>
          {data.doctors.map((d) => (
            <div
              key={d.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 p-4"
            >
              <div>
                <p className="font-bold text-slate-900">{d.name}</p>
                <p className="text-xs text-slate-500">
                  {d.qualifications} · {d.specialization}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  cmsPost(
                    {
                      table: "doctors",
                      action: "update",
                      id: d.id,
                      payload: { is_active: !d.is_active },
                    },
                    `Updated ${d.name} visibility.`
                  )
                }
              >
                {d.is_active ? "Active (Disable)" : "Disabled (Enable)"}
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* SERVICES */}
      {tab === "services" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Manage Veterinary Services
          </h2>
          {data.services.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5"
            >
              <div>
                <p className="font-bold text-sm text-slate-900">{s.title}</p>
                <p className="text-xs text-slate-500">
                  /{s.slug} · {s.category}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  cmsPost(
                    {
                      table: "services",
                      action: "update",
                      id: s.id,
                      payload: { is_active: !s.is_active },
                    },
                    `Updated service ${s.title}.`
                  )
                }
              >
                {s.is_active ? "Published" : "Hidden"}
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* CONTENT: BLOGS, FAQS & GOOGLE REVIEWS */}
      {tab === "content" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Dynamic Google Business Profile Reviews
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Rating (1–5)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={reviewsForm.rating}
                  onChange={(e) =>
                    setReviewsForm({
                      ...reviewsForm,
                      rating: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Total Reviews
                </label>
                <input
                  type="number"
                  value={reviewsForm.total_reviews}
                  onChange={(e) =>
                    setReviewsForm({
                      ...reviewsForm,
                      total_reviews: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <Button
              size="sm"
              onClick={() =>
                cmsPost(
                  {
                    table: "site_settings",
                    action: "upsert",
                    keyField: "key",
                    payload: { key: "google_reviews", value: reviewsForm },
                  },
                  "Google Reviews metadata updated!"
                )
              }
            >
              Save Review Metrics
            </Button>

            <hr className="my-4 border-slate-100" />
            <h3 className="text-base font-bold text-slate-900">Add New FAQ</h3>
            <input
              placeholder="Question"
              value={newFaq.question}
              onChange={(e) =>
                setNewFaq({ ...newFaq, question: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Concise Direct Answer (AEO)"
              value={newFaq.direct_answer}
              onChange={(e) =>
                setNewFaq({ ...newFaq, direct_answer: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <Button
              size="sm"
              variant="secondary"
              onClick={() =>
                cmsPost(
                  { table: "faqs", action: "insert", payload: newFaq },
                  "FAQ published!"
                )
              }
            >
              Publish FAQ
            </Button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Publish Pet Care Blog Article
            </h2>
            <input
              placeholder="Article Title"
              value={newBlog.title}
              onChange={(e) =>
                setNewBlog({ ...newBlog, title: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              placeholder="URL Slug (e.g. monsoon-tick-prevention-hyderabad)"
              value={newBlog.slug}
              onChange={(e) => setNewBlog({ ...newBlog, slug: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              placeholder="Excerpt"
              value={newBlog.excerpt}
              onChange={(e) =>
                setNewBlog({ ...newBlog, excerpt: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <textarea
              rows={4}
              placeholder="Article Content (Markdown)"
              value={newBlog.content}
              onChange={(e) =>
                setNewBlog({ ...newBlog, content: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <Button
              size="sm"
              onClick={() =>
                cmsPost(
                  {
                    table: "blog_posts",
                    action: "insert",
                    payload: { ...newBlog, is_published: true },
                  },
                  "Blog article published!"
                )
              }
            >
              Publish Article
            </Button>
          </div>

          {/* Trusted by Pet Parents Carousel Manager */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Trusted by Pet Parents — Carousel Manager ({data.testimonials.length})
              </h2>
              <p className="text-xs text-slate-500">
                Add, approve, hide, reorder, or delete testimonials shown in the
                homepage carousel.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <input
                placeholder="Parent Name (e.g. Priya R.)"
                value={newTestimonial.author_name}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    author_name: e.target.value,
                  })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <input
                placeholder="Pet & Breed (e.g. Bruno · Golden)"
                value={newTestimonial.pet_name}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    pet_name: e.target.value,
                  })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <select
                value={newTestimonial.rating}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    rating: Number(e.target.value),
                  })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                <option value={5}>5 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={3}>3 Stars</option>
              </select>
              <input
                placeholder="Source (e.g. Google Review)"
                value={newTestimonial.source}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    source: e.target.value,
                  })
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Pet parent review / testimonial..."
                value={newTestimonial.content}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    content: e.target.value,
                  })
                }
                className="sm:col-span-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <Button
                size="sm"
                onClick={() =>
                  cmsPost(
                    {
                      table: "testimonials",
                      action: "insert",
                      payload: {
                        ...newTestimonial,
                        is_approved: true,
                        is_featured: true,
                      },
                    },
                    "Testimonial added to homepage carousel!"
                  )
                }
              >
                Add to Carousel
              </Button>
            </div>

            <div className="space-y-2.5">
              {data.testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-100 p-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">
                        {t.author_name}
                      </span>
                      <span className="text-xs text-slate-500">
                        ({t.pet_name}) · {t.rating}★ · {t.source}
                      </span>
                      <Badge variant={t.is_approved ? "emerald" : "slate"}>
                        {t.is_approved ? "Live in Carousel" : "Hidden"}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-600">{t.content}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        cmsPost(
                          {
                            table: "testimonials",
                            action: "update",
                            id: t.id,
                            payload: { is_approved: !t.is_approved },
                          },
                          `Updated visibility for ${t.author_name}.`
                        )
                      }
                    >
                      {t.is_approved ? "Hide" : "Approve"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        cmsPost(
                          {
                            table: "testimonials",
                            action: "delete",
                            id: t.id,
                          },
                          `Removed testimonial from ${t.author_name}.`
                        )
                      }
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 100% BRAND & NAP SETTINGS */}
      {tab === "brand" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900">
            Hospital Identity, Brand Colours, Phone &amp; Hours (100% Dynamic)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Hospital Name
              </label>
              <input
                value={bizForm.name}
                onChange={(e) =>
                  setBizForm({ ...bizForm, name: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Phone Display
              </label>
              <input
                value={bizForm.phone_display}
                onChange={(e) =>
                  setBizForm({ ...bizForm, phone_display: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Operating Hours
              </label>
              <input
                value={bizForm.operating_hours}
                onChange={(e) =>
                  setBizForm({ ...bizForm, operating_hours: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Logo URL
              </label>
              <input
                value={themeForm.logo_url}
                onChange={(e) =>
                  setThemeForm({ ...themeForm, logo_url: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Primary Emerald Hex
              </label>
              <input
                value={themeForm.primary_emerald}
                onChange={(e) =>
                  setThemeForm({
                    ...themeForm,
                    primary_emerald: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Primary Blue Hex
              </label>
              <input
                value={themeForm.primary_blue}
                onChange={(e) =>
                  setThemeForm({ ...themeForm, primary_blue: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Emergency Orange Hex
              </label>
              <input
                value={themeForm.accent_orange}
                onChange={(e) =>
                  setThemeForm({ ...themeForm, accent_orange: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() =>
                cmsPost(
                  {
                    table: "site_settings",
                    action: "upsert",
                    keyField: "key",
                    payload: { key: "business_info", value: bizForm },
                  },
                  "Business NAP & hours saved!"
                )
              }
            >
              Save Business Info
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                cmsPost(
                  {
                    table: "site_settings",
                    action: "upsert",
                    keyField: "key",
                    payload: { key: "brand_theme", value: themeForm },
                  },
                  "Brand colours & logo updated!"
                )
              }
            >
              Save Brand Theme
            </Button>
          </div>
        </div>
      )}

      {/* USERS & RBAC */}
      {tab === "users" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            User Role Management (RBAC)
          </h2>
          {data.profiles.map((u) => (
            <div
              key={u.id}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-100 p-4"
            >
              <div>
                <p className="font-bold text-sm text-slate-900">
                  {u.full_name || u.email}
                </p>
                <p className="text-xs text-slate-500">{u.email}</p>
              </div>
              <select
                value={u.role}
                onChange={(e) =>
                  cmsPost(
                    {
                      table: "profiles",
                      action: "update",
                      id: u.id,
                      payload: { role: e.target.value },
                    },
                    `Updated role for ${u.email} to ${e.target.value}.`
                  )
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
              >
                <option value="pet_parent">pet_parent</option>
                <option value="receptionist">receptionist</option>
                <option value="veterinary_nurse">veterinary_nurse</option>
                <option value="lab_technician">lab_technician</option>
                <option value="pharmacist">pharmacist</option>
                <option value="accountant">accountant</option>
                <option value="veterinary_doctor">veterinary_doctor</option>
                <option value="surgeon">surgeon</option>
                <option value="hospital_manager">hospital_manager</option>
                <option value="hospital_administrator">hospital_administrator</option>
                <option value="super_admin">super_admin</option>
              </select>
            </div>
          ))}
        </div>
      )}

      {/* INTEGRATIONS & SEO */}
      {tab === "integrations" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Globe className="h-5 w-5 text-[#0077C8]" />
            Hospital Integrations (Secrets Protected Server-Side)
          </h2>
          <p className="text-xs text-slate-500">
            API keys for WhatsApp, Resend Email, MSG91 SMS, and Razorpay are
            configured via server environment variables or encrypted server-only
            columns—never exposed to browser code.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.integrations.map((intg) => (
              <div
                key={intg.provider}
                className="rounded-xl border border-slate-200 p-4 flex items-center justify-between"
              >
                <div>
                  <p className="font-bold text-sm uppercase text-slate-900">
                    {intg.provider.replace(/_/g, " ")}
                  </p>
                  <p className="text-xs text-slate-500">
                    {intg.is_enabled ? "Enabled" : "Not Enabled"}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    cmsPost(
                      {
                        table: "integrations_config",
                        action: "update",
                        keyField: "provider",
                        id: intg.provider,
                        payload: { is_enabled: !intg.is_enabled },
                      },
                      `Toggled ${intg.provider}.`
                    )
                  }
                >
                  {intg.is_enabled ? "Disable" : "Enable"}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
