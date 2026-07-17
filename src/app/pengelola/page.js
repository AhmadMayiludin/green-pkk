import React from "react";
import OrgHero from "@/components/org/OrgHero";
import OrgProfile from "@/components/org/OrgProfile";
import OrganizationChart from "@/components/org/OrganizationChart";
import PokjaAccordion from "@/components/org/PokjaAccordion";

export const metadata = {
  title: "Struktur Pengurus TP PKK Desa Setiajaya",
  description: "Struktur organisasi resmi, nomor Surat Keputusan (SK) penetapan, dasar hukum gerakan, beserta keanggotaan Kelompok Kerja (POKJA) I - IV Tim Penggerak PKK Desa Setiajaya.",
  keywords: [
    "Struktur PKK Desa Setiajaya",
    "Pengurus TP PKK Setiajaya",
    "Pokja I PKK",
    "Pokja II PKK",
    "Pokja III PKK",
    "Pokja IV PKK",
    "SK TP PKK Desa Setiajaya",
    "Green PKK Setiajaya"
  ],
  openGraph: {
    title: "Struktur Pengurus TP PKK Desa Setiajaya",
    description: "Detail susunan panitia resmi, legalitas surat keputusan penetapan, bagan struktur organisasi 3 level, dan susunan kelompok kerja Desa Setiajaya.",
    locale: "id_ID",
    type: "website",
  },
};

export default function PengelolaPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Banner */}
      <OrgHero />

      {/* Section: Profil Organisasi */}
      <OrgProfile />

      {/* Section: Bagan Struktur Organisasi */}
      <OrganizationChart />

      {/* Section: Accordion Kelompok Kerja (POKJA) */}
      <PokjaAccordion />
    </div>
  );
}
