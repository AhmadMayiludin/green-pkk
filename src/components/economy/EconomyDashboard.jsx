"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Coins, Award, Armchair, ArrowUpRight } from "lucide-react";
import Container from "../layout/Container";
import { Card } from "../ui/Card";
import { economyStatsData } from "@/data/economyData";

const IconMap = {
  produksi: Layers,
  biaya: Coins,
  nilai: ArrowUpRight,
  produk: Armchair,
};

export default function EconomyDashboard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section ref={ref} className="py-16 bg-white relative z-10 overflow-hidden">
      <Container>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {economyStatsData.map((stat) => {
            const IconComponent = IconMap[stat.id] || Layers;
            return (
              <motion.div key={stat.id} variants={cardVariants}>
                <Card 
                  className="p-6 md:p-8 flex flex-col bg-white border border-neutral-100 hover:border-primary/10 hover:shadow-lg transition-all duration-300 rounded-[24px] h-full relative overflow-hidden group justify-between"
                >
                  {/* Decorative background glow circle */}
                  <div className="absolute right-0 bottom-0 text-primary/5 group-hover:text-primary/10 group-hover:scale-110 transition-all duration-500 pointer-events-none">
                    <IconComponent className="w-20 h-20 stroke-[1]" />
                  </div>

                  <div>
                    {/* Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-2xl bg-neutral-50 text-text/70 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <IconComponent className="h-5.5 w-5.5" />
                      </div>
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase font-heading">
                        {stat.badge}
                      </span>
                    </div>

                    {/* Value */}
                    <span className="text-3xl font-extrabold text-text font-heading group-hover:text-primary transition-colors block">
                      {stat.value}
                    </span>

                    {/* Title */}
                    <h4 className="font-bold text-sm text-text font-heading mt-2">
                      {stat.title}
                    </h4>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-secondary leading-relaxed font-body mt-2 pt-2 border-t border-neutral-100/50">
                    {stat.description}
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
