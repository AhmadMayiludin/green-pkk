import React from "react";
import { cn } from "@/lib/utils";

export default function Badge({
  className,
  variant = "default",
  ...props
}) {
  const baseStyles = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2";

  const variants = {
    default: "bg-primary text-white border-transparent",
    secondary: "bg-secondary text-white border-transparent",
    soft: "bg-soft text-dark border-transparent",
    outline: "text-text border border-neutral-200",
  };

  return (
    <div
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    />
  );
}
