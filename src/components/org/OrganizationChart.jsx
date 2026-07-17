"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserCheck, User, FileText, CreditCard, ShieldAlert, Award, ArrowDown } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { pkkData } from "@/data/pkkData";

export default function OrganizationChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  // Intermediate helper lists for the chart
  const pengurusIntiList = [
    {
      id: "wakil",
      title: "Wakil Ketua",
      name: pkkData.wakil,
      icon: User,
    },
    {
      id: "sekretaris",
      title: "Sekretaris",
      name: pkkData.sekretaris,
      icon: FileText,
    },
    {
      id: "bendahara",
      title: "Bendahara",
      name: pkkData.bendahara,
      icon: CreditCard,
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
      <Container>
        <SectionTitle
          title="Bagan Struktur Organisasi"
          subtitle="Hierarki kepengurusan resmi Tim Penggerak PKK Desa Setiajaya masa bhakti 2026."
          align="center"
        />

        <motion.div
          className="flex flex-col items-center mt-12 w-full"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Level 1: Ketua */}
          <motion.div variants={cardVariants} className="w-full max-w-sm">
            <Card className="p-6 border border-primary/20 bg-[#FAF8F3]/50 hover:shadow-md hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] text-center flex flex-col items-center group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
              <div className="p-3 rounded-2xl bg-soft text-primary mb-3">
                <UserCheck className="h-5 w-5" />
              </div>
              <span className="text-[10px] tracking-widest font-extrabold text-primary uppercase font-heading">
                Ketua TP PKK
              </span>
              <h4 className="font-bold text-lg text-text font-heading mt-1">
                {pkkData.ketua}
              </h4>
              <p className="text-xs text-secondary mt-1 font-body">
                Pimpinan Umum & Penanggung Jawab Gerakan
              </p>
            </Card>
          </motion.div>

          {/* Desktop connecting tree: Ketua -> Pengurus Inti */}
          <div className="hidden md:flex flex-col items-center w-full">
            <div className="w-[2px] h-8 bg-primary/20" />
            <div className="w-2/3 h-[2px] bg-primary/20" />
            <div className="flex justify-between w-2/3 h-6">
              <div className="w-[2px] h-full bg-primary/20" />
              <div className="w-[2px] h-full bg-primary/20" />
              <div className="w-[2px] h-full bg-primary/20" />
            </div>
          </div>

          {/* Mobile connector: Ketua -> Pengurus Inti */}
          <div className="md:hidden flex flex-col items-center text-primary/30 py-3">
            <ArrowDown className="h-5 w-5 animate-pulse" />
          </div>

          {/* Level 2: Pengurus Inti (Wakil, Sekretaris, Bendahara) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-5xl">
            {pengurusIntiList.map((pi, index) => {
              const IconComponent = pi.icon;
              const isLastMobile = index === pengurusIntiList.length - 1;

              return (
                <React.Fragment key={pi.id}>
                  <motion.div variants={cardVariants}>
                    <Card className="p-6 border border-neutral-100 hover:shadow-md hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] text-center flex flex-col items-center bg-white group relative overflow-hidden h-full">
                      <div className="p-3 rounded-2xl bg-neutral-50 text-text/70 group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-3">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] tracking-widest font-extrabold text-secondary group-hover:text-primary uppercase font-heading transition-colors">
                        {pi.title}
                      </span>
                      <h4 className="font-bold text-base text-text font-heading mt-1">
                        {pi.name}
                      </h4>
                      <p className="text-xs text-secondary mt-1 font-body">
                        Pengurus Inti TP PKK
                      </p>
                    </Card>
                  </motion.div>

                  {/* Connectors for mobile (inside loop) */}
                  {!isLastMobile && (
                    <div className="md:hidden flex flex-col items-center text-primary/30 py-2">
                      <ArrowDown className="h-5 w-5" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Desktop connecting tree: Pengurus Inti -> POKJA */}
          <div className="hidden md:flex flex-col items-center w-full">
            <div className="w-[2px] h-6 bg-primary/20" />
            <div className="w-3/4 h-[2px] bg-primary/20" />
            <div className="flex justify-between w-3/4 h-6">
              <div className="w-[2px] h-full bg-primary/20" />
              <div className="w-[2px] h-full bg-primary/20" />
              <div className="w-[2px] h-full bg-primary/20" />
              <div className="w-[2px] h-full bg-primary/20" />
            </div>
          </div>

          {/* Mobile connector: Pengurus Inti -> POKJA */}
          <div className="md:hidden flex flex-col items-center text-primary/30 py-3">
            <ArrowDown className="h-5 w-5 animate-pulse" />
          </div>

          {/* Level 3: POKJA I - POKJA IV */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full max-w-6xl">
            {pkkData.pokja.map((pk, index) => {
              const isLastMobile = index === pkkData.pokja.length - 1;

              return (
                <React.Fragment key={pk.id}>
                  <motion.div variants={cardVariants}>
                    <Card className="p-6 border border-neutral-100 hover:shadow-md hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] text-center flex flex-col items-center bg-[#FAF8F3]/30 group relative overflow-hidden h-full">
                      <div className="p-3 rounded-2xl bg-neutral-100 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-3">
                        <Award className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] tracking-widest font-extrabold text-primary uppercase font-heading">
                        {pk.name}
                      </span>
                      <h4 className="font-bold text-base text-text font-heading mt-1">
                        {pk.ketua}
                      </h4>
                      <p className="text-[10px] uppercase font-semibold text-secondary mt-1 font-body leading-tight">
                        Ketua Pokja
                      </p>
                      <p className="text-[11px] font-medium text-neutral-500 mt-2 font-body max-w-xs leading-relaxed">
                        {pk.bidang}
                      </p>
                    </Card>
                  </motion.div>

                  {/* Connectors for mobile (inside loop) */}
                  {!isLastMobile && (
                    <div className="md:hidden flex flex-col items-center text-primary/30 py-2">
                      <ArrowDown className="h-5 w-5" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

        </motion.div>
      </Container>
    </section>
  );
}
