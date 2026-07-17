import React from "react";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import ActivityHero from "@/components/activity/ActivityHero";
import ActivityTimeline from "@/components/activity/ActivityTimeline";
import ActivityCards from "@/components/activity/ActivityCards";
import ActivityStats from "@/components/activity/ActivityStats";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Kegiatan Ecobrick",
  description: "Ikuti lini masa aksi sosial kami di Desa Setiajaya, dokumentasi pelatihan pembuatan ecobrick bersama warga, serta statistik hasil kontes produk daur ulang.",
  keywords: [
    "Kegiatan Green PKK Setiajaya",
    "KKN UBP Karawang Setiajaya",
    "Aksi sosial ecobrick",
    "Pelatihan pembuatan ecobrick",
    "Timbangan sampah botol",
    "Evaluasi produk daur ulang"
  ],
  openGraph: {
    title: "Kegiatan Green PKK Setiajaya - KKN UBP Karawang 2026",
    description: "Dokumentasi program kerja, lini masa pencapaian, dan laporan kegiatan bank sampah ecobrick bersama kader PKK.",
    locale: "id_ID",
    type: "website",
  },
};

export default function KegiatanPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Banner */}
      <ActivityHero />

      {/* Section 1: Timeline Pelaksanaan */}
      <ActivityTimeline />

      {/* Section 2: Cards Kegiatan */}
      <ActivityCards />

      {/* Section 3: Statistik */}
      <ActivityStats />

      {/* Section 4: CTA - Lihat Galeri */}
      <section className="py-16 bg-gradient-to-b from-[#FAF8F3] to-white relative z-10 overflow-hidden border-t border-neutral-100/50">
        <Container className="max-w-4xl">
          <Card 
            className="p-8 md:p-12 bg-white border border-primary/10 shadow-lg rounded-[24px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
          >
            {/* Visual background accents */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-soft/30 rounded-full blur-[40px] pointer-events-none" />

            <div className="flex flex-col gap-2 md:text-left text-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-primary font-heading flex items-center gap-1.5 justify-center md:justify-start">
                <ImageIcon className="h-3.5 w-3.5" />
                Koleksi Visual Dokumentasi
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight font-heading text-text leading-tight mt-1">
                Ingin Lihat Dokumentasi Foto Lebih Lengkap?
              </h3>
              <p className="text-xs sm:text-sm text-secondary font-body leading-relaxed max-w-lg">
                Jelajahi seluruh galeri foto proses sosialisasi, pelatihan pengisian botol kencang, hingga kemeriahan serah terima produk taman ecobrick.
              </p>
            </div>

            <div className="shrink-0">
              <Link href="/galeri" className="inline-block">
                <Button 
                  size="lg" 
                  className="rounded-full bg-primary hover:bg-dark text-white font-heading font-bold flex items-center gap-2 shadow-sm transition-transform active:scale-95 duration-200"
                >
                  Lihat Galeri Foto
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
