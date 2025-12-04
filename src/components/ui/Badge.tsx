import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "muted";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium rounded-full",
        {
          "bg-living-green/10 text-living-green": variant === "default",
          "bg-living-green text-raw-linen": variant === "success",
          "bg-terracotta/10 text-terracotta": variant === "warning",
          "bg-clay text-sage": variant === "muted",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
