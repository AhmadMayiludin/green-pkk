"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service if needed
    console.error("Runtime exception caught:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-cream/10 relative overflow-hidden py-16">
      {/* Background glow spot */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />

      <Container className="max-w-md text-center flex flex-col items-center gap-6 relative z-10">
        {/* Warning Icon card */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="p-5 rounded-full bg-red-50 text-red-600 shadow-inner mb-2 border border-red-100"
        >
          <AlertTriangle className="h-16 w-16 stroke-[1.5]" />
        </motion.div>

        {/* Error Code Tag */}
        <span className="bg-red-50 text-red-700 border border-red-100 rounded-full px-4 py-1 text-xs font-black uppercase font-heading tracking-widest">
          Sistem Error
        </span>

        {/* Description message */}
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-extrabold tracking-tight font-heading text-text leading-tight">
            Terjadi Kesalahan
          </h2>
          <p className="text-sm text-secondary font-body leading-relaxed max-w-sm mt-1">
            Maaf, sistem mendeteksi kendala pemuatan data sementara. Coba muat ulang halaman ini atau hubungi admin jika kendala berlanjut.
          </p>
        </div>

        {/* Action Buttons: Retry & Home */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4">
          <Button
            onClick={() => reset()}
            className="rounded-full bg-primary hover:bg-dark text-white font-heading font-bold w-full flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 duration-200 cursor-pointer"
          >
            <RotateCcw className="h-4.5 w-4.5" />
            Coba Lagi
          </Button>

          <Link href="/" className="w-full sm:w-auto">
            <Button
              variant="outline"
              className="rounded-full border-neutral-300 hover:bg-neutral-50 text-text font-heading font-bold w-full flex items-center justify-center gap-2 transition-transform active:scale-95 duration-200"
            >
              <Home className="h-4.5 w-4.5 text-primary" />
              Kembali ke Beranda
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
