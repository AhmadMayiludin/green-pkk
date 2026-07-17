"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Play, Film, AlertCircle } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";

export default function GalleryVideo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden border-t border-neutral-100/50">
      {/* Background visual light */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-soft/[0.15] rounded-full blur-[100px] pointer-events-none" />

      <Container className="max-w-4xl">
        <SectionTitle
          title="Dokumentasi Video Aktivitas"
          subtitle="Tonton aksi kerja sama kader PKK Desa Setiajaya bersama mahasiswa KKN UBP Karawang dalam gerakan go-green."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ type: "spring", stiffness: 85, damping: 18, delay: 0.1 }}
          className="mt-12"
        >
          <Card 
            className="relative aspect-video w-full rounded-[24px] overflow-hidden border border-neutral-100/50 shadow-xl group cursor-pointer"
            onClick={() => setIsPlaying(true)}
          >
            {/* If user clicks Play, show player loading mock inside, otherwise normal thumbnail */}
            {isPlaying ? (
              <div className="absolute inset-0 bg-dark text-white flex flex-col items-center justify-center p-8 text-center select-none">
                <AlertCircle className="h-12 w-12 text-primary animate-bounce mb-4" />
                <h5 className="font-bold text-base sm:text-lg font-heading">
                  Memuat Dokumentasi Video KKN...
                </h5>
                <p className="text-xs text-white/60 font-body leading-relaxed max-w-sm mt-1">
                  Video sedang dialihkan ke server media lokal Desa Setiajaya. Hubungkan koneksi internet Anda untuk streaming pemutaran.
                </p>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlaying(false);
                  }}
                  className="mt-6 bg-white/10 hover:bg-white/20 text-white font-heading font-medium text-xs px-4 py-2 rounded-full border border-white/10 transition-colors"
                >
                  Kembali ke Sampul
                </button>
              </div>
            ) : (
              <>
                {/* Visual Video Cover Thumbnail */}
                <Image
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
                  alt="Video Dokumentasi Aksi Hijau Setiajaya"
                  fill
                  className="object-cover transition-transform duration-750 group-hover:scale-103"
                  sizes="(max-width: 768px) 100vw, 80vw"
                />

                {/* Cover Overlay blur */}
                <div className="absolute inset-0 bg-dark/45 group-hover:bg-dark/50 transition-colors duration-300" />

                {/* Centered Play Button mockup */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20">
                  {/* Floating ring layout */}
                  <div className="h-16 w-16 ring-4 ring-white/30 rounded-full bg-primary flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 active:scale-95">
                    <Play className="h-6 w-6 fill-white text-white translate-x-0.5" />
                  </div>
                  
                  {/* Title & subtitle label */}
                  <div className="flex flex-col gap-1 items-center mt-6 text-center px-4 pointer-events-none">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#E8F5E9]/80 font-heading flex items-center gap-1.5 justify-center">
                      <Film className="h-3 w-3" />
                      Video Liputan Program KKN 2026
                    </span>
                    <h4 className="font-extrabold text-base sm:text-xl font-heading leading-tight mt-1">
                      Kisah Kolaborasi Hijau & Bank Sampah Ecobrick
                    </h4>
                  </div>
                </div>

                {/* Bottom Duration bar mockup */}
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-heading font-extrabold text-white/90">
                  Durasi: 04:12 Menit
                </div>
              </>
            )}
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
