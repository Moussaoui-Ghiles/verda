"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium rounded transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-living-green focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          {
            "bg-forest-black text-raw-linen hover:bg-deep-moss active:scale-[0.98]":
              variant === "primary",
            "bg-aged-brass text-forest-black hover:bg-aged-brass/90 active:scale-[0.98]":
              variant === "secondary",
            "bg-transparent text-forest-black hover:bg-warm-stone":
              variant === "ghost",
            "border border-clay text-forest-black hover:border-forest-black bg-transparent":
              variant === "outline",
          },
          {
            "px-4 py-2 text-sm": size === "sm",
            "px-6 py-3 text-sm": size === "md",
            "px-8 py-4": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
