"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HelpCircle, Trash2, Scissors, Download, ArrowDownCircle, CheckCircle, CircleDot } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { guideTimelineSteps } from "@/data/guideData";

const IconMap = {
  FileOpen: CircleDot,
  Trash2: Trash2,
  Scissors: Scissors,
  ChevronUp: Download,
  ArrowDownCircle: ArrowDownCircle,
  CheckCircle: CheckCircle,
};

export default function GuideTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
      <Container className="max-w-3xl">
        <SectionTitle
          title="Tahapan Pembuatan Ecobrick"
          subtitle="Ikuti 6 langkah terstandarisasi ini demi memastikan ecobrick yang Anda buat memiliki kualitas tinggi."
          align="center"
        />

        <div className="relative mt-12 pl-8 sm:pl-12">
          {/* Vertical Timeline axis line */}
          <div className="absolute left-[23px] sm:left-[35px] top-6 bottom-6 w-[2px] bg-soft -z-10" />

          <motion.div
            className="flex flex-col gap-10 sm:gap-12"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {guideTimelineSteps.map((step) => {
              const IconComponent = IconMap[step.iconName] || HelpCircle;
              return (
                <motion.div
                  key={step.step}
                  variants={itemVariants}
                  className="flex gap-6 sm:gap-8 items-start relative group"
                >
                  {/* Timeline Badge/Dot */}
                  <div className="absolute -left-[45px] sm:-left-[57px] flex items-center justify-center shrink-0">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-soft text-primary border-2 border-primary/20 flex items-center justify-center font-bold text-sm sm:text-base font-heading shadow-sm group-hover:bg-primary group-hover:text-white group-hover:border-transparent transition-all duration-300 z-10">
                      <IconComponent className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="flex flex-col gap-1 b-white p-5 sm:p-6 rounded-2xl border border-neutral-100/60 shadow-sm hover:shadow-md transition-shadow duration-300 w-full">
                    {/* step index badge */}
                    <span className="text-[10px] uppercase font-bold tracking-widest text-primary font-heading">
                      Langkah {step.step}
                    </span>

                    {/* title */}
                    <h4 className="font-bold text-base sm:text-lg text-text font-heading mt-0.5 leading-snug group-hover:text-primary transition-colors">
                      {step.title}
                    </h4>

                    {/* desc */}
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed font-body mt-1">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
