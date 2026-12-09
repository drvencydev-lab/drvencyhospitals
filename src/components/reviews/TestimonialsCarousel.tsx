"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TestimonialItem } from "@/lib/cms/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = testimonials.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, total]);

  if (total === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Show up to 3 cards wrapping smoothly around the array
  const visibleCount = Math.min(3, total);
  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    return testimonials[(index + offset) % total];
  });

  return (
    <div
      className="relative space-y-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Controls */}
      {total > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-slate-500">
            Showing {index + 1} of {total} verified pet parent stories
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-[#0077C8] hover:text-[#0077C8] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-[#0077C8] hover:text-[#0077C8] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Carousel Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((t, pos) => (
          <Card
            key={`${t.id}-${pos}`}
            className={cn(
              "flex flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
              pos === 1 ? "hidden md:flex" : "",
              pos === 2 ? "hidden lg:flex" : ""
            )}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-slate-200" />
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                &ldquo;{t.content}&rdquo;
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-xs font-extrabold text-[#0077C8]">
                  {t.author_name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">
                    {t.author_name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {t.pet_name}
                  </p>
                </div>
              </div>
              <Badge variant="slate" className="shrink-0 text-[10px]">
                {t.source}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination Dots */}
      {total > 1 && (
        <div
          className="flex items-center justify-center gap-2 pt-1"
          role="tablist"
          aria-label="Testimonial slides"
        >
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show review ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all cursor-pointer",
                i === index
                  ? "w-7 bg-[#0077C8]"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
