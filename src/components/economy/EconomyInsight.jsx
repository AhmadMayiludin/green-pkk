"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Users, PiggyBank } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { economicInsightsData } from "@/data/economyData";

const IconMap = {
  TrendingUp: TrendingUp,
  Group: Users,
  PiggyBank: PiggyBank,
};

export default function EconomyInsight() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden border-t border-neutral-100/50">
      {/* Background glowing spot */}
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-soft/[0.15] rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Ekosistem Insight & Manfaat Keuangan"
          subtitle="Tiga kesimpulan utama efektivitas anggaran serta keberhasilan sinergi program pengabdian."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {economicInsightsData.map((insight) => {
            const IconComponent = IconMap[insight.iconName] || TrendingUp;
            return (
              <motion.div key={insight.id} variants={cardVariants}>
                <Card 
                  className="p-8 flex flex-col bg-white border border-primary/5 hover:translate-y-[-6px] hover:shadow-lg transition-all duration-300 rounded-[24px] h-full relative overflow-hidden group justify-between"
                >
                  <div>
                    {/* Circle Icon Badge */}
                    <div className="p-3.5 rounded-2xl bg-soft text-primary mb-6 w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <IconComponent className="h-6 w-6 stroke-[2]" />
                    </div>

                    {/* Title */}
                    <h4 className="font-bold text-lg text-text font-heading mb-3 group-hover:text-primary transition-colors leading-snug">
                      {insight.title}
                    </h4>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-secondary font-body leading-relaxed">
                      {insight.description}
                    </p>
                  </div>

                  {/* Decorative number counter */}
                  <span className="text-[10px] font-black uppercase text-primary/10 group-hover:text-primary/20 font-heading tracking-widest text-right mt-6 block">
                    IK-0{insight.id}
                  </span>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
