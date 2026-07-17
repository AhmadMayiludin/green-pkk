"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const leftColumnVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  };

  const rightColumnVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  };

  const checklistItems = [
    "Mengurangi pencemaran sampah plastik di lingkungan desa.",
    "Meningkatkan kesadaran & partisipasi aktif masyarakat.",
    "Menghasilkan produk modular bernilai guna yang ramah lingkungan.",
  ];

  return (
    <section 
      id="about" 
      ref={ref} 
      className="py-20 md:py-28 bg-white relative z-10 overflow-hidden"
    >
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-[-100px] w-96 h-96 bg-cream rounded-full blur-[100px] -z-10 pointer-events-none" />

      <Container>
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Left Column: Image with decoration */}
          <motion.div 
            className="lg:col-span-6 relative w-full aspect-[4/3] sm:aspect-[1.3] overflow-hidden rounded-[24px]"
            variants={leftColumnVariants}
          >
            {/* Background decorative blob */}
            <div className="absolute -inset-2 bg-gradient-to-br from-cream to-soft rounded-[28px] rotate-2 -z-10 pointer-events-none" />

            {/* Main Image */}
            <div className="relative w-full h-full overflow-hidden rounded-[24px] shadow-lg border border-neutral-100 group">
              <Image
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1200&q=80"
                alt="Warga berkolaborasi memilah botol daur ulang - Green PKK"
                fill
                className="object-cover transition-transform duration-750 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Decorative Blur and overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/30 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Column: Descriptions & Checklist */}
          <motion.div 
            className="lg:col-span-6 flex flex-col gap-6"
            variants={rightColumnVariants}
          >
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary mb-2 block font-heading">
                Tentang Green PKK
              </span>
              <SectionTitle 
                title="Gerakan Sederhana untuk Lingkungan Lebih Baik"
                align="left"
                className="mb-6!" // remove default margin-bottom
              />
            </div>

            <p className="text-base text-secondary leading-relaxed font-body">
              Green PKK Setiajaya hadir sebagai wujud nyata kepedulian mahasiswa KKN UBP Karawang 2026 bersama Ibu-ibu Pemberdayaan Kesejahteraan Keluarga (PKK) Desa Setiajaya. 
              Kami fokus memanfaatkan botol dan plastik kemasan bekas kering menjadi ecobrick padat yang dapat dirakit menjadi sarana publik dan kerajinan rumah tangga yang indah.
            </p>

            {/* Checklist */}
            <div className="flex flex-col gap-3.5 mt-2">
              {checklistItems.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="shrink-0 p-0.5 rounded-full bg-soft text-primary mt-1">
                    <CheckCircle2 className="h-4.5 w-4.5 stroke-[2.5]" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-text font-body">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </Container>
    </section>
  );
}
