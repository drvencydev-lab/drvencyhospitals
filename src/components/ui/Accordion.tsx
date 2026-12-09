"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItemData {
  id: string;
  question: string;
  directAnswer: string;
  detailedAnswer?: string;
}

export function Accordion({ items }: { items: AccordionItemData[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-colors hover:border-slate-300"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-slate-900 cursor-pointer"
            >
              <span className="text-base">{item.question}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200",
                  isOpen && "rotate-180 text-[#0077C8]"
                )}
              />
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 bg-slate-50/60 px-6 py-4 text-sm leading-relaxed text-slate-700 space-y-2">
                <p className="font-medium text-slate-900">{item.directAnswer}</p>
                {item.detailedAnswer && <p>{item.detailedAnswer}</p>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
