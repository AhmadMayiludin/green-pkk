"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, Calendar, ShieldCheck, Scale, Award } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { pkkData } from "@/data/pkkData";

export default function OrgProfile() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const details = [
    {
      id: "org-name",
      label: "Nama Organisasi",
      value: pkkData.namaOrganisasi,
      icon: ShieldCheck,
      color: "text-primary bg-soft",
    },
    {
      id: "sk-num",
      label: "Nomor Surat Keputusan (SK)",
      value: pkkData.nomorSK,
      icon: Award,
      color: "text-primary bg-soft",
    },
    {
      id: "sk-date",
      label: "Tanggal Penetapan",
      value: pkkData.tanggalPenetapan,
      icon: Calendar,
      color: "text-primary bg-soft",
    },
    {
      id: "bhakti",
      label: "Masa Bhakti",
      value: `Tahun ${pkkData.masaBhakti}`,
      icon: FileText,
      color: "text-primary bg-soft",
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 bg-cream/10 relative z-10 overflow-hidden">
      {/* Background glow decorator */}
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-soft/10 rounded-full blur-[80px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Profil Organisasi"
          subtitle="Legalitas dan dasar hukum keberadaan pengurus gerakan PKK di Desa Setiajaya."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 w-full"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Organization Details Grid (Left 2 Col on Large, Full on Mobile) */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            {details.map((detail) => {
              const IconComponent = detail.icon;
              return (
                <motion.div key={detail.id} variants={cardVariants} className="h-full">
                  <Card className="p-6 border border-neutral-100/60 hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 rounded-[24px] bg-white flex flex-col h-full group relative overflow-hidden">
                    <div className="flex gap-4 items-start">
                      <div className={`p-3 rounded-2xl ${detail.color} shrink-0`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] tracking-wider font-extrabold text-secondary uppercase font-heading">
                          {detail.label}
                        </span>
                        <h4 className="font-bold text-base text-text font-heading mt-1 leading-snug">
                          {detail.value}
                        </h4>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Legal Basis list (Right Col on Large, Full on Mobile) */}
          <motion.div variants={cardVariants} className="h-full">
            <Card className="p-6 md:p-8 border border-neutral-100/60 hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 rounded-[24px] bg-white flex flex-col h-full justify-between relative overflow-hidden">
              <div>
                <span className="text-[10px] tracking-wider font-extrabold text-secondary uppercase font-heading flex items-center gap-1.5 mb-4">
                  <Scale className="h-4 w-4 text-primary" />
                  Dasar Hukum Gerakan PKK
                </span>
                <ul className="flex flex-col gap-4 font-body text-xs text-secondary/90 leading-relaxed list-none">
                  {pkkData.dasarHukum.map((law, index) => (
                    <li key={index} className="flex gap-3 start items-start">
                      <div className="h-5 w-5 rounded-full bg-soft text-primary font-bold font-heading text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="font-medium text-text/80">{law}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
