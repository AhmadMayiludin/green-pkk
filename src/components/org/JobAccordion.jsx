"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Target, ShieldAlert, CheckCircle2 } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Accordion, AccordionItem } from "../ui/Accordion";
import { jobDescriptionsData } from "@/data/organizationData";

export default function JobAccordion() {
  const [activeItem, setActiveItem] = useState("ketua");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const handleToggle = (value) => {
    setActiveItem(activeItem === value ? null : value);
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden">
      {/* Soft color blob background */}
      <div className="absolute left-0 top-1/4 w-80 h-80 bg-soft/20 rounded-full blur-[100px] pointer-events-none" />

      <Container className="max-w-4xl">
        <SectionTitle
          title="Job Description Pengurus"
          subtitle="Rincian wewenang, tugas pokok harian, dan target capaian terukur dari masing-masing bidang pengelola."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion>
            {jobDescriptionsData.map((job) => (
              <AccordionItem
                key={job.id}
                value={job.id}
                title={job.title}
                openValue={activeItem}
                onToggle={handleToggle}
              >
                {/* Job Details Inside Accordion */}
                <div className="flex flex-col gap-5 pt-2">
                  {/* Paragraph info */}
                  <p className="text-secondary leading-relaxed text-sm font-body">
                    {job.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                    {/* Tugas Kelompok */}
                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary font-heading flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5" />
                        Tugas Utama & Tanggung Jawab
                      </span>
                      <ul className="flex flex-col gap-2.5 font-body text-xs leading-relaxed text-secondary/90">
                        {job.duties.map((duty, idx) => (
                          <li key={idx} className="flex gap-2 items-start">
                            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                            <span>{duty}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Target Divisi */}
                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary font-heading flex items-center gap-1.5">
                        <Target className="h-3.5 w-3.5" />
                        Target Capaian Divisi
                      </span>
                      <div className="p-4 rounded-2xl bg-soft/50 border border-primary/10 flex items-start gap-2.5 h-full">
                        <div className="bg-primary/10 p-1 rounded-full text-primary shrink-0 mt-0.5">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-xs font-medium text-text/80 font-heading leading-relaxed">
                          {job.target}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </Container>
    </section>
  );
}
