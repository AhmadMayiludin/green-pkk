"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, Users, RefreshCw } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { objectivesData } from "@/data/aboutData";

const IconMap = {
  BookOpen: BookOpen,
  Users: Users,
  RefreshCw: RefreshCw,
};

export default function Objectives() {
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
    <section ref={ref} className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
      <Container>
        <SectionTitle
          title="Tujuan Program Kami"
          subtitle="Tiga pilar utama penggerak gerakan daur ulang mandiri yang kami canangkan bersama masyarakat."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {objectivesData.map((obj) => {
            const IconComponent = IconMap[obj.iconName] || BookOpen;
            return (
              <motion.div key={obj.id} variants={cardVariants}>
                <Card 
                  className="p-6 md:p-8 flex flex-col items-center text-center justify-center bg-white border border-primary/5 hover:translate-y-[-6px] hover:shadow-lg transition-all duration-300 rounded-[24px] h-full group"
                >
                  <div className="p-3.5 rounded-2xl bg-soft text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-6 w-6 stroke-[2]" />
                  </div>

                  <h4 className="font-bold text-lg text-text font-heading mb-3 group-hover:text-primary transition-colors">
                    {obj.title}
                  </h4>

                  <p className="text-sm text-secondary leading-relaxed font-body">
                    {obj.description}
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
