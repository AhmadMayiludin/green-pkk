"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldAlert, GitFork, Users, FileCheck, ArrowRight, ArrowDown } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { coordinationFlowData } from "@/data/organizationData";

const IconMap = {
  ArrowDown: ShieldAlert, // Ketua
  Shuffle: GitFork,      // Koordinator
  Users: Users,          // Anggota
  FileCheck: FileCheck,  // Pelaporan
};

export default function CoordinationFlow() {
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
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
      <Container>
        <SectionTitle
          title="Alur Koordinasi Kerja"
          subtitle="Diagram regulasi penyampaian gagasan, pembagian tugas harian, dan pertanggungjawaban di lapangan."
          align="center"
        />

        <motion.div
          className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-12 w-full"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {coordinationFlowData.map((flow, index) => {
            const IconComponent = IconMap[flow.iconName] || Users;
            const isLast = index === coordinationFlowData.length - 1;

            return (
              <React.Fragment key={flow.id}>
                {/* Flow Step Card */}
                <motion.div variants={cardVariants} className="w-full lg:w-[22%]">
                  <Card 
                    className="p-6 flex flex-col items-center text-center justify-center bg-white border border-primary/5 hover:translate-y-[-4px] hover:shadow-md transition-all duration-300 rounded-[24px] h-full group"
                  >
                    {/* Circle Step Number */}
                    <div className="absolute top-4 left-4 h-6 w-6 rounded-full bg-soft text-primary text-[10px] font-bold flex items-center justify-center font-heading">
                      0{flow.id}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-neutral-50 text-text/75 group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-4 mt-2">
                      <IconComponent className="h-5 w-5" />
                    </div>

                    <h4 className="font-bold text-base text-text font-heading mb-2 leading-snug group-hover:text-primary transition-colors">
                      {flow.title}
                    </h4>

                    <p className="text-xs text-secondary leading-relaxed font-body">
                      {flow.description}
                    </p>
                  </Card>
                </motion.div>

                {/* Arrow Interconnector */}
                {!isLast && (
                  <motion.div 
                    variants={cardVariants}
                    className="flex justify-center items-center text-primary/30 shrink-0 py-2 py-0"
                  >
                    {/* Right Arrow on large screen, Down Arrow on smaller screens */}
                    <ArrowRight className="h-6 w-6 hidden lg:block animate-pulse" />
                    <ArrowDown className="h-6 w-6 lg:hidden animate-pulse" />
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
