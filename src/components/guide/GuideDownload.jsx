"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileDown, DownloadCloud, Leaf } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { Card } from "../ui/Card";
import { downloadPanduanData } from "@/data/guideData";

export default function GuideDownload() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute left-10 top-10 w-44 h-44 bg-soft/20 rounded-full blur-[60px] pointer-events-none" />
      <div className="absolute right-10 bottom-10 w-44 h-44 bg-soft/20 rounded-full blur-[60px] pointer-events-none" />

      <Container className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        >
          <Card 
            className="p-8 md:p-12 bg-gradient-to-br from-primary to-dark text-white border-none shadow-xl rounded-[24px] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 group"
          >
            {/* Soft backdrop animated spinning leaf */}
            <div className="absolute -right-8 -bottom-8 text-white/5 group-hover:text-white/10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 pointer-events-none">
              <DownloadCloud className="w-56 h-56 stroke-[1]" />
            </div>

            {/* Left side: content header */}
            <div className="flex flex-col gap-4 max-w-xl md:text-left text-center">
              <div className="bg-white/10 px-3.5 py-1 rounded-full text-xs font-bold font-heading flex items-center gap-1.5 w-fit md:mx-0 mx-auto border border-white/10">
                <FileDown className="h-3.5 w-3.5 animate-bounce" />
                <span className="text-[10px] tracking-wide uppercase">Dokumen Pendukung Resmi</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading leading-tight">
                {downloadPanduanData.title}
              </h3>

              <p className="text-sm font-body text-white/80 leading-relaxed">
                {downloadPanduanData.description}
              </p>
            </div>

            {/* Right side: button down */}
            <div className="shrink-0">
              <a 
                href={`/documents/${downloadPanduanData.fileName}`} 
                download={downloadPanduanData.fileName}
                className="inline-block"
              >
                <Button 
                  size="lg" 
                  className="rounded-full bg-white hover:bg-neutral-50 text-primary font-heading font-bold shadow-lg flex items-center gap-2 border border-white transition-transform active:scale-95 duration-200"
                >
                  <DownloadCloud className="h-5 w-5" />
                  {downloadPanduanData.buttonText}
                </Button>
              </a>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
