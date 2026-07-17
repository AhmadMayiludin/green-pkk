"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Home, Image as ImageIcon } from "lucide-react";
import Container from "../layout/Container";

export default function GalleryHero() {
  return (
    <section className="relative bg-gradient-to-b from-[#FAF8F3] to-white py-12 md:py-16 border-b border-neutral-100 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-soft/20 rounded-full blur-[80px] pointer-events-none" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center gap-3"
        >
          {/* Section Indicator */}
          <div className="bg-soft text-primary px-3 py-1 rounded-full text-xs font-bold font-heading flex items-center gap-1.5 border border-primary/10">
            <ImageIcon className="h-3.5 w-3.5" />
            <ChevronRight className="h-2 w-2 text-primary/40" />
            <span className="text-[10px] tracking-wide uppercase">Album Galeri</span>
          </div>

          {/* Page Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-text leading-tight mt-1">
            Dokumentasi Green PKK Setiajaya
          </h1>

          {/* Subtitle */}
          <p className="text-sm font-body text-secondary max-w-xl leading-relaxed mt-1">
            Galeri visual lengkap kumpulan foto-foto aksi sosialisasi, pelatihan pembuatan ecobrick standar, perakitan, dan produk hasil karya dari warga.
          </p>

          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-secondary font-body mt-3">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
              Beranda
            </Link>
            <ChevronRight className="h-3 w-3 text-secondary/30 shrink-0" />
            <span className="text-primary font-medium">Galeri</span>
          </nav>
        </motion.div>
      </Container>
    </section>
  );
}
