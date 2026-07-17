"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, User, Calendar, FileText, ArrowRight } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import Button from "../ui/Button";
import Link from "next/link";
import { pkkData } from "@/data/pkkData";

export default function PkkBriefProfile() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-soft/30 relative z-10 overflow-hidden">
      <Container>
        <SectionTitle
          title="Profil TP PKK Desa Setiajaya"
          subtitle="Informasi kelembagaan umum serta pengesahan kepengurusan Tim Penggerak PKK Desa Setiajaya."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ type: "spring", stiffness: 85, damping: 15 }}
          className="max-w-3xl mx-auto mt-12"
        >
          <Card className="p-8 md:p-10 border border-primary/5 shadow-xl rounded-[24px] bg-white relative overflow-hidden group">
            {/* Background design */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:scale-125 transition-all duration-500 pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/5 rounded-full blur-3xl group-hover:scale-125 transition-all duration-500 pointer-events-none" />

            <div className="flex flex-col gap-6 md:gap-8">
              {/* Org Name Header */}
              <div className="border-b border-neutral-100 pb-6">
                <span className="bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
                  Profil Lembaga
                </span>
                <h3 className="font-heading font-extrabold text-xl md:text-2xl text-text mt-4 leading-tight">
                  {pkkData.namaOrganisasi}
                </h3>
              </div>

              {/* Grid Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Pembina */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-neutral-50 text-primary group-hover:bg-primary/10 transition-colors duration-300">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Pembina</h5>
                    <p className="font-body text-sm font-semibold text-text mt-0.5">{pkkData.pembina}</p>
                  </div>
                </div>

                {/* Ketua */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-neutral-50 text-primary group-hover:bg-primary/10 transition-colors duration-300">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Ketua</h5>
                    <p className="font-body text-sm font-semibold text-text mt-0.5">{pkkData.ketua}</p>
                  </div>
                </div>

                {/* Masa Bhakti */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-neutral-50 text-primary group-hover:bg-primary/10 transition-colors duration-300">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Masa Bhakti</h5>
                    <p className="font-body text-sm font-semibold text-text mt-0.5">Tahun {pkkData.masaBhakti}</p>
                  </div>
                </div>

                {/* Nomor SK */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-neutral-50 text-primary group-hover:bg-primary/10 transition-colors duration-300">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Nomor SK</h5>
                    <p className="font-body text-xs font-semibold text-text mt-0.5 select-all break-all pr-2">{pkkData.nomorSK}</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="border-t border-neutral-100 pt-6 flex justify-end">
                <Link 
                  href="/pengelola"
                  className="rounded-full shadow-sm hover:shadow-md hover:translate-x-1 duration-300 gap-2 flex items-center pr-5 pl-5 h-10 bg-primary text-white hover:bg-dark inline-flex justify-center text-sm font-semibold transition-all"
                >
                  <span>Lihat Struktur Organisasi</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
