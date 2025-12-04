"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-forest-black mb-2"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "w-full px-4 py-3 bg-warm-stone border border-clay rounded",
            "text-forest-black placeholder:text-sage/50",
            "focus:outline-none focus:border-living-green transition-colors",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-terracotta focus:border-terracotta",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-terracotta">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
