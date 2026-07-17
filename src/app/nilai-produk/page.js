import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import EconomyHero from "@/components/economy/EconomyHero";
import EconomyDashboard from "@/components/economy/EconomyDashboard";
import EconomyTable from "@/components/economy/EconomyTable";
import EconomyChart from "@/components/economy/EconomyChart";
import EconomyInsight from "@/components/economy/EconomyInsight";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Nilai Ekonomi Produk",
  description: "Pelajari perhitungan nilai ekonomi ecobrick Desa Setiajaya. Temukan data total produksi, rincian biaya pengeluaran, tabel log audit QC, serta analisis surplus keuangan.",
  keywords: [
    "Nilai ekonomi ecobrick",
    "Dashboard keuangan ecobrick",
    "Pembiayaan daur ulang",
    "Harga jual bangku modular",
    "Penghematan kas desa",
    "Analisis tren daur ulang"
  ],
  openGraph: {
    title: "Analisis Nilai Ekonomi Ecobrick - Green PKK Setiajaya",
    description: "Evaluasi efisiensi pengeluaran program ecobrick, rasio distribusi furniture modular, dan rekapitulasi data gotong royong keuangan warga.",
    locale: "id_ID",
    type: "website",
  },
};

export default function NilaiProdukPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Banner */}
      <EconomyHero />

      {/* Section 1: Dashboard Ringkasan */}
      <EconomyDashboard />

      {/* Section 2: Tabel Log Produksi */}
      <EconomyTable />

      {/* Section 3: Grafik SVG */}
      <EconomyChart />

      {/* Section 4: Analisis Insight */}
      <EconomyInsight />

      {/* Section 5: CTA - Pelajari Ecobrick */}
      <section className="py-16 bg-gradient-to-b from-[#FAF8F3] to-white relative z-10 overflow-hidden border-t border-neutral-100/50">
        <Container className="max-w-4xl">
          <Card 
            className="p-8 md:p-12 bg-white border border-primary/10 shadow-lg rounded-[24px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
          >
            {/* Background elements */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-soft/30 rounded-full blur-[40px] pointer-events-none" />

            <div className="flex flex-col gap-2 md:text-left text-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-primary font-heading flex items-center gap-1.5 justify-center md:justify-start">
                <BookOpen className="h-3.5 w-3.5" />
                Modul Pembuatan & Standar
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight font-heading text-text leading-tight mt-1">
                Tertarik Belajar Membuat Ecobrick Standardisasi?
              </h3>
              <p className="text-xs sm:text-sm text-secondary font-body leading-relaxed max-w-lg">
                Demi memperoleh produk bernilai kokoh tahan berat, ketahui tutorial langkah demi langkah mengemas botol dengan kerapatan minimal 200 gram per botol di halaman Panduan.
              </p>
            </div>

            <div className="shrink-0">
              <Link href="/panduan" className="inline-block">
                <Button 
                  size="lg" 
                  className="rounded-full bg-primary hover:bg-dark text-white font-heading font-bold flex items-center gap-2 shadow-sm transition-transform active:scale-95 duration-200"
                >
                  Pelajari Panduan
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
              </Link>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
