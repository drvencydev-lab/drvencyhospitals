import React from "react";
import { cn } from "@/lib/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "emergency"
    | "outline"
    | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-[#169A00] text-white hover:bg-[#117A00] shadow-sm focus-visible:ring-[#169A00]",
      secondary:
        "bg-[#0077C8] text-white hover:bg-[#005A99] shadow-sm focus-visible:ring-[#0077C8]",
      emergency:
        "bg-[#F97316] text-white hover:bg-[#C2410C] shadow-md focus-visible:ring-[#F97316]",
      outline:
        "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus-visible:ring-[#0077C8]",
      ghost:
        "bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-9 px-3.5 text-sm rounded-lg",
      md: "h-11 px-5 text-sm font-semibold rounded-xl",
      lg: "h-12 px-6 text-base font-semibold rounded-xl",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
