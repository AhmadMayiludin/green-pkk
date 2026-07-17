"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Users, 
  UserCheck, 
  FileText, 
  CreditCard, 
  Award, 
  ArrowRight,
  Shield, 
  Calendar, 
  BookOpen, 
  Heart, 
  Hammer, 
  Home, 
  ShieldAlert, 
  HelpCircle, 
  ChevronRight,
  ArrowDown
} from "lucide-react";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { posyanduData } from "@/data/posyanduData";

// Icon mapping for bidangs
const BidangIcons = {
  pendidikan: BookOpen,
  kesehatan: Heart,
  "pekerjaan-umum": Hammer,
  "perumahan-rakyat": Home,
  "trantibum-linmas": ShieldAlert,
  sosial: HelpCircle,
};

export default function PosyanduPage() {
  const [activeTab, setActiveTab] = useState(posyanduData.bidang[0].id);
  const [openAccordion, setOpenAccordion] = useState("");

  const handleToggleAccordion = (val) => {
    setOpenAccordion(openAccordion === val ? "" : val);
  };

  const refChart = useRef(null);
  const isChartInView = useInView(refChart, { once: true, amount: 0.15 });

  const refProfile = useRef(null);
  const isProfileInView = useInView(refProfile, { once: true, amount: 0.2 });

  const refBidang = useRef(null);
  const isBidangInView = useInView(refBidang, { once: true, amount: 0.15 });

  const refAccordion = useRef(null);
  const isAccordionInView = useInView(refAccordion, { once: true, amount: 0.2 });

  const refLegal = useRef(null);
  const isLegalInView = useInView(refLegal, { once: true, amount: 0.2 });

  // Organization Chart list
  const pengurusIntiList = [
    {
      id: "sekretaris",
      title: "Sekretaris",
      name: posyanduData.pengurus.sekretaris,
      icon: FileText,
    },
    {
      id: "bendahara",
      title: "Bendahara",
      name: posyanduData.pengurus.bendahara,
      icon: CreditCard,
    },
  ];

  const handleDownload = (e, fileName) => {
    e.stopPropagation();
    const link = document.createElement("a");
    link.href = `/documents/${fileName}`;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col min-h-screen pt-20 bg-cream/10">
      {/* 1. Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-[#FAF8F3]/50 to-transparent overflow-hidden">
        <Container>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full"
            >
              Lembaga Kemasyarakatan Desa
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mt-6 leading-tight"
            >
              {posyanduData.namaOrganisasi}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-secondary text-base sm:text-lg font-body mt-4 max-w-2xl mx-auto leading-relaxed"
            >
              Mengoordinasikan dan membina unit-unit pelayanan terpadu guna memastikan keterjangkauan standar minimal pelayanan sosial dasar warga Setiajaya.
            </motion.p>
          </div>
        </Container>
      </section>

      {/* 2. Profil Lembaga */}
      <section ref={refProfile} className="py-12 bg-white border-y border-neutral-100 relative z-10">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isProfileInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-8 border border-neutral-100 shadow-sm rounded-[24px] bg-[#FAF8F3]/20 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Nama Lembaga</h5>
                  <p className="font-body text-sm font-semibold text-text mt-1">{posyanduData.namaOrganisasi}</p>
                </div>
                <div>
                  <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Nomor SK Kepala Desa</h5>
                  <p className="font-body text-xs font-semibold text-text mt-1 select-all break-all">{posyanduData.nomorSK}</p>
                </div>
                <div>
                  <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Tanggal Penetapan</h5>
                  <p className="font-body text-sm font-semibold text-text mt-1">{posyanduData.tanggalPenetapan}</p>
                </div>
                <div>
                  <h5 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider">Masa Bhakti</h5>
                  <p className="font-body text-sm font-semibold text-text mt-1">Tahun {posyanduData.masaBhakti}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </Container>
      </section>

      {/* 3. Bagan Struktur Organisasi */}
      <section ref={refChart} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
        <Container>
          <SectionTitle
            title="Bagan Struktur Tim Pembina"
            subtitle="Susunan hierarki resmi Tim Pembina Posyandu Desa Setiajaya berdasarkan SK Kepala Desa."
            align="center"
          />

          <motion.div
            className="flex flex-col items-center mt-12 w-full"
            initial="hidden"
            animate={isChartInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {/* Level 1: Pembina & Ketua */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-xl">
              {/* Pembina (Kepala Desa) */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.95, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                }}
              >
                <Card className="p-6 border border-neutral-200 bg-white hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 rounded-[20px] text-center flex flex-col items-center group h-full">
                  <div className="p-3 rounded-2xl bg-neutral-50 text-text/75 mb-3 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Shield className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] tracking-widest font-extrabold text-secondary uppercase font-heading">
                    Pembina Utama
                  </span>
                  <h4 className="font-bold text-base text-text font-heading mt-1">
                    {posyanduData.pengurus.pembina}
                  </h4>
                </Card>
              </motion.div>

              {/* Ketua */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.95, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                }}
              >
                <Card className="p-6 border border-primary/20 bg-[#FAF8F3]/50 hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 rounded-[20px] text-center flex flex-col items-center group relative overflow-hidden h-full">
                  <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                  <div className="p-3 rounded-2xl bg-soft text-primary mb-3">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] tracking-widest font-extrabold text-primary uppercase font-heading">
                    Ketua Harian / Pembina
                  </span>
                  <h4 className="font-bold text-base text-text font-heading mt-1">
                    {posyanduData.pengurus.ketua}
                  </h4>
                </Card>
              </motion.div>
            </div>

            {/* Desktop connecting tree: Ketua -> Pengurus Inti */}
            <div className="hidden md:flex flex-col items-center w-full">
              <div className="w-[2px] h-8 bg-primary/20" />
              <div className="w-1/2 h-[2px] bg-primary/20" />
              <div className="flex justify-between w-1/2 h-6">
                <div className="w-[2px] h-full bg-primary/20" />
                <div className="w-[2px] h-full bg-primary/20" />
              </div>
            </div>

            {/* Mobile connector */}
            <div className="md:hidden flex flex-col items-center text-primary/30 py-3">
              <ArrowDown className="h-5 w-5 animate-pulse" />
            </div>

            {/* Level 2: Pengurus Inti (Sekretaris, Bendahara) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-2xl">
              {pengurusIntiList.map((pi, index) => {
                const IconComponent = pi.icon;
                return (
                  <motion.div 
                    key={pi.id}
                    variants={{
                      hidden: { opacity: 0, scale: 0.95, y: 20 },
                      visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                    }}
                  >
                    <Card className="p-6 border border-neutral-100 hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 rounded-[20px] text-center flex flex-col items-center bg-white group h-full">
                      <div className="p-3 rounded-2xl bg-neutral-50 text-text/70 group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-3">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] tracking-widest font-extrabold text-secondary group-hover:text-primary uppercase font-heading transition-colors">
                        {pi.title}
                      </span>
                      <h4 className="font-bold text-base text-text font-heading mt-1">
                        {pi.name}
                      </h4>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Desktop connecting tree: Pengurus Inti -> Bidang */}
            <div className="hidden md:flex flex-col items-center w-full">
              <div className="w-[2px] h-8 bg-primary/20" />
              <div className="w-5/6 h-[2px] bg-primary/20" />
              <div className="flex justify-between w-5/6 h-6">
                <div className="w-[2px] h-full bg-primary/20" />
                <div className="w-[2px] h-full bg-primary/20" />
                <div className="w-[2px] h-full bg-primary/20" />
                <div className="w-[2px] h-full bg-primary/20" />
                <div className="w-[2px] h-full bg-primary/20" />
                <div className="w-[2px] h-full bg-primary/20" />
              </div>
            </div>

            {/* Mobile connector */}
            <div className="md:hidden flex flex-col items-center text-primary/30 py-3">
              <ArrowDown className="h-5 w-5 animate-pulse" />
            </div>

            {/* Level 3: Bidang 1 - 6 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 w-full">
              {posyanduData.bidang.map((bd) => {
                const IconComponent = BidangIcons[bd.id] || Award;
                return (
                  <motion.div 
                    key={bd.id}
                    variants={{
                      hidden: { opacity: 0, scale: 0.95, y: 20 },
                      visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                    }}
                  >
                    <Card className="p-4 border border-neutral-100 hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 rounded-[16px] text-center flex flex-col items-center bg-[#FAF8F3]/40 group h-full">
                      <div className="p-2.5 rounded-xl bg-white text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-2">
                        <IconComponent className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-[9px] font-bold text-primary uppercase font-heading tracking-wider">
                        {bd.name.replace("Bidang ", "")}
                      </span>
                      <h4 className="font-bold text-xs text-text font-heading mt-1">
                        {bd.ketua}
                      </h4>
                      <p className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 mt-2 rounded border border-emerald-100">
                        Aktif
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 4. Layanan & Anggota Bidang (Grid Cards & Details) */}
      <section ref={refBidang} className="py-16 md:py-24 bg-soft/10 relative z-10">
        <Container>
          <SectionTitle
            title="Layanan Bidang SPM"
            subtitle="Pilih bidang di bawah untuk meninjau penugasan koordinator serta kader bidang bersangkutan."
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
            {/* Tabs List (1/3 column) */}
            <div className="flex flex-col gap-3">
              {posyanduData.bidang.map((bd) => {
                const IconComponent = BidangIcons[bd.id] || Award;
                const isSelected = activeTab === bd.id;
                return (
                  <button
                    key={bd.id}
                    onClick={() => setActiveTab(bd.id)}
                    className={`flex items-center gap-4 p-4 text-left rounded-2xl border transition-all duration-200 focus:outline-none ${
                      isSelected 
                        ? "bg-white border-primary/20 shadow-md translate-x-1" 
                        : "bg-transparent border-transparent text-text/80 hover:bg-[#FAF8F3]/50"
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${
                      isSelected ? "bg-primary text-white" : "bg-white text-text/60"
                    }`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-heading font-extrabold text-sm text-text block">
                        {bd.name}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-extrabold mt-0.5 inline-block">
                        Status: {bd.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Details Card (2/3 columns) */}
            <div className="lg:col-span-2">
              {posyanduData.bidang.map((bd) => {
                if (bd.id !== activeTab) return null;
                const IconComponent = BidangIcons[bd.id] || Award;
                return (
                  <motion.div
                    key={bd.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="h-full"
                  >
                    <Card className="p-8 border border-neutral-100 shadow-lg rounded-[24px] bg-white h-full flex flex-col justify-between relative overflow-hidden group">
                      <div>
                        {/* Header details */}
                        <div className="flex items-center justify-between border-b border-neutral-100 pb-5 mb-6">
                          <div className="flex items-center gap-3">
                            <span className="p-3 rounded-2xl bg-soft text-primary">
                              <IconComponent className="h-6 w-6" />
                            </span>
                            <h3 className="font-heading font-extrabold text-lg text-text">
                              {bd.name}
                            </h3>
                          </div>
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                            Pilar Aktif
                          </span>
                        </div>

                        {/* Description */}
                        <div className="mb-6">
                          <h6 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider mb-2">Deskripsi Layanan</h6>
                          <p className="font-body text-sm leading-relaxed text-secondary">
                            {bd.deskripsi}
                          </p>
                        </div>

                        {/* Ketua Bidang & Anggota */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                          <div className="bg-neutral-50/50 p-4 rounded-2xl border border-neutral-100/50">
                            <h6 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider mb-1">Ketua Bidang (Koordinator)</h6>
                            <p className="font-heading font-extrabold text-base text-text">
                              {bd.ketua}
                            </p>
                            <p className="text-[10px] font-medium text-text-muted mt-0.5">Penanggung Jawab Teknis</p>
                          </div>

                          <div className="bg-neutral-50/50 p-4 rounded-2xl border border-neutral-100/50">
                            <h6 className="font-heading font-bold text-xs text-text-muted uppercase tracking-wider mb-1">Kader / Anggota Pelaksana</h6>
                            {bd.anggota.map((ang) => (
                              <p key={ang} className="font-heading font-extrabold text-base text-primary">
                                {ang}
                              </p>
                            ))}
                            <p className="text-[10px] font-medium text-text-muted mt-0.5">Pelaksana Lapangan Terpadu</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Detail Program Kerja (Accordion) */}
      <section ref={refAccordion} className="py-16 md:py-24 bg-white relative z-10 border-t border-neutral-100">
        <Container>
          <SectionTitle
            title="Detail Peranan Layanan Posyandu"
            subtitle="Ulasan detail tanggung jawab kerja operasional setiap bidang layanan di masyarakat."
            align="center"
          />

          <motion.div 
            className="max-w-3xl mx-auto mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isAccordionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <Accordion>
              {posyanduData.bidang.map((bd) => (
                <AccordionItem
                  key={bd.id}
                  value={bd.id}
                  title={`${bd.name} — Koordinator: ${bd.ketua}`}
                  openValue={openAccordion}
                  onToggle={handleToggleAccordion}
                >
                  <div className="space-y-4">
                    <p className="font-body text-sm text-secondary leading-relaxed">
                      {bd.deskripsi}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs border-t border-neutral-100 mt-2">
                      <span className="font-bold text-text">Kader Utama:</span>
                      {bd.anggota.map((ang) => (
                        <span key={ang} className="font-medium text-primary bg-primary/5 px-2.5 py-1 rounded-full">{ang}</span>
                      ))}
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-bold ml-auto">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                        <span>Status Operasi Aktif</span>
                      </span>
                    </div>
                  </div>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </Container>
      </section>

      {/* 6. Legalitas Berkas / Dasar Hukum */}
      <section ref={refLegal} className="py-20 bg-soft/20 border-t border-neutral-100 relative z-10 overflow-hidden">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
                  Peraturan Landasan Legalitas
                </span>
                <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-text mt-4 leading-tight">
                  Dasar Hukum Pembentukan Tim
                </h2>
                <div className="space-y-3 mt-6">
                  {posyanduData.dasarHukum.map((ds, idx) => (
                    <div key={idx} className="flex gap-3 text-xs leading-relaxed text-secondary font-body items-start">
                      <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{ds}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 h-full flex flex-col justify-center">
                <Card className="p-6 md:p-8 bg-white border border-neutral-200 shadow-lg rounded-[24px] text-center flex flex-col items-center">
                  <div className="p-4 rounded-2xl bg-soft text-primary mb-4">
                    <FileText className="h-7 w-7" />
                  </div>
                  <h4 className="font-heading font-bold text-sm text-text pr-2 leading-snug">
                    Salinan Surat Keputusan (SK) Resmi
                  </h4>
                  <p className="text-[11px] font-semibold text-text-muted mt-1 select-all break-all pr-2 sm:px-4">
                    Nomor: {posyanduData.nomorSK}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full">
                    <a
                      href="/documents/sk-pembina-posyandu.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center rounded-full text-xs font-bold border border-neutral-200 bg-transparent text-text hover:bg-neutral-50 hover:text-dark transition-all duration-200 h-10 gap-1.5"
                    >
                      Lihat SK
                    </a>
                    <Button
                      variant="default"
                      size="default"
                      className="flex-1 rounded-full gap-1.5 text-xs font-bold flex items-center justify-center shadow-none hover:bg-dark"
                      onClick={(e) => handleDownload(e, "sk-pembina-posyandu.pdf")}
                    >
                      Download SK
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
