"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Sun, Combine, Layers } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { guideTipsData } from "@/data/guideData";

const IconMap = {
  Sparkles: Sparkles,
  Sun: Sun,
  Combine: Combine,
  Layers: Layers,
};

export default function GuideTips() {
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
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-soft/20 rounded-full blur-[90px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Tips Sukses Membuat Ecobrick"
          subtitle="Beberapa aturan praktis kecil untuk memastikan botol ecobrick Anda tidak busuk dan awet selamanya."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {guideTipsData.map((tip) => {
            const IconComponent = IconMap[tip.iconName] || Sparkles;
            return (
              <motion.div key={tip.id} variants={cardVariants}>
                <Card 
                  className="flex flex-col sm:flex-row gap-5 p-6 md:p-8 bg-white border border-primary/5 border-l-4 border-l-primary hover:shadow-lg transition-all duration-300 rounded-[24px] h-full group"
                >
                  {/* Alert Icon Side */}
                  <div className="p-3 rounded-2xl bg-soft text-primary w-fit h-fit shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-5.5 w-5.5" />
                  </div>

                  {/* Alert Content Side */}
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-base text-text font-heading group-hover:text-primary transition-colors">
                      {tip.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed font-body">
                      {tip.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
