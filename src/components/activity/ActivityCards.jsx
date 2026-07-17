"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Calendar, MapPin, CheckCircle } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { activitiesData } from "@/data/activityData";

export default function ActivityCards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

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
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden">
      {/* Background soft glowing circle */}
      <div className="absolute right-0 bottom-1/4 w-80 h-80 bg-soft/20 rounded-full blur-[100px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Daftar Aksi Pengabdian"
          subtitle="Kompilasi rekam jejak pelaksanaan program kerja di perkampungan bersama warga Desa Setiajaya."
          align="center"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {activitiesData.map((activity) => (
            <motion.div key={activity.id} variants={cardVariants}>
              <Card 
                className="overflow-hidden border border-neutral-100/60 shadow-sm hover:shadow-xl hover:translate-y-[-6px] transition-all duration-300 rounded-[24px] bg-white flex flex-col h-full group"
              >
                {/* Visual Image Banner with Loading skeleton placeholder */}
                <CardImageWrapper src={activity.image} alt={activity.title} />

                {/* Card Content Details */}
                <div className="p-6 flex flex-col flex-grow bg-white">
                  {/* Badge Row */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full px-3 py-0.5 text-[10px] font-bold font-heading flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-emerald-600 shrink-0" />
                      {activity.statusBadge}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="font-bold text-base sm:text-lg text-text font-heading group-hover:text-primary transition-colors leading-snug mb-3">
                    {activity.title}
                  </h4>

                  {/* Metadata: Date and Location */}
                  <div className="flex flex-col gap-2 font-body text-xs text-secondary/80 mb-4 pb-4 border-b border-neutral-100/50">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>{activity.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{activity.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-secondary/90 leading-relaxed font-body flex-grow">
                    {activity.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

// Subcomponent: image helper with loading skeleton state on load
function CardImageWrapper({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-150 relative">
      {/* Skeleton skeleton back */}
      {!loaded && (
        <div className="absolute inset-0 bg-neutral-100 animate-pulse flex items-center justify-center">
          <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      )}

      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover transition-all duration-750 group-hover:scale-105 ${
          loaded ? "opacity-100 filter blur-0" : "opacity-0 filter blur-sm"
        }`}
        onLoad={() => setLoaded(true)}
        sizes="(max-width: 768px) 100vw, 33vw"
      />
    </div>
  );
}
