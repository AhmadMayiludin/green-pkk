"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Leaf, Info } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { backgroundData } from "@/data/aboutData";

export default function BackgroundSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual image with blob backdrops */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="lg:col-span-6 relative w-full aspect-[4/3] sm:aspect-[1.3] overflow-hidden rounded-[24px]"
          >
            {/* Blob behind */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-cream to-soft rounded-[28px] -rotate-2 -z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-[#E8F5E9]/30 rounded-[24px] blur-lg -z-10 pointer-events-none" />

            <div className="relative w-full h-full overflow-hidden rounded-[24px] shadow-lg border border-neutral-100 group">
              <Image
                src={backgroundData.image}
                alt="Sampah plastik dan botol minuman - Green PKK Setiajaya"
                fill
                className="object-cover transition-transform duration-750 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Overlapping Info Card */}
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-md border border-neutral-200/40 flex items-center gap-2 max-w-[260px]">
                <div className="bg-primary/10 p-1.5 rounded-full text-primary shrink-0">
                  <Info className="h-4.5 w-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-primary">Isu Lingkungan</span>
                  <span className="text-xs font-semibold text-text leading-tight mt-0.5">Plastik butuh 500+ tahun terurai alami</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narration heading & description */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-2 block font-heading">
                Latar Belakang
              </span>
              <SectionTitle
                title={backgroundData.title}
                subtitle={backgroundData.subtitle}
                align="left"
                className="mb-4!"
              />
            </div>

            <div className="space-y-4 font-body text-base text-secondary leading-relaxed">
              <p>{backgroundData.content1}</p>
              <p>{backgroundData.content2}</p>
            </div>

            {/* Little aesthetic leaf quote */}
            <div className="p-4 rounded-2xl bg-cream/50 border border-primary/5 flex items-start gap-3 mt-2">
              <Leaf className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs font-semibold text-text/80 font-heading italic leading-relaxed">
                &ldquo;Setiap botol ecobrick yang dipadatkan secara merata setara dengan mengunci puluhan kemasan plastik sekali pakai dari bahaya tanah dan air Desa Setiajaya.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
