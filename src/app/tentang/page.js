import React from "react";
import AboutHero from "@/components/about/AboutHero";
import BackgroundSection from "@/components/about/BackgroundSection";
import VisionMission from "@/components/about/VisionMission";
import Objectives from "@/components/about/Objectives";
import Benefits from "@/components/about/Benefits";
import TimelineProgram from "@/components/about/TimelineProgram";

export const metadata = {
  title: "Tentang Kami",
  description: "Pelajari visi, misi, pilar aksi, dan rincian timeline program kerja KKN UBP Karawang 2026 dalam mereduksi sampah plastik lewat ecobrick di Desa Setiajaya.",
  keywords: [
    "Visi Misi Green PKK Setiajaya",
    "KKN UBP Karawang 2026",
    "Latar Belakang Ecobrick",
    "Manfaat Ecobrick Desa",
    "Tujuan Program Daur Ulang",
    "Timeline Kegiatan KKN Setiajaya"
  ],
  openGraph: {
    title: "Tentang Green PKK Setiajaya - Inovasi Ecobrick",
    description: "Informasi utuh mengenai profil, tujuan kemasyarakatan, visi misi, serta jadwal fase program peduli limbah Desa Setiajaya.",
    locale: "id_ID",
    type: "website",
  },
};

export default function TentangPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Banner */}
      <AboutHero />

      {/* Section 1: Latar Belakang */}
      <BackgroundSection />

      {/* Section 2: Visi dan Misi */}
      <VisionMission />

      {/* Section 3: Tujuan Program */}
      <Objectives />

      {/* Section 4: Manfaat Program */}
      <Benefits />

      {/* Section 5: Timeline Program */}
      <TimelineProgram />
    </div>
  );
}
