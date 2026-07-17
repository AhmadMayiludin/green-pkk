"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarRange, Users2, CheckSquare, Armchair } from "lucide-react";
import Container from "../layout/Container";
import { Card } from "../ui/Card";
import { activityStatsData } from "@/data/activityData";

const IconMap = {
  CalendarRange: CalendarRange,
  Users2: Users2,
  CheckSquare: CheckSquare,
  Armchair: Armchair,
};

export default function ActivityStats() {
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
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section ref={ref} className="py-16 bg-white relative z-10 overflow-hidden border-t border-neutral-100">
      <Container>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 justify-between"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {activityStatsData.map((stat) => {
            const IconComponent = IconMap[stat.iconName] || CheckSquare;
            return (
              <motion.div key={stat.id} variants={cardVariants}>
                <Card 
                  className="p-6 md:p-8 flex flex-col bg-white border border-primary/5 hover:translate-y-[-4px] hover:shadow-md transition-all duration-300 rounded-[24px] h-full relative overflow-hidden group"
                >
                  {/* Decorative background circle */}
                  <div className="absolute right-0 bottom-0 text-primary/5 group-hover:text-primary/10 group-hover:scale-110 transition-all duration-500 pointer-events-none">
                    <IconComponent className="w-20 h-20 stroke-[1]" />
                  </div>

                  <div className="p-3 rounded-2xl bg-soft text-primary mb-4 w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-5.5 w-5.5 stroke-[2]" />
                  </div>

                  {/* Value */}
                  <span className="text-3xl font-extrabold text-text font-heading group-hover:text-primary transition-colors">
                    {stat.value}
                  </span>

                  {/* Title */}
                  <h4 className="font-bold text-sm text-text font-heading mt-2">
                    {stat.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-secondary leading-relaxed font-body mt-1">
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
