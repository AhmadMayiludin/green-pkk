"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FileText, Eye, Download, Info, Search, Filter } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { documentData } from "@/data/documentData";

export default function DokumenPage() {
  const [filterTab, setFilterTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const refGrid = useRef(null);
  const isGridInView = useInView(refGrid, { once: true, amount: 0.1 });

  const handleDownload = (e, fileName) => {
    e.stopPropagation();
    const link = document.createElement("a");
    link.href = `/documents/${fileName}`;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter logic
  const filteredDocs = documentData.documents.filter((doc) => {
    // Tab filter
    const matchesTab = 
      filterTab === "all" || 
      (filterTab === "pkk" && doc.category.toLowerCase().includes("pkk")) ||
      (filterTab === "posyandu" && doc.category.toLowerCase().includes("posyandu"));
    
    // Search query filter
    const matchesSearch = 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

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
              Arsip & Dokumentasi Resmi
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold font-heading text-text tracking-tight mt-6 leading-tight"
            >
              Dokumen Keputusan (SK)
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-secondary text-base sm:text-lg font-body mt-4 max-w-2xl mx-auto leading-relaxed"
            >
              Kumpulan lembaran administratif dan landasan hukum kepengurusan TP PKK serta Posyandu Desa Setiajaya yang sah.
            </motion.p>
          </div>
        </Container>
      </section>

      {/* 2. Search and Category filter */}
      <section className="py-8 bg-white border-y border-neutral-100 relative z-10">
        <Container>
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center max-w-5xl mx-auto">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-50 border border-neutral-100 w-full md:w-auto overflow-x-auto">
              <button
                onClick={() => setFilterTab("all")}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  filterTab === "all" 
                    ? "bg-white text-primary shadow-sm" 
                    : "text-text-muted hover:text-dark"
                }`}
              >
                Semua Dokumen
              </button>
              <button
                onClick={() => setFilterTab("pkk")}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  filterTab === "pkk" 
                    ? "bg-white text-primary shadow-sm" 
                    : "text-text-muted hover:text-dark"
                }`}
              >
                TP PKK
              </button>
              <button
                onClick={() => setFilterTab("posyandu")}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  filterTab === "posyandu" 
                    ? "bg-white text-primary shadow-sm" 
                    : "text-text-muted hover:text-dark"
                }`}
              >
                Posyandu & Pembina
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Cari kata kunci SK..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs text-text bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white rounded-xl border border-neutral-200 outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 transition-all font-body"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-text-muted" />
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Document list display */}
      <section ref={refGrid} className="py-16 md:py-24 bg-transparent relative z-10 min-h-[350px]">
        <Container>
          <AnimatePresence mode="popLayout">
            {filteredDocs.length > 0 ? (
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto"
                layout
              >
                {filteredDocs.map((doc) => (
                  <motion.div
                    key={doc.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 90, damping: 15 }}
                    className="h-full"
                  >
                    <Card className="p-6 border border-neutral-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] bg-white h-full flex flex-col justify-between group">
                      <div>
                        {/* Upper category of documents */}
                        <div className="flex items-center justify-between mb-4">
                          <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase px-3 py-1 rounded-full">
                            {doc.category}
                          </span>
                          <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                            {doc.status}
                          </span>
                        </div>

                        {/* Title details */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3.5 rounded-2xl bg-soft text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                            <FileText className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="font-heading font-extrabold text-base text-text mb-1 leading-snug">
                              {doc.title}
                            </h4>
                            <p className="font-heading text-[10px] tracking-wide text-text-muted mt-1 select-all break-all pr-2 font-bold uppercase">
                              SK NO: {doc.number}
                            </p>
                          </div>
                        </div>

                        {/* Date info */}
                        <div className="flex items-center gap-2 mb-4 bg-[#FAF8F3]/50 p-2.5 rounded-xl border border-neutral-100/50">
                          <Info className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span className="text-[10px] font-body text-secondary">
                            Ditetapkan pada: <strong className="text-text">{doc.date}</strong>
                          </span>
                        </div>

                        {/* Summary details */}
                        <p className="text-xs text-secondary leading-relaxed font-body mb-6">
                          {doc.description}
                        </p>
                      </div>

                      {/* Footer Actions */}
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-100">
                        <a
                          href={`/documents/${doc.fileName}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full text-xs font-bold border border-neutral-200 bg-transparent text-text hover:bg-neutral-50 hover:text-dark transition-all duration-200 h-10 gap-1.5"
                        >
                          <Eye className="h-4 w-4" />
                          <span>Lihat File</span>
                        </a>
                        <Button
                          variant="default"
                          size="default"
                          className="rounded-full gap-1.5 text-xs font-bold flex items-center justify-center shadow-none hover:bg-dark"
                          onClick={(e) => handleDownload(e, doc.fileName)}
                        >
                          <Download className="h-4 w-4" />
                          <span>Download</span>
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="max-w-md mx-auto p-8 rounded-[24px] border border-neutral-200/60 bg-white shadow-sm flex flex-col items-center">
                  <div className="p-4 rounded-full bg-soft text-primary mb-4">
                    <Search className="h-7 w-7" />
                  </div>
                  <h4 className="font-heading font-bold text-base text-text">SK Tidak Ditemukan</h4>
                  <p className="font-body text-xs text-text-muted mt-2">
                    Kami tidak menemukan dokumen keputusan yang cocok dengan kata pencarian Anda. Coba kata kunci lainnya.
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-6 rounded-full text-xs"
                    onClick={() => { setSearchQuery(""); setFilterTab("all"); }}
                  >
                    Reset Pencarian
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>
    </div>
  );
}
