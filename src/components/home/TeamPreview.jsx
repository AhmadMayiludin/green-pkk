"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MessageSquareQuote } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { teamData } from "@/data/homepageData";
import { Card } from "../ui/Card";

export default function TeamPreview() {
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
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  };

  return (
    <section 
      id="team" 
      ref={ref} 
      className="py-20 md:py-28 bg-white relative z-10 overflow-hidden"
    >
      {/* Visual backgrounds */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-soft/20 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <Container>
        <SectionTitle
          title="Pengelola Program"
          subtitle="Kolaborasi mahasiswa KKN UBP Karawang and kader PKK Desa Setiajaya yang berdedikasi menggerakan aksi peduli lingkungan."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {teamData.map((member) => (
            <motion.div key={member.id} variants={cardVariants}>
              <Card 
                className="p-6 border border-neutral-100/60 shadow-sm hover:shadow-xl hover:translate-y-[-6px] transition-all duration-300 rounded-[24px] bg-white flex flex-col h-full group"
              >
                {/* Role Badge */}
                <div className="mb-4">
                  <span className="text-[10px] tracking-wider uppercase font-extrabold text-primary bg-primary/10 px-3.5 py-1.5 rounded-full inline-block font-heading">
                    {member.role}
                  </span>
                </div>

                {/* Profile Details */}
                <div className="flex flex-col flex-grow">
                  <h4 className="font-bold text-lg text-text font-heading group-hover:text-primary transition-colors mb-2">
                    {member.name}
                  </h4>
                  
                  {/* Divider */}
                  <div className="w-8 h-0.5 bg-soft group-hover:w-16 transition-all duration-300 mb-4" />

                  {/* Quote */}
                  <p className="text-xs text-secondary leading-relaxed font-body italic flex gap-2 items-start mt-1 flex-grow">
                    <MessageSquareQuote className="h-4.5 w-4.5 text-primary shrink-0 opacity-40 -mt-0.5" />
                    <span>&ldquo;{member.quote}&rdquo;</span>
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Complete Team Structure */}
        <motion.div 
          className="flex justify-center mt-6"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Link 
            href="/pengelola"
            className="rounded-full bg-white hover:bg-neutral-50 px-8 flex items-center gap-2 border border-neutral-200 inline-flex items-center justify-center text-base font-semibold h-11 transition-all duration-200 active:scale-[0.98]"
          >
            Lihat Struktur Lengkap
            <ArrowRight className="h-4 w-4 text-primary" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
