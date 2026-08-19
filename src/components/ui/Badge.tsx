import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "outline" | "success";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  children,
  className,
  variant = "default",
  size = "sm",
  dot = false,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-white/[0.04] text-neutral-300 border-white/[0.08]",
    accent: "bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/30",
    outline: "bg-transparent text-neutral-400 border-white/[0.12]",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  };

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-0.5 tracking-wider uppercase",
    md: "text-xs px-3 py-1 tracking-wider uppercase",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-mono font-medium transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "accent"
              ? "bg-[#00F0FF] animate-pulse"
              : variant === "success"
              ? "bg-emerald-400 animate-ping"
              : "bg-neutral-400"
          )}
        />
      )}
      {children}
    </span>
  );
}
