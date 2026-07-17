import React from "react";
import Hero from "@/components/home/Hero";
import Statistics from "@/components/home/Statistics";
import AboutSection from "@/components/home/AboutSection";
import PkkBriefProfile from "@/components/home/PkkBriefProfile";
import FlowSection from "@/components/home/FlowSection";
import TeamPreview from "@/components/home/TeamPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import VideoSection from "@/components/home/VideoSection";
import OfficialDocuments from "@/components/home/OfficialDocuments";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section (#home) */}
      <Hero />

      {/* 2. Statistics Section */}
      <Statistics />

      {/* 3. About Section (#about) */}
      <AboutSection />

      {/* 3.5. PKK Brief Profile Section */}
      <PkkBriefProfile />

      {/* Anchor for scroll menus: Kegiatan & Nilai Produk */}
      <div id="activities" className="scroll-mt-20" />
      <div id="products" className="scroll-mt-20" />

      {/* 4. Flow Section (#guide) */}
      <FlowSection />

      {/* 5. Team Preview Section (#team) */}
      <TeamPreview />

      {/* 6. Gallery Preview Section (#gallery) */}
      <GalleryPreview />

      {/* 6.1. Video Documentation Section */}
      <VideoSection />

      {/* 6.5. Official Documents Section */}
      <OfficialDocuments />

      {/* 7. Call To Action Section */}
      <CTASection />
    </div>
  );
}
