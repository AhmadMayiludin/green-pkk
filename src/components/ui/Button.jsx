import React from "react";
import { cn } from "@/lib/utils";

export default function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]";

  const variants = {
    default: "bg-primary text-white hover:bg-dark shadow-sm hover:shadow-md",
    secondary: "bg-soft text-dark hover:bg-soft/80 border border-primary/10",
    outline: "border border-neutral-300 bg-transparent text-text hover:bg-neutral-50 hover:text-dark",
    ghost: "hover:bg-neutral-50 text-text hover:text-dark",
    link: "text-primary underline-offset-4 hover:underline bg-transparent",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3 text-xs",
    lg: "h-11 rounded-lg px-8 py-3 text-base",
    icon: "h-10 w-10",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
