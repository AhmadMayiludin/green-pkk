"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Users, 
  User, 
  FileText, 
  Calendar, 
  Layout, 
  Award, 
  Shield, 
  UserCheck, 
  CreditCard,
  ChevronRight,
  BookOpen, 
  Heart, 
  Hammer, 
  Home, 
  ShieldAlert, 
  HelpCircle,
  Eye,
  Download
} from "lucide-react";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { mawarData } from "@/data/mawarData";

const BidangIcons = {
  pendidikan: BookOpen,
  kesehatan: Heart,
  "pekerjaan-umum": Hammer,
  "perumahan-rakyat": Home,
  "trantibum-linmas": ShieldAlert,
  sosial: HelpCircle,
};

export default function PosyanduMawarPage() {
  const [openAccordion, setOpenAccordion] = useState("");

  const handleToggleAccordion = (val) => {
    setOpenAccordion(openAccordion === val ? "" : val);
  };

  const refSummary = useRef(null);
  const isSummaryInView = useInView(refSummary, { once: true, amount: 0.2 });

  const refPengurus = useRef(null);
  const isPengurusInView = useInView(refPengurus, { once: true, amount: 0.15 });

  const refBidang = useRef(null);
  const isBidangInView = useInView(refBidang, { once: true, amount: 0.15 });

  const refAccordion = useRef(null);
  const isAccordionInView = useInView(refAccordion, { once: true, amount: 0.2 });

  const refDocument = useRef(null);
  const isDocumentInView = useInView(refDocument, { once: true, amount: 0.2 });

  const handleDownload = (e, fileName) => {
    e.stopPropagation();
    const link = document.createElement("a");
    link.href = `/documents/${fileName}`;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Dashboard simple cards data
  const summaryCards = [
    {
      id: "bidang",
      title: "Jumlah Bidang",
      value: mawarData.ringkasan.jumlahBidang,
      label: "Bidang Layanan",
      icon: Layout,
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      id: "pengurus",
      title: "Jumlah Pengurus",
      value: mawarData.ringkasan.jumlahPengurus,
      label: "Ketua, Sek, Bend",
      icon: Users,
      color: "text-[#D39E6D] bg-[#FAF8F3] border-[#FAF8F3]",
    },
    {
      id: "kader",
      title: "Jumlah Kader",
      value: mawarData.ringkasan.jumlahKader,
      label: "Kader Bidang Aktif",
      icon: User,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      id: "bhakti",
      title: "Masa Bhakti",
      value: mawarData.ringkasan.masaBhakti,
      label: "Periode Kerja Resmi",
      icon: Calendar,
      color: "text-purple-600 bg-purple-50 border-purple-100",
    },
  ];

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
              Operasional Wilayah
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mt-6 leading-tight"
            >
              {mawarData.namaOrganisasi} 4
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-secondary text-base sm:text-lg font-body mt-4 max-w-2xl mx-auto leading-relaxed"
            >
              Menggalang partisipasi aktif kader dan warga RT.005/002 Danau Indah Setiajaya demi terlaksananya 6 pilar layanan sosial dasar secara berkala.
            </motion.p>
          </div>
        </Container>
      </section>

      {/* 2. Dashboard Ringkasan Sederhana */}
      <section ref={refSummary} className="py-12 bg-white border-y border-neutral-100 relative z-10">
        <Container>
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
            initial="hidden"
            animate={isSummaryInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } }
            }}
          >
            {summaryCards.map((c) => {
              const IconComp = c.icon;
              return (
                <motion.div 
                  key={c.id}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                  }}
                >
                  <Card className="p-5 border border-neutral-100 shadow-sm rounded-[20px] bg-white flex items-center gap-4 hover:shadow-md transition-shadow">
                    <div className={`p-3 rounded-2xl border ${c.color} shrink-0`}>
                      <IconComp className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block leading-none mb-1">
                        {c.title}
                      </span>
                      <h4 className="font-heading font-extrabold text-base md:text-lg text-text leading-none">
                        {c.value}
                      </h4>
                      <p className="text-[10px] text-secondary font-body mt-1 leading-none">{c.label}</p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Simple SK Full Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isSummaryInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ delay: 0.35 }}
            className="mt-6 max-w-4xl mx-auto"
          >
            <Card className="p-4 border border-primary/5 bg-[#FAF8F3]/20 rounded-[20px] text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white text-primary text-xs font-bold border border-primary/5">SK</div>
                <div>
                  <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider">SK Kepengurusan Posyandu Mawar</span>
                  <p className="font-body text-xs font-semibold text-text mt-0.5 select-all">{mawarData.nomorSK}</p>
                </div>
              </div>
              <div className="text-[9px] font-bold text-[#D39E6D] bg-white border border-[#D39E6D]/15 px-3 py-1.5 rounded-full uppercase tracking-wider self-center md:self-auto">
                Status SK: Berlaku Resmi (2025 - 2030)
              </div>
            </Card>
          </motion.div>
        </Container>
      </section>

      {/* 3. Pengurus Inti Cards */}
      <section ref={refPengurus} className="py-16 md:py-24 bg-white relative z-10">
        <Container>
          <SectionTitle
            title="Pengurus Inti Posyandu Mawar"
            subtitle="Pimpinan operasional yang memandu pelayanan rutin di unit Posyandu Mawar 4."
            align="center"
          />

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12 max-w-5xl mx-auto"
            initial="hidden"
            animate={isPengurusInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {/* Ketua */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, scale: 0.95, y: 20 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
              }}
            >
              <Card className="p-6 border border-primary/10 bg-[#FAF8F3]/50 hover:shadow-md hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] text-center flex flex-col items-center group relative overflow-hidden h-full">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                <div className="p-3.5 rounded-2xl bg-soft text-primary mb-3">
                  <UserCheck className="h-6 w-6" />
                </div>
                <span className="text-[10px] tracking-widest font-extrabold text-primary uppercase font-heading">
                  Ketua Posyandu
                </span>
                <h4 className="font-bold text-lg text-text font-heading mt-1">
                  {mawarData.pengurus.ketua}
                </h4>
                <p className="text-xs text-secondary mt-1 font-body">
                  Koordinator Utama Unit Pelayanan
                </p>
              </Card>
            </motion.div>

            {/* Sekretaris */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, scale: 0.95, y: 20 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
              }}
            >
              <Card className="p-6 border border-neutral-100 hover:shadow-md hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] text-center flex flex-col items-center bg-white group h-full">
                <div className="p-3.5 rounded-2xl bg-neutral-50 text-text/70 group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-3">
                  <FileText className="h-6 w-6" />
                </div>
                <span className="text-[10px] tracking-widest font-extrabold text-secondary group-hover:text-primary uppercase font-heading transition-colors">
                  Sekretaris
                </span>
                <h4 className="font-bold text-lg text-text font-heading mt-1">
                  {mawarData.pengurus.sekretaris}
                </h4>
                <p className="text-xs text-secondary mt-1 font-body">
                  Administrasi dan Pencatatan Kelompok
                </p>
              </Card>
            </motion.div>

            {/* Bendahara */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, scale: 0.95, y: 20 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
              }}
            >
              <Card className="p-6 border border-neutral-100 hover:shadow-md hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] text-center flex flex-col items-center bg-white group h-full">
                <div className="p-3.5 rounded-2xl bg-neutral-50 text-text/70 group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-3">
                  <CreditCard className="h-6 w-6" />
                </div>
                <span className="text-[10px] tracking-widest font-extrabold text-secondary group-hover:text-primary uppercase font-heading transition-colors">
                  Bendahara
                </span>
                <h4 className="font-bold text-lg text-text font-heading mt-1">
                  {mawarData.pengurus.bendahara}
                </h4>
                <p className="text-xs text-secondary mt-1 font-body">
                  Pengelolaan Dana Operasional Swadaya
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* 4. Bidang & Kader Section (Cards Grid) */}
      <section ref={refBidang} className="py-16 md:py-24 bg-soft/10 relative z-10">
        <Container>
          <SectionTitle
            title="Kelompok Kerja & Kader Bidang"
            subtitle="Distribusi penugasan kader unit pelayanan Mawar berdasarkan bidang masing-masing."
            align="center"
          />

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12"
            initial="hidden"
            animate={isBidangInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {mawarData.bidang.map((bd) => {
              const IconComponent = BidangIcons[bd.id] || Award;
              return (
                <motion.div 
                  key={bd.id}
                  variants={{
                    hidden: { opacity: 0, scale: 0.95, y: 20 },
                    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 90 } }
                  }}
                  className="h-full"
                >
                  <Card className="p-6 border border-neutral-100 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] bg-white h-full flex flex-col justify-between group">
                    <div>
                      {/* Name of Bidang */}
                      <div className="flex items-center gap-3 border-b border-neutral-50 pb-4 mb-4">
                        <div className="p-2.5 rounded-xl bg-soft text-primary">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <h4 className="font-heading font-extrabold text-sm text-text">
                          {bd.name}
                        </h4>
                      </div>

                      {/* Ketua Bidang / Kader */}
                      <div className="space-y-4">
                        <div>
                          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-0.5">Ketua Bidang</span>
                          <p className="font-heading font-bold text-sm text-text pr-2">{bd.ketua}</p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-0.5">Kader Teknis</span>
                          {bd.anggota.map((ang) => (
                            <p key={ang} className="font-heading font-bold text-sm text-primary pr-2">{ang}</p>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-50/50 mt-5 flex items-center justify-between text-xs">
                      <span className="text-secondary font-body">Status Kerja:</span>
                      <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100 font-bold">
                        {bd.status}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      {/* 5. Detail Program Kerja (Accordion Mawar) */}
      <section ref={refAccordion} className="py-16 md:py-24 bg-white relative z-10 border-t border-neutral-100">
        <Container>
          <SectionTitle
            title="Deskripsi Layanan Posyandu Mawar"
            subtitle="Detail penjabaran tugas pokok serta agenda rutin pelayanan masing-masing bidang."
            align="center"
          />

          <motion.div 
            className="max-w-3xl mx-auto mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isAccordionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <Accordion>
              {mawarData.bidang.map((bd) => (
                <AccordionItem
                  key={bd.id}
                  value={bd.id}
                  title={`${bd.name} (Ketua: ${bd.ketua})`}
                  openValue={openAccordion}
                  onToggle={handleToggleAccordion}
                >
                  <div className="space-y-4">
                    <p className="font-body text-sm text-secondary leading-relaxed">
                      {bd.deskripsi}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-neutral-100 mt-2 text-xs">
                      <span className="font-bold text-text">Kader Utama Pelaksana:</span>
                      {bd.anggota.map((ang) => (
                        <span key={ang} className="font-semibold text-primary bg-primary/5 px-2.5 py-1 rounded-full">{ang}</span>
                      ))}
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 font-bold ml-auto">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                        <span>Kader Siap Melayani</span>
                      </span>
                    </div>
                  </div>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </Container>
      </section>

      {/* 6. Legalitas Berkas / Dokumen SK Mawar */}
      <section ref={refDocument} className="py-20 bg-soft/20 border-t border-neutral-100 relative z-10 overflow-hidden">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
                  SK Penetapan Lembaga
                </span>
                <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-text mt-4 leading-tight">
                  Dasar Hukum Posyandu Mawar
                </h2>
                <div className="space-y-3 mt-6">
                  {mawarData.dasarHukum.map((ds, idx) => (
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
                    Nomor: {mawarData.nomorSK}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full">
                    <a
                      href="/documents/sk-pengurus-posyandu-mawar.pdf"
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
                      onClick={(e) => handleDownload(e, "sk-pengurus-posyandu-mawar.pdf")}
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
