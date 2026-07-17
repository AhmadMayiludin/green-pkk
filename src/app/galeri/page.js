"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryFilter from "@/components/gallery/GalleryFilter";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import GalleryLightbox from "@/components/gallery/GalleryLightbox";
import GalleryVideo from "@/components/gallery/GalleryVideo";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { galleryImages } from "@/data/galleryData";

// Note: Client page routing requires exporting metadata differently or wrapping inside layout/metadata config.
// Since Next.js App Router Page is a client component here (due to state), metadata will be handled by Layout or standard SEO headers.
// However, we can export metadata from a separate Layout or Server route file, or since Next.js supports metadata in layouts, it remains optimal.
// Let's write the client page containing filter management and modal callbacks.

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState("semua");
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  // Filter Images
  const filteredImages = galleryImages.filter((img) => {
    if (activeCategory === "semua") return true;
    return img.category === activeCategory;
  });

  // Lightbox handlers
  const handleImageClick = (index) => {
    setActiveImageIndex(index);
  };

  const handleCloseLightbox = () => {
    setActiveImageIndex(null);
  };

  const handlePrevImage = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prevIndex) => {
      const total = filteredImages.length;
      return (prevIndex - 1 + total) % total;
    });
  };

  const handleNextImage = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prevIndex) => {
      const total = filteredImages.length;
      return (prevIndex + 1) % total;
    });
  };

  // Get active image object inside Lightbox
  const activeImage = activeImageIndex !== null ? filteredImages[activeImageIndex] : null;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Banner */}
      <GalleryHero />

      {/* Section 1: Filters */}
      <GalleryFilter 
        activeCategory={activeCategory} 
        onSelectCategory={setActiveCategory} 
      />

      {/* Section 2: Masonry Grid */}
      <section className="py-6 bg-white relative z-10 overflow-hidden">
        <Container>
          <GalleryGrid 
            images={filteredImages} 
            onImageClick={handleImageClick} 
          />
        </Container>
      </section>

      {/* Section 3: Lightbox Modal */}
      <GalleryLightbox
        isOpen={activeImageIndex !== null}
        image={activeImage}
        onClose={handleCloseLightbox}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
      />

      {/* Section 4: Video Dokumentasi */}
      <GalleryVideo />

      {/* Section 5: CTA - Gabung Gerakan */}
      <section className="py-16 bg-gradient-to-b from-[#FAF8F3] to-white relative z-10 overflow-hidden border-t border-neutral-100/50">
        <Container className="max-w-4xl">
          <Card 
            className="p-8 md:p-12 bg-white border border-primary/10 shadow-lg rounded-[24px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
          >
            {/* Background glowing effects */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-soft/30 rounded-full blur-[40px] pointer-events-none" />

            <div className="flex flex-col gap-2 md:text-left text-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-primary font-heading flex items-center gap-1.5 justify-center md:justify-start">
                <Sparkles className="h-3.5 w-3.5" />
                Kolaborasi Lingkungan Desa
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight font-heading text-text leading-tight mt-1">
                Tertarik Ikut Berkolaborasi Nyata Bersama Kami?
              </h3>
              <p className="text-xs sm:text-sm text-secondary font-body leading-relaxed max-w-lg">
                Gerakan ini terbuka luas bagi seluruh warga Desa Setiajaya, pemuda Karang Taruna, dan pengamat luar yang berminat mengimplementasikan pemeliharaan alam mandiri.
              </p>
            </div>

            <div className="shrink-0">
              <Link href="/#about" className="inline-block">
                <Button 
                  size="lg" 
                  className="rounded-full bg-primary hover:bg-dark text-white font-heading font-bold flex items-center gap-2 shadow-sm transition-transform active:scale-95 duration-200"
                >
                  Hubungi Kontak Kami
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
