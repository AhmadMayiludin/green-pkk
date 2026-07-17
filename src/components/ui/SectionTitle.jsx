import React from "react";
import { cn } from "@/lib/utils";

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 mb-10 md:mb-12",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
      {...props}
    >
      <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl font-heading">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base text-secondary leading-relaxed font-body mt-1">
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "h-1.5 w-16 bg-primary rounded-full mt-2",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
