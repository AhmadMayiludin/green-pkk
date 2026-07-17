"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trash2, Sparkles, Hammer, ShoppingBag, CheckCircle2, ChevronRight, ArrowDown } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { flowStepsData } from "@/data/homepageData";
import { Card } from "../ui/Card";

const IconMap = {
  Trash2: Trash2,
  Sparkles: Sparkles,
  Hammer: Hammer,
  ShoppingBag: ShoppingBag,
  CheckCircle2: CheckCircle2,
};

export default function FlowSection() {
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
    hidden: { opacity: 0, scale: 0.92, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section 
      id="guide" 
      ref={ref} 
      className="py-20 md:py-28 bg-cream/20 relative z-10 overflow-hidden"
    >
      {/* Curved green glow in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[300px] bg-soft/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <Container>
        <SectionTitle
          title="Bagaimana Program Ini Berjalan"
          subtitle="Proses terstandarisasi kami memilah dan mengolah limbah plastik rumah tangga warga menjadi perabotan serbaguna."
          align="center"
        />

        <motion.div
          className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-3 mt-12 w-full"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {flowStepsData.map((step, index) => {
            const IconComponent = IconMap[step.iconName] || Trash2;
            const isLast = index === flowStepsData.length - 1;

            return (
              <React.Fragment key={step.id}>
                {/* Flow Step Card */}
                <motion.div 
                  className="w-full lg:w-[18%] flex-grow"
                  variants={cardVariants}
                >
                  <Card 
                    className="p-6 flex flex-col items-center text-center bg-white border border-primary/5 hover:translate-y-[-6px] hover:shadow-lg transition-all duration-300 rounded-[24px] h-full sm:min-h-[220px] relative group"
                  >
                    {/* Number Badge */}
                    <div className="absolute top-4 left-4 h-6 w-6 rounded-full bg-cream text-dark font-extrabold text-xs flex items-center justify-center font-heading border border-primary/5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {step.id}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-soft text-primary mt-4 mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-6 w-6" />
                    </div>

                    <h4 className="font-bold text-base text-text font-heading mb-2 leading-tight">
                      {step.title}
                    </h4>

                    <p className="text-xs text-secondary leading-relaxed font-body">
                      {step.description}
                    </p>
                  </Card>
                </motion.div>

                {/* Connecting Arrow */}
                {!isLast && (
                  <div className="flex items-center justify-center py-2 lg:py-0 text-primary/30 shrink-0">
                    {/* Desktop Arrow */}
                    <ChevronRight className="h-6 w-6 hidden lg:block animate-pulse" />
                    {/* Mobile/Tablet Arrow */}
                    <ArrowDown className="h-5 w-5 lg:hidden animate-bounce mt-1 mb-1" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
