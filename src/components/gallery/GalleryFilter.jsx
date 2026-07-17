"use client";

import React from "react";
import { galleryFilters } from "@/data/galleryData";

export default function GalleryFilter({ activeCategory, onSelectCategory }) {
  return (
    <div className="w-full flex justify-center py-6 border-b border-neutral-100/50 bg-white sticky top-16 z-20">
      {/* Scrollable list */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-4 max-w-full justify-start sm:justify-center whitespace-nowrap scroll-smooth">
        {galleryFilters.map((filter) => {
          const isActive = activeCategory === filter.id;
          return (
            <button
              key={filter.id}
              onClick={() => onSelectCategory(filter.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold font-heading transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/10 scale-102"
                  : "bg-neutral-50 hover:bg-neutral-100 text-secondary border border-neutral-200/40"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
