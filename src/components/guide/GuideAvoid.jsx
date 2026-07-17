"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AlertTriangle, Droplet, FileText, Ban } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { avoidItemsData } from "@/data/guideData";

const IconMap = {
  Droplet: Droplet,
  FileText: FileText,
  ShieldAlert: AlertTriangle,
  Smile: Ban,
};

export default function GuideAvoid() {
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
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
      <Container>
        <SectionTitle
          title="Hal yang Harus Dihindari"
          subtitle="Jangan lakukan kesalahan-kesalahan berikut agar ecobrick Anda aman secara higienis dan memiliki kekuatan konstruksi maksimal."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {avoidItemsData.map((item) => {
            const IconComponent = IconMap[item.iconName] || AlertTriangle;
            return (
              <motion.div key={item.id} variants={cardVariants}>
                <Card 
                  className="p-6 flex flex-col justify-between bg-white border border-neutral-100 hover:border-red-100 hover:shadow-lg transition-all duration-300 rounded-[24px] h-full relative overflow-hidden group"
                >
                  {/* Caution highlight border */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-red-400 opacity-60 group-hover:opacity-100 transition-opacity" />

                  <div>
                    {/* Circle Red Warn Icon */}
                    <div className="p-3 rounded-2xl bg-red-50 text-red-500 w-fit mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300">
                      <IconComponent className="h-5 w-5" />
                    </div>

                    <h4 className="font-bold text-base text-text font-heading mb-2 leading-snug group-hover:text-red-500 transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-xs text-secondary leading-relaxed font-body">
                      {item.description}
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
