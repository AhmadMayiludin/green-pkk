/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Calendar, Tag } from "lucide-react";

export default function GalleryLightbox({
  isOpen,
  image,
  onClose,
  onPrev,
  onNext,
}) {
  // ESC and Arrow Key handling
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Disable window scroll when open
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !image) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-sm select-none">
        
        {/* Backdrop Close Click area */}
        <div className="absolute inset-0 z-10" onClick={onClose} />

        {/* Head Bar: Title & Close Button */}
        <div className="relative z-30 p-4 sm:p-6 flex items-center justify-between text-white bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex flex-col max-w-[80%] md:text-left text-left">
            <span className="text-[10px] sm:text-xs font-bold font-heading text-primary uppercase tracking-widest flex items-center gap-1">
              <Tag className="h-3 w-3" />
              {image.category}
            </span>
            <h4 className="font-extrabold text-sm sm:text-lg font-heading tracking-tight mt-1 line-clamp-1">
              {image.title}
            </h4>
          </div>

          <button 
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white cursor-pointer"
            aria-label="Tutup Galeri"
          >
            <X className="h-5.5 w-5.5" />
          </button>
        </div>

        {/* Center Panel: Image Slide & Left/Right Arrows */}
        <div className="relative flex-grow flex items-center justify-center p-4 z-20">
          {/* Left Arrow */}
          <button 
            onClick={onPrev}
            className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer active:scale-95 transition-transform z-35"
            aria-label="Foto Sebelumnya"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Large Image Frame */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="max-w-full max-h-[70vh] flex justify-center items-center relative"
          >
            <img 
              src={image.src} 
              alt={image.title} 
              className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/5"
            />
          </motion.div>

          {/* Right Arrow */}
          <button 
            onClick={onNext}
            className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer active:scale-95 transition-transform z-35"
            aria-label="Foto Selanjutnya"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Footer Area: Meta & Instruction */}
        <div className="relative z-30 p-4 sm:p-6 text-white text-center bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center gap-2">
          {/* Date */}
          <div className="flex items-center gap-1.5 text-xs text-white/50 font-body">
            <Calendar className="h-3.5 w-3.5" />
            <span>Dokumentasi pada {image.date}</span>
          </div>

          {/* Instructions */}
          <p className="text-[10px] font-bold text-white/30 font-heading uppercase tracking-wide hidden sm:block">
            Gunakan tombol panah &larr; &rarr; pada keyboard atau klik panah untuk berpindah foto
          </p>
        </div>

      </div>
    </AnimatePresence>
  );
}
