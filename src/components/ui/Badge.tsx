import React from "react";
import { cn } from "@/lib/cn";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "emerald" | "blue" | "orange" | "slate" | "red";
}

export function Badge({
  className,
  variant = "emerald",
  ...props
}: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    emerald: "bg-[#ECFDF3] text-[#117A00] border-[#169A00]/20",
    blue: "bg-[#EFF6FF] text-[#005A99] border-[#0077C8]/20",
    orange: "bg-[#FFF7ED] text-[#C2410C] border-[#F97316]/25",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    red: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
