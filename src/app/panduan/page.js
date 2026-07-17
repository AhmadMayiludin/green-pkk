import React from "react";
import GuideHero from "@/components/guide/GuideHero";
import GuideTimeline from "@/components/guide/GuideTimeline";
import GuideTips from "@/components/guide/GuideTips";
import GuideAvoid from "@/components/guide/GuideAvoid";
import GuideDownload from "@/components/guide/GuideDownload";

export const metadata = {
  title: "Panduan Membuat Ecobrick",
  description: "Dapatkan petunjuk langkah demi langkah, tips sukses memadatkan botol plastik, serta buku modul saku PDF panduan ecobrick Desa Setiajaya gratis.",
  keywords: [
    "Cara membuat ecobrick",
    "Panduan ecobrick UBP Karawang",
    "Berat standar ecobrick",
    "Tips membuat ecobrick awet",
    "Larangan pengisian ecobrick",
    "Modul saku PDF ecobrick"
  ],
  openGraph: {
    title: "Panduan Membuat Ecobrick Lengkap - Green PKK Setiajaya",
    description: "Modul edukasi ramah lingkungan mengenai 6 tahapan pemrosesan sampah sachet rumah tangga menjadi bata ramah lingkungan.",
    locale: "id_ID",
    type: "website",
  },
};

export default function PanduanPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Banner */}
      <GuideHero />

      {/* Section 1: Timeline Vertikal */}
      <GuideTimeline />

      {/* Section 2: Tips Sukses */}
      <GuideTips />

      {/* Section 3: Larangan/Yang Dihindari */}
      <GuideAvoid />

      {/* Section 4: Unduh Modul PDF */}
      <GuideDownload />
    </div>
  );
}
