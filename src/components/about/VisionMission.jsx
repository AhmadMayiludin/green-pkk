"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Eye, Target, CheckCircle2 } from "lucide-react";
import Container from "../layout/Container";
import { Card } from "../ui/Card";
import { visionMissionData } from "@/data/aboutData";

const IconMap = {
  Eye: Eye,
  Target: Target,
};

export default function VisionMission() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute left-0 bottom-0 w-72 h-72 bg-soft/20 rounded-full blur-[90px] -z-10 pointer-events-none" />

      <Container>
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Card 1: Visi */}
          <motion.div variants={cardVariants}>
            <Card
              className="p-8 md:p-10 flex flex-col h-full bg-white border border-primary/5 hover:translate-y-[-6px] hover:shadow-lg transition-all duration-300 rounded-[24px] relative overflow-hidden group"
            >
              {/* Giant backdrop icon */}
              <div className="absolute -bottom-8 -right-8 text-primary/5 group-hover:text-primary/10 group-hover:scale-110 transition-all duration-500 pointer-events-none">
                <Eye className="w-32 h-32 stroke-[1]" />
              </div>

              <div className="p-4 rounded-2xl bg-soft text-primary mb-6 w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Eye className="h-6.5 w-6.5 stroke-[2]" />
              </div>

              <h3 className="text-2xl font-bold font-heading text-text mb-4">
                {visionMissionData.vision.title}
              </h3>

              <p className="text-sm sm:text-base text-secondary leading-relaxed font-body">
                {visionMissionData.vision.description}
              </p>
            </Card>
          </motion.div>

          {/* Card 2: Misi */}
          <motion.div variants={cardVariants}>
            <Card
              className="p-8 md:p-10 flex flex-col h-full bg-white border border-primary/5 hover:translate-y-[-6px] hover:shadow-lg transition-all duration-300 rounded-[24px] relative overflow-hidden group"
            >
              {/* Giant backdrop icon */}
              <div className="absolute -bottom-8 -right-8 text-primary/5 group-hover:text-primary/10 group-hover:scale-110 transition-all duration-500 pointer-events-none">
                <Target className="w-32 h-32 stroke-[1]" />
              </div>

              <div className="p-4 rounded-2xl bg-soft text-primary mb-6 w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Target className="h-6.5 w-6.5 stroke-[2]" />
              </div>

              <h3 className="text-2xl font-bold font-heading text-text mb-4">
                {visionMissionData.mission.title}
              </h3>

              <ul className="flex flex-col gap-4 font-body text-sm sm:text-base text-secondary">
                {visionMissionData.mission.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="shrink-0 p-0.5 rounded-full bg-soft text-primary mt-1">
                      <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
                    </div>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
