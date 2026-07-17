"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({ children, className, ...props }) {
  return (
    <div className={cn("space-y-4 w-full", className)} {...props}>
      {children}
    </div>
  );
}

export function AccordionItem({ value, title, children, openValue, onToggle, className, ...props }) {
  const isOpen = openValue === value;

  return (
    <div 
      className={cn(
        "border border-neutral-100 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300", 
        className
      )} 
      {...props}
    >
      <button
        type="button"
        onClick={() => onToggle(value)}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left font-heading font-semibold text-text hover:text-primary transition-colors focus:outline-none"
      >
        <span className="text-base sm:text-lg">{title}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="shrink-0 p-1.5 rounded-full bg-neutral-50 text-text/60 group-hover:text-primary transition-colors"
        >
          <ChevronDown className="h-4.5 w-4.5" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
          >
            <div className="p-5 md:p-6 pt-0 border-t border-neutral-50/50 bg-white font-body text-sm leading-relaxed text-secondary">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
