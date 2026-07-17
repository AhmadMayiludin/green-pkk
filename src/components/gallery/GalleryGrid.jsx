/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, CameraOff, Sparkles } from "lucide-react";
import { Card } from "../ui/Card";

export default function GalleryGrid({ images, onImageClick }) {
  return (
    <div className="w-full py-12">
      <AnimatePresence mode="popLayout">
        {images.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-md mx-auto"
          >
            {/* Empty State Banner */}
            <div className="p-4 rounded-full bg-cream text-primary/40 mb-5 animate-pulse">
              <CameraOff className="h-10 w-10" />
            </div>
            <h4 className="font-bold text-lg text-text font-heading">
              Dokumentasi Tidak Ditemukan
            </h4>
            <p className="text-xs sm:text-sm text-secondary/80 font-body leading-relaxed mt-2">
              Tidak ada dokumentasi foto untuk kategori khusus ini saat ini. Kami akan memperbarui konten setelah kegiatan berikutnya dilaksanakan.
            </p>
          </motion.div>
        ) : (
          <motion.div 
            layout 
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 w-full"
          >
            {images.map((image, index) => (
              <motion.div
                layout
                key={image.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 } }
                transition={{ duration: 0.3 }}
                className="break-inside-avoid block relative rounded-3xl overflow-hidden group shadow-sm hover:shadow-xl cursor-pointer border border-neutral-100 bg-neutral-50"
                onClick={() => onImageClick(index)}
              >
                {/* Image Wrapper */}
                <GridImageItem src={image.src} alt={image.title} />

                {/* Cover Overlay Info */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="flex flex-col gap-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {/* Category Label */}
                    <span className="bg-primary/20 text-soft rounded-full px-2.5 py-0.5 text-[9px] font-bold font-heading uppercase tracking-wide w-fit border border-primary/20">
                      {image.category}
                    </span>

                    {/* Date */}
                    <span className="text-[10px] text-white/60 font-body font-medium mt-1">
                      {image.date}
                    </span>

                    {/* Title */}
                    <h5 className="font-bold text-sm sm:text-base text-white font-heading mt-0.5 line-clamp-1">
                      {image.title}
                    </h5>

                    {/* Zoom Icon indicator */}
                    <div className="flex items-center gap-1 text-[10px] font-bold text-primary font-heading mt-3 uppercase tracking-wide">
                      <ZoomIn className="h-4.5 w-4.5" />
                      <span>Perbesar Foto</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponent: Image renderer with skeleton loaders
function GridImageItem({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full overflow-hidden bg-neutral-100 min-h-[160px]">
      {!loaded && (
        <div className="absolute inset-0 bg-neutral-100 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      )}

      {/* Grid item sizing: height varies using responsive styling or actual images */}
      <img
        src={src}
        alt={alt}
        className={`w-full h-auto object-cover transition-transform duration-400 group-hover:scale-103 ${
          loaded ? "opacity-100 filter blur-0" : "opacity-0 filter blur-sm"
        }`}
        onLoad={() => setLoaded(true)}
        loading="lazy"
      />
    </div>
  );
}
