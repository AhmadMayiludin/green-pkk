"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { timelineData } from "@/data/aboutData";

export default function TimelineProgram() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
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
          title="Timeline Program KKN 2026"
          subtitle="Rencana kerja terstruktur dari fase persiapan hingga pemeliharaan mandiri oleh warga Desa Setiajaya."
          align="center"
        />

        <div className="relative mt-16 pb-6">
          {/* Connecting Line: Desktop (Horizontal) */}
          <div className="absolute top-[39px] left-12 right-12 h-[2px] bg-soft hidden md:block -z-10" />

          {/* Connecting Line: Mobile (Vertical) */}
          <div className="absolute left-[27px] top-6 bottom-6 w-[2px] bg-soft block md:hidden -z-10" />

          <motion.div
            className="flex flex-col md:flex-row gap-8 md:gap-4 justify-between"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {timelineData.map((item) => (
              <motion.div
                key={item.phase}
                variants={itemVariants}
                className="flex flex-row md:flex-col gap-6 md:gap-4 md:items-center relative w-full md:text-center md:w-[18%]"
              >
                {/* Timeline Dot Indicator */}
                <div className="relative flex justify-center items-center shrink-0">
                  {/* Indicator ring */}
                  <div className="h-14 w-14 rounded-full bg-soft text-primary font-bold text-base flex items-center justify-center font-heading border-2 border-primary/20 shadow-sm z-10 group transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white hover:border-transparent">
                    {item.phase}
                  </div>
                </div>

                {/* Content Block */}
                <div className="flex flex-col gap-1.5 md:items-center pt-2 md:pt-0">
                  {/* Date badge */}
                  <div className="flex items-center gap-1 text-[11px] font-bold text-primary tracking-wide uppercase font-heading bg-soft/50 md:bg-soft/30 px-2.5 py-0.5 rounded-full w-fit">
                    <Calendar className="h-3 w-3" />
                    <span>{item.date}</span>
                  </div>

                  {/* Title */}
                  <h4 className="font-bold text-base text-text font-heading mt-1 leading-snug">
                    {item.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-secondary leading-relaxed font-body md:max-w-[150px]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
