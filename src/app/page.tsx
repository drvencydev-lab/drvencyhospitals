import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Award,
  Bone,
  Calendar,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  Microscope,
  PhoneCall,
  ScanLine,
  ShieldCheck,
  Siren,
  Star,
  Stethoscope,
  Syringe,
} from "lucide-react";
import {
  getBlogPosts,
  getDoctors,
  getFaqs,
  getServices,
  getSiteConfig,
  getTestimonials,
} from "@/lib/cms/data";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqSchema } from "@/lib/seo/schema";
import { VeterinaryServicesShowcase } from "@/components/services/VeterinaryServicesShowcase";
import { HeroServicesCarousel } from "@/components/services/HeroServicesCarousel";
import { TestimonialsCarousel } from "@/components/reviews/TestimonialsCarousel";

export const revalidate = 60;

export default async function HomePage() {
  const [siteConfig, services, doctors, testimonials, faqs, posts] =
    await Promise.all([
      getSiteConfig(),
      getServices(),
      getDoctors(),
      getTestimonials(),
      getFaqs(),
      getBlogPosts(),
    ]);

  const { business, reviews } = siteConfig;
  const leadDoctor = doctors[0];
  const featuredFaqs = faqs.slice(0, 6);

  return (
    <>
      <JsonLd
        data={buildFaqSchema(
          featuredFaqs.map((f) => ({
            question: f.question,
            answer: f.direct_answer,
          }))
        )}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF]/70 via-white to-[#ECFDF3]/50 pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="clinical-grid-bg absolute inset-0 opacity-35 pointer-events-none" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#0077C8]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#169A00]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="emerald">
                  <span className="h-2 w-2 rounded-full bg-[#169A00] animate-pulse" />
                  Open 24/7 Emergency &amp; Trauma Care
                </Badge>
                <Badge variant="blue">
                  Sun City · Bandlaguda Jagir · Hydershakote
                </Badge>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                24/7 Compassionate{" "}
                <span className="bg-gradient-to-r from-[#0077C8] to-[#169A00] bg-clip-text text-transparent">
                  Veterinary Hospital
                </span>{" "}
                in Hyderabad
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                From midnight emergencies to specialist orthopaedic surgery,
                digital X-ray, ultrasound, and preventive care—Dr. Venky&apos;s
                Animal Hospital delivers hospital-grade care for your dogs and
                cats under one roof.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center pt-1">
                <a
                  href={`tel:${business.phone_href}`}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F97316] px-6 py-4 text-base font-bold text-white shadow-md hover:bg-[#C2410C] hover:-translate-y-0.5 transition-all"
                >
                  <PhoneCall className="h-5 w-5" />
                  Call Emergency Care · {business.phone_display}
                </a>
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#169A00] px-6 py-4 text-base font-bold text-white shadow-sm hover:bg-[#117A00] hover:-translate-y-0.5 transition-all"
                >
                  <Calendar className="h-5 w-5" />
                  Book Appointment
                </Link>
              </div>

              {/* Quick-Intent Triage Shortcuts */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">Quick links:</span>
                <Link
                  href="/emergency-veterinary-care"
                  className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 font-semibold text-[#C2410C] hover:bg-orange-100 transition-colors"
                >
                  Emergency Triage →
                </Link>
                <Link
                  href="/vaccination"
                  className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-semibold text-[#117A00] hover:bg-emerald-100 transition-colors"
                >
                  Dog &amp; Cat Vaccines →
                </Link>
                <Link
                  href="/portal"
                  className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-semibold text-[#005A99] hover:bg-blue-100 transition-colors"
                >
                  Prescriptions &amp; Lab Reports →
                </Link>
              </div>

              {/* Dynamic Google Review & Clinical Trust Bar */}
              <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-slate-200/80">
                <a
                  href={reviews.profile_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 group"
                >
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          n <= Math.round(reviews.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-slate-900">
                      {reviews.rating.toFixed(1)}★
                    </span>{" "}
                    <span className="text-slate-600 group-hover:text-[#0077C8]">
                      ({reviews.total_reviews}+ {reviews.source_label} reviews)
                    </span>
                  </div>
                </a>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <ShieldCheck className="h-4 w-4 text-[#169A00]" />
                  <span>MVSc (Surgery &amp; Radiology) Led</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Microscope className="h-4 w-4 text-[#0077C8]" />
                  <span>In-House X-Ray, Ultrasound &amp; Lab</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Card */}
            <div className="lg:col-span-5 min-w-0">
              <div className="relative rounded-3xl border border-slate-200/90 bg-white p-3.5 shadow-xl">
                {/* Floating Verified Doctor Chip */}
                {leadDoctor && (
                  <Link
                    href="/doctors"
                    className="mb-3 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-2.5 hover:bg-slate-100/80 transition-colors"
                  >
                    <img
                      src={leadDoctor.photo_url}
                      alt={leadDoctor.name}
                      className="h-11 w-11 rounded-xl object-cover object-top ring-2 ring-white shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {leadDoctor.name}
                      </p>
                      <p className="text-[11px] font-medium text-[#0077C8] truncate">
                        {leadDoctor.qualifications}
                      </p>
                    </div>
                    <Badge variant="emerald">On-Call</Badge>
                  </Link>
                )}

                <HeroServicesCarousel services={services} />
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 p-2.5">
                    <p className="text-lg font-extrabold text-[#0077C8]">24/7</p>
                    <p className="text-[11px] font-medium text-slate-600">
                      Open All Days
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5">
                    <p className="text-lg font-extrabold text-[#169A00]">
                      In-House
                    </p>
                    <p className="text-[11px] font-medium text-slate-600">
                      X-Ray &amp; Scan
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5">
                    <p className="text-lg font-extrabold text-[#F97316]">
                      MVSc
                    </p>
                    <p className="text-[11px] font-medium text-slate-600">
                      Surgical Care
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick-Action Utility Strip */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "24/7 Emergency Call",
                sub: business.phone_display,
                href: `tel:${business.phone_href}`,
                icon: PhoneCall,
                accent: "text-[#F97316] bg-orange-50",
                external: true,
              },
              {
                title: "Book Visit Online",
                sub: "Same-day & planned slots",
                href: "/book-appointment",
                icon: Calendar,
                accent: "text-[#169A00] bg-emerald-50",
                external: false,
              },
              {
                title: "Directions to Sun City",
                sub: "Above Dwaraka Honda",
                href: business.map_directions_url,
                icon: MapPin,
                accent: "text-[#0077C8] bg-blue-50",
                external: true,
              },
              {
                title: "Pet Parent Portal",
                sub: "Records, Rx & Vaccines",
                href: "/portal",
                icon: ShieldCheck,
                accent: "text-[#0077C8] bg-blue-50",
                external: false,
              },
            ].map((item) => {
              const Icon = item.icon;
              const inner = (
                <>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.sub}
                    </p>
                  </div>
                </>
              );
              return item.external ? (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  {inner}
                </a>
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. HOSPITAL INTRODUCTION */}
      <section className="border-y border-slate-100 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <Badge variant="emerald" className="mb-4">
                  Sun City · Hydershakote · Bandlaguda Jagir
                </Badge>
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  Hospital-Grade Pet Care, Without Driving Across the City
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Located above Dwaraka Honda Showroom in Sun City, Dr.
                  Venky&apos;s Animal Hospital brings 24-hour emergency triage,
                  sterile surgical theatres, diagnostic imaging, and inpatient
                  wards right to West &amp; South-West Hyderabad pet parents.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/about-us"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077C8] hover:underline"
                  >
                    Read our hospital story <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Siren,
                  color: "text-[#F97316] bg-orange-50",
                  title: "Zero-Delay Emergency Triage",
                  desc: "Immediate oxygen, IV fluids, and trauma stabilisation 24 hours a day.",
                },
                {
                  icon: ScanLine,
                  color: "text-[#0077C8] bg-blue-50",
                  title: "Same-Visit Diagnostics",
                  desc: "Digital X-Ray, Ultrasound, and blood panels completed in minutes.",
                },
                {
                  icon: Bone,
                  color: "text-[#169A00] bg-emerald-50",
                  title: "MVSc Surgical Precision",
                  desc: "Orthopaedic fracture fixation & soft tissue surgery led by Dr. Venky.",
                },
                {
                  icon: ShieldCheck,
                  color: "text-[#0077C8] bg-blue-50",
                  title: "Digital Pet Parent Portal",
                  desc: "Access prescriptions, X-rays, blood reports & vaccine reminders online.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="p-5 hover:shadow-md">
                    <div
                      className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. VETERINARY SERVICES GRID */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <Badge variant="blue" className="mb-3">
                Comprehensive Clinical Care
              </Badge>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-4xl">
                Veterinary Services Under One Roof
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077C8] hover:underline"
            >
              View all 13 clinical services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <VeterinaryServicesShowcase
            services={services}
            phoneDisplay={business.phone_display}
            phoneHref={business.phone_href}
            maxItems={9}
          />
        </div>
      </section>

      {/* 4. SPECIALISED SURGERY & DIAGNOSTIC FACILITIES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 lg:grid-cols-2">
          {/* Surgery Showcase */}
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white">
            <Badge variant="orange" className="mb-4">
              MVSc Surgery &amp; Radiology
            </Badge>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Specialised Orthopaedic &amp; Soft Tissue Surgery
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              From complex fracture plating and pinning to life-saving pyometra,
              foreign-body retrieval, and C-sections—every procedure follows
              strict sterility, pre-anaesthetic screening, and multiparameter
              monitoring.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
              {[
                "Orthopaedic Fracture Plating, Pinning & FHO",
                "Emergency Pyometra & Foreign Body Surgery",
                "Pre-Surgical Blood Work & Multiparameter Monitoring",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#169A00] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/orthopaedic-surgery"
                className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
              >
                Orthopaedic Surgery
              </Link>
              <Link
                href="/soft-tissue-surgery"
                className="rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Soft Tissue Surgery
              </Link>
            </div>
          </div>

          {/* Diagnostics Showcase */}
          <div className="rounded-3xl border border-slate-200 bg-[#EFF6FF]/60 p-8">
            <Badge variant="blue" className="mb-4">
              In-House Pet Diagnostic Centre
            </Badge>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Digital X-Ray, Ultrasound &amp; Rapid Blood Lab
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              No waiting 24 hours for external lab couriers. Our in-house
              diagnostic wing delivers fast, accurate imaging and blood panels so
              your pet starts the right treatment immediately.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { label: "Digital X-Ray", href: "/digital-x-ray", icon: ScanLine },
                { label: "Ultrasound Scan", href: "/ultrasound-scanning", icon: Activity },
                { label: "Blood Tests (CBC/LFT)", href: "/blood-tests", icon: HeartPulse },
                { label: "Veterinary Lab", href: "/laboratory-services", icon: Microscope },
              ].map((d) => {
                const Icon = d.icon;
                return (
                  <Link
                    key={d.href}
                    href={d.href}
                    className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-white p-3.5 text-sm font-semibold text-slate-900 hover:border-[#0077C8] transition-colors"
                  >
                    <Icon className="h-4 w-4 text-[#0077C8] shrink-0" />
                    <span>{d.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEET OUR VETERINARY TEAM — EXECUTIVE SURGEON SPOTLIGHT */}
      {leadDoctor && (
        <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <Badge variant="emerald" className="mb-3">
                Verified Veterinary Leadership
              </Badge>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">
                Meet Our Lead Veterinary Surgeon
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Trusted by thousands of Hyderabad pet parents for complex surgery,
                diagnostics, and 24/7 critical care.
              </p>
            </div>

            <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-950 bg-gradient-to-br from-slate-950 via-slate-900 to-[#052e16] p-6 sm:p-10 text-white shadow-2xl ring-1 ring-white/10">
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl bg-slate-800 aspect-[4/4.3] ring-2 ring-[#169A00]/60 shadow-xl">
                    <img
                      src={leadDoctor.photo_url}
                      alt={`${leadDoctor.name} - ${leadDoctor.qualifications}`}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#169A00] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                        <Award className="h-3.5 w-3.5" />
                        Chief Surgeon &amp; Radiologist
                      </span>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0077C8]/25 border border-[#0077C8]/40 px-3 py-1 text-xs font-bold text-sky-200">
                      {leadDoctor.qualifications}
                    </span>
                    <span className="rounded-full bg-[#F97316]/20 border border-[#F97316]/40 px-3 py-1 text-xs font-bold text-orange-200">
                      24/7 Emergency On-Call
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-4xl font-extrabold !text-white tracking-tight">
                      {leadDoctor.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-emerald-400">
                      {leadDoctor.title} · {leadDoctor.experience_years}+ Years
                      Clinical Excellence
                    </p>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                    {leadDoctor.bio}
                  </p>

                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <div className="rounded-xl bg-white/10 border border-white/10 p-3 text-center">
                      <p className="text-lg font-extrabold text-white">
                        {leadDoctor.experience_years}+ Yrs
                      </p>
                      <p className="text-[11px] text-slate-300">Experience</p>
                    </div>
                    <div className="rounded-xl bg-white/10 border border-white/10 p-3 text-center">
                      <p className="text-lg font-extrabold text-emerald-400">
                        MVSc
                      </p>
                      <p className="text-[11px] text-slate-300">Surgery &amp; X-Ray</p>
                    </div>
                    <div className="rounded-xl bg-white/10 border border-white/10 p-3 text-center">
                      <p className="text-lg font-extrabold text-orange-400">
                        24/7
                      </p>
                      <p className="text-[11px] text-slate-300">Trauma Care</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {leadDoctor.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        Speaks {lang}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href={`/book-appointment?doctor=${leadDoctor.id}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#169A00] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/50 hover:bg-[#117A00] transition-colors"
                    >
                      <Calendar className="h-4 w-4" />
                      Book with {leadDoctor.name.split(" ")[0]}{" "}
                      {leadDoctor.name.split(" ")[1]}
                    </Link>
                    <Link
                      href="/doctors"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                    >
                      Full Team Profile
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. WHY CHOOSE DR. VENKY'S & FACILITIES GALLERY */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-4xl">
              Why Hyderabad Pet Parents Trust Dr. Venky&apos;s
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Built for clinical accuracy, calm pet handling, and 24/7
              accessibility.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Clock,
                title: "True 24/7 Care",
                desc: "Round-the-clock emergency readiness every day of the year.",
              },
              {
                icon: Award,
                title: "MVSc Expertise",
                desc: "Post-graduate specialisation in Veterinary Surgery & Radiology.",
              },
              {
                icon: Stethoscope,
                title: "Complete Diagnostics",
                desc: "Digital X-Ray, Ultrasound, and blood tests in-house.",
              },
              {
                icon: Syringe,
                title: "Fear-Free Handling",
                desc: "Separate calm care for dogs, cats, and post-op ICU patients.",
              },
            ].map((w) => {
              const Icon = w.icon;
              return (
                <Card key={w.title} className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF3] text-[#169A00]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{w.desc}</p>
                </Card>
              );
            })}
          </div>

          {/* Hospital Clinical Wings & Species Care */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-5">
              <Badge variant="blue">Inside Our Sun City Hospital</Badge>
              <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Dedicated Clinical Wings &amp; Equipment
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 text-sm">
                {[
                  {
                    title: "Sterile Operation Theatre",
                    desc: "Multiparameter ECG/SpO2/NIBP monitoring for orthopaedic & soft tissue surgery.",
                  },
                  {
                    title: "Radiology & Ultrasound Suite",
                    desc: "In-house Digital X-Ray and real-time abdominal/pregnancy ultrasonography.",
                  },
                  {
                    title: "24/7 ICU & Isolation Ward",
                    desc: "Precision IV infusion pumps, oxygen support & separate Parvo isolation.",
                  },
                  {
                    title: "Rapid In-House Blood Lab",
                    desc: "Same-visit CBC, Liver/Kidney panels, tick fever tests & microscopy.",
                  },
                ].map((wing) => (
                  <div
                    key={wing.title}
                    className="rounded-2xl border border-slate-200 bg-white p-4"
                  >
                    <p className="font-bold text-slate-900">{wing.title}</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {wing.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <Badge variant="emerald">Compassionate Multi-Species Care</Badge>
              <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Pets We Treat &amp; Areas Served
              </h3>
              <div className="space-y-2.5 text-sm text-slate-700">
                <p>
                  <strong>Dogs &amp; Puppies:</strong> Emergency trauma,
                  orthopaedic &amp; soft tissue surgery, tick fever care,
                  DHPPiL/Rabies vaccination &amp; dental scaling.
                </p>
                <p>
                  <strong>Cats &amp; Kittens:</strong> Calm feline consultations,
                  FVRCP vaccination, urinary blockage emergency care &amp;
                  spay/neuter.
                </p>
                <p>
                  <strong>Birds &amp; Small Pets:</strong> Wellness exams, wing/beak
                  care, and supportive nutrition guidance.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Conveniently Serving Hyderabad
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Sun City",
                    "Hydershakote",
                    "Bandlaguda Jagir",
                    "Langar House",
                    "Gandipet",
                    "Manikonda",
                    "Narsingi",
                    "Kokapet",
                    "Rajendranagar",
                    "Attapur",
                  ].map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED REVIEWS & TESTIMONIALS */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <Badge variant="emerald" className="mb-3">
                {reviews.rating.toFixed(1)}★ on {reviews.source_label} ·{" "}
                {reviews.total_reviews}+ Reviews
              </Badge>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-4xl">
                Trusted by Pet Parents Across Hyderabad
              </h2>
            </div>
            <a
              href={reviews.profile_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#0077C8] hover:underline"
            >
              Read all reviews on Google →
            </a>
          </div>

          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS (AEO) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <Badge variant="blue" className="mb-3">
              Quick Clinical Answers
            </Badge>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-4xl">
              Frequently Asked Veterinary Questions
            </h2>
          </div>
          <Accordion
            items={featuredFaqs.map((f) => ({
              id: f.id,
              question: f.question,
              directAnswer: f.direct_answer,
              detailedAnswer: f.detailed_answer,
            }))}
          />
          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077C8] hover:underline"
            >
              View all veterinary FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. PET CARE EDUCATIONAL ARTICLES */}
      <section className="border-t border-slate-100 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <Badge variant="emerald" className="mb-3">
                Doctor-Reviewed Pet Guides
              </Badge>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-4xl">
                Pet Health &amp; Care Blog
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-[#0077C8] hover:underline"
            >
              All articles →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <Badge variant="blue" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0077C8] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500">
                  Reviewed by {post.reviewer_name} ({post.reviewer_credentials})
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LOCATION, GOOGLE MAPS & EMERGENCY BANNER */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <Badge variant="emerald">Visit Our Sun City Hospital</Badge>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Easy Access from Sun City, Hydershakote, Bandlaguda &amp;
                Gandipet
              </h2>
              <div className="space-y-3 text-sm text-slate-600">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-5 w-5 shrink-0 text-[#169A00] mt-0.5" />
                  <span>{business.operational_address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 shrink-0 text-[#0077C8]" />
                  <span className="font-semibold text-slate-900">
                    {business.operating_hours}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <PhoneCall className="h-5 w-5 shrink-0 text-[#F97316]" />
                  <a
                    href={`tel:${business.phone_href}`}
                    className="font-mono font-bold text-slate-900 hover:text-[#F97316]"
                  >
                    {business.phone_display}
                  </a>
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={business.map_directions_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0077C8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#005A99]"
                >
                  <MapPin className="h-4 w-4" />
                  Get Driving Directions
                </a>
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Book Visit
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm h-[360px]">
                <iframe
                  title="Dr. Venky's Animal Hospital Location Map"
                  src={business.map_embed_url}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Emergency Contact Banner */}
          <div className="relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-[#F97316] to-[#EA580C] p-8 text-white shadow-lg sm:p-10">
            <div className="pointer-events-none absolute inset-0 paw-pattern-dark" />
            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-orange-100">
                  24/7 Emergency Helpline
                </p>
                <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                  Pet Emergency? Do Not Wait for an Online Form.
                </h2>
                <p className="text-sm text-orange-50">
                  Call our Sun City veterinary emergency desk right now so our
                  doctor and trauma team are ready the moment you arrive.
                </p>
              </div>
              <a
                href={`tel:${business.phone_href}`}
                className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-base font-extrabold text-[#C2410C] shadow-md hover:bg-orange-50 transition-colors"
              >
                <PhoneCall className="h-5 w-5" />
                Call {business.phone_display} Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
