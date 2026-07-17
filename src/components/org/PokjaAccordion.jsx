"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserCheck, User, FileText, Users, Bookmark } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Accordion, AccordionItem } from "../ui/Accordion";
import { Card } from "../ui/Card";
import { pkkData } from "@/data/pkkData";

export default function PokjaAccordion() {
  const [activeItem, setActiveItem] = useState("pokja1");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const handleToggle = (value) => {
    setActiveItem(activeItem === value ? null : value);
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden">
      {/* Background shape */}
      <div className="absolute left-0 top-1/4 w-80 h-80 bg-soft/20 rounded-full blur-[100px] pointer-events-none" />

      <Container className="max-w-4xl">
        <SectionTitle
          title="Detail Kelompok Kerja (POKJA)"
          subtitle="Daftar lengkap kepengurusan dan personil penanggung jawab Kelompok Kerja I hingga IV."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion>
            {pkkData.pokja.map((pk) => (
              <AccordionItem
                key={pk.id}
                value={pk.id}
                title={`${pk.name} — ${pk.bidang}`}
                openValue={activeItem}
                onToggle={handleToggle}
              >
                {/* Details layout inside Accordion */}
                <div className="pt-2">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                    {/* Ketua Card */}
                    <Card className="p-4 border border-neutral-100 flex flex-col items-center text-center justify-center bg-neutral-50/50 hover:bg-neutral-50 transition-colors rounded-2xl h-full">
                      <div className="p-2.5 rounded-full bg-soft text-primary mb-2">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <span className="text-[9px] font-extrabold text-secondary uppercase font-heading tracking-wider">
                        Ketua
                      </span>
                      <h5 className="font-bold text-sm text-text font-heading mt-1 leading-snug">
                        {pk.ketua}
                      </h5>
                    </Card>

                    {/* Wakil Card */}
                    <Card className="p-4 border border-neutral-100 flex flex-col items-center text-center justify-center bg-neutral-50/50 hover:bg-neutral-50 transition-colors rounded-2xl h-full">
                      <div className="p-2.5 rounded-full bg-soft text-primary mb-2">
                        <User className="h-5 w-5" />
                      </div>
                      <span className="text-[9px] font-extrabold text-secondary uppercase font-heading tracking-wider">
                        Wakil Ketua
                      </span>
                      <h5 className="font-bold text-sm text-text font-heading mt-1 leading-snug">
                        {pk.wakil}
                      </h5>
                    </Card>

                    {/* Sekretaris Card */}
                    <Card className="p-4 border border-neutral-100 flex flex-col items-center text-center justify-center bg-neutral-50/50 hover:bg-neutral-50 transition-colors rounded-2xl h-full">
                      <div className="p-2.5 rounded-full bg-soft text-primary mb-2">
                        <FileText className="h-5 w-5" />
                      </div>
                      <span className="text-[9px] font-extrabold text-secondary uppercase font-heading tracking-wider">
                        Sekretaris
                      </span>
                      <h5 className="font-bold text-sm text-text font-heading mt-1 leading-snug">
                        {pk.sekretaris}
                      </h5>
                    </Card>

                    {/* Anggota Card */}
                    <Card className="p-4 border border-neutral-100 flex flex-col items-center text-center justify-center bg-neutral-50/50 hover:bg-neutral-50 transition-colors rounded-2xl h-full">
                      <div className="p-2.5 rounded-full bg-soft text-primary mb-2">
                        <Users className="h-5 w-5" />
                      </div>
                      <span className="text-[9px] font-extrabold text-secondary uppercase font-heading tracking-wider">
                        Anggota
                      </span>
                      <h5 className="font-bold text-sm text-text font-heading mt-1 leading-snug">
                        {pk.anggota.join(", ")}
                      </h5>
                    </Card>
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
