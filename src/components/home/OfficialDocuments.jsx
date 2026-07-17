"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, Eye, Download } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import Button from "../ui/Button";
import { documentData } from "@/data/documentData";

export default function OfficialDocuments() {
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 85, damping: 15 },
    },
  };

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
    <section ref={ref} className="py-20 bg-cream/10 relative z-10 overflow-hidden">
      <Container>
        <SectionTitle
          title="Dokumen Keputusan & SK Resmi"
          subtitle="Unduh atau tinjau surat keputusan dan dokumen resmi kepengurusan secara instan."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {documentData.documents.map((doc) => (
            <motion.div key={doc.id} variants={cardVariants} className="h-full">
              <Card className="p-6 border border-neutral-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 rounded-[24px] bg-white h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase px-3 py-1 rounded-full">
                      {doc.category}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                      {doc.status || "Aktif"}
                    </span>
                  </div>

                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3.5 rounded-2xl bg-soft text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-base text-text mb-1 leading-snug">
                        {doc.title}
                      </h4>
                      <p className="font-heading text-xs text-text-muted break-all pr-2">
                        {doc.number}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-secondary leading-relaxed font-body mb-6">
                    {doc.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-100">
                  <a
                    href={`/documents/${doc.fileName}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full text-xs font-bold border border-neutral-200 bg-transparent text-text hover:bg-neutral-50 hover:text-dark transition-all duration-200 h-9 gap-1.5"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Lihat</span>
                  </a>
                  <Button
                    variant="default"
                    size="sm"
                    className="rounded-full gap-1.5 text-xs font-bold flex items-center justify-center shadow-none hover:bg-dark"
                    onClick={(e) => handleDownload(e, doc.fileName)}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
