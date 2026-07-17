"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Milestone } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { activityTimelineData } from "@/data/activityData";

export default function ActivityTimeline() {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
          title="Alur Pelaksanaan Program KKN"
          subtitle="Jadwal rangkaian aksi pemberdayaan bertahap dari pemetaan masalah hingga peresmian fasilitas publik."
          align="center"
        />

        <div className="relative mt-16 pb-4">
          {/* Timeline Connector Line: Desktop */}
          <div className="absolute top-[35px] left-10 right-10 h-[2px] bg-soft hidden lg:block -z-10" />

          {/* Timeline Connector Line: Mobile */}
          <div className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-soft block lg:hidden -z-10" />

          <motion.div
            className="flex flex-col lg:flex-row gap-8 lg:gap-4 justify-between"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {activityTimelineData.map((stage) => (
              <motion.div
                key={stage.phase}
                variants={itemVariants}
                className="flex flex-row lg:flex-col gap-5 lg:gap-3 lg:items-center relative w-full lg:text-center lg:w-[13%]"
              >
                {/* Timeline Dot Circle */}
                <div className="relative flex justify-center items-center shrink-0">
                  <div className="h-12 w-12 rounded-full bg-soft text-primary font-bold text-sm flex items-center justify-center font-heading border-2 border-primary/20 shadow-sm z-10 group transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white hover:border-transparent">
                    {stage.phase}
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex flex-col gap-1 lg:items-center pt-1.5 lg:pt-0">
                  <h4 className="font-bold text-sm sm:text-base text-text font-heading leading-snug">
                    {stage.title}
                  </h4>
                  <p className="text-[11px] text-secondary leading-relaxed font-body lg:max-w-[130px]">
                    {stage.description}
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
