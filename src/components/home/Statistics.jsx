"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Package, Calendar, Award, ClipboardList, ShieldCheck } from "lucide-react";
import Container from "../layout/Container";
import { Card } from "../ui/Card";
import { statisticsData } from "@/data/homepageData";

const IconMap = {
  Users: Users,
  Package: Package,
  Calendar: Calendar,
  Award: Award,
  ClipboardList: ClipboardList,
  ShieldCheck: ShieldCheck,
};

function CountUpNumber({ value, suffix, trigger }) {
  const [count, setCount] = useState(0);
  const isNumeric = !isNaN(value) && !isNaN(parseFloat(value));
  
  useEffect(() => {
    if (!trigger || !isNumeric) return;
    
    let start = 0;
    const end = parseInt(value, 10);
    const duration = 1200; // ms
    const incrementTime = 20; // ms
    const totalSteps = duration / incrementTime;
    const increment = end / totalSteps;
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [value, trigger, isNumeric]);

  if (!isNumeric) {
    return (
      <span className="text-base md:text-lg font-bold block leading-relaxed break-all">
        {value}
        {suffix}
      </span>
    );
  }

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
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
    <section ref={ref} className="py-12 bg-cream/30 relative z-10">
      <Container>
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {statisticsData.map((stat) => {
            const IconComponent = IconMap[stat.iconName] || Users;
            return (
              <motion.div key={stat.id} variants={cardVariants}>
                <Card 
                  className="p-6 md:p-8 flex flex-col items-center text-center justify-center border border-primary/5 hover:translate-y-[-8px] hover:shadow-lg transition-all duration-300 rounded-[24px] bg-white h-full cursor-default select-none relative overflow-hidden group"
                >
                  {/* Decorative faint background leaf glow */}
                  <div className="absolute -bottom-8 -right-8 text-primary/5 group-hover:text-primary/10 group-hover:scale-125 transition-all duration-500 pointer-events-none">
                    <IconComponent className="w-24 h-24 stroke-[1]" />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-soft text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-6 w-6 stroke-[2]" />
                  </div>

                  <h3 className="text-3xl md:text-4xl font-extrabold text-text font-heading tracking-tight mb-2">
                    <CountUpNumber 
                      value={stat.value} 
                      suffix={stat.suffix} 
                      trigger={isInView} 
                    />
                  </h3>

                  <p className="font-semibold text-sm text-text/90 font-heading mb-1">
                    {stat.label}
                  </p>

                  <p className="text-xs text-secondary font-body">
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
