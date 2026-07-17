"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ImageIcon, Eye } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { galleryData } from "@/data/homepageData";
import { Card } from "../ui/Card";

export default function GalleryPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <section 
      id="gallery" 
      ref={ref} 
      className="py-20 md:py-28 bg-cream/10 relative z-10 overflow-hidden"
    >
      <Container>
        <SectionTitle
          title="Galeri Kegiatan & Produk"
          subtitle="Dokumentasi aktivitas pembuatan ecobrick bersama warga serta hasil karya produk daur ulang kreatif."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {galleryData.map((item) => (
            <motion.div key={item.id} variants={itemVariants}>
              <Card 
                className="overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] bg-white group aspect-[4/3] relative cursor-pointer"
              >
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Custom Overlay Contents */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-primary/95 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <div className="bg-white/10 p-1 rounded-full backdrop-blur-sm">
                      <ImageIcon className="h-3 w-3 text-soft" />
                    </div>
                  </div>
                  
                  <h4 className="font-semibold text-base font-heading mb-1 leading-snug">
                    {item.title}
                  </h4>
                  
                  <div className="flex items-center gap-1 text-[11px] text-soft/80 mt-1 font-body">
                    <Eye className="h-3.5 w-3.5" />
                    <span>Perbesar gambar</span>
                  </div>
                </div>
                
                {/* Fallback Static Small Badge when not hovered (Mobile Helper) */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-neutral-200/55 px-2.5 py-0.5 rounded-full group-hover:opacity-0 transition-opacity duration-350 shadow-sm">
                  <span className="text-[10px] font-bold text-text-muted font-heading uppercase">
                    {item.category}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="flex justify-center mt-6"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full bg-white hover:bg-neutral-50 px-8 border border-neutral-200"
          >
            Lihat Semua Galeri
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
