"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Leaf, Heart, TrendingUp } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { benefitsData } from "@/data/aboutData";

const IconMap = {
  Leaf: Leaf,
  Heart: Heart,
  TrendingUp: TrendingUp,
};

export default function Benefits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden">
      {/* Visual glowing orb */}
      <div className="absolute right-0 top-1/2 w-80 h-80 bg-soft/[0.15] rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Manfaat Program"
          subtitle="Dampak positif jangka panjang yang dihasilkan dari setiap botol plastik yang berhasil diolah menjadi ecobrick."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {benefitsData.map((benefit) => {
            const IconComponent = IconMap[benefit.iconName] || Leaf;
            return (
              <motion.div key={benefit.id} variants={cardVariants}>
                <Card 
                  className="p-8 flex flex-col bg-white border border-primary/5 hover:translate-y-[-6px] hover:shadow-lg transition-all duration-300 rounded-[24px] h-full relative overflow-hidden group"
                >
                  {/* Decorative background glow */}
                  <div className="absolute -bottom-8 -right-8 text-primary/5 group-hover:text-primary/10 group-hover:scale-110 transition-all duration-500 pointer-events-none">
                    <IconComponent className="w-24 h-24 stroke-[1]" />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-soft text-primary mb-6 w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-6 w-6 stroke-[2]" />
                  </div>

                  <h4 className="font-bold text-lg text-text font-heading mb-3 group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h4>

                  <p className="text-sm text-secondary leading-relaxed font-body">
                    {benefit.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
