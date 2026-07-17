"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf, ArrowLeft, Home } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-cream/10 relative overflow-hidden py-16">
      {/* Decorative background glow circles */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-soft/20 rounded-full blur-[100px] pointer-events-none" />

      <Container className="max-w-md text-center flex flex-col items-center gap-6 relative z-10">
        {/* Floating animated leaf icon */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="p-5 rounded-full bg-soft text-primary shadow-inner mb-2"
        >
          <Leaf className="h-16 w-16 stroke-[1.5]" />
        </motion.div>

        {/* Error Code Tag */}
        <span className="bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1 text-xs font-black uppercase font-heading tracking-widest">
          Error 404
        </span>

        {/* Text descriptions */}
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-extrabold tracking-tight font-heading text-text leading-tight">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-sm text-secondary font-body leading-relaxed max-w-sm mt-1">
            Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan ke alamat lain. Silakan periksa kembali tautan Anda.
          </p>
        </div>

        {/* Navigation Action Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/" className="w-full sm:w-auto">
            <Button
              className="rounded-full bg-primary hover:bg-dark text-white font-heading font-bold w-full flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 duration-200"
            >
              <Home className="h-4.5 w-4.5" />
              Kembali ke Beranda
            </Button>
          </Link>
        </motion.div>
      </Container>
    </div>
  );
}
