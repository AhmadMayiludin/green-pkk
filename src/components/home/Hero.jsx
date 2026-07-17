"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Leaf } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95, rotate: 1 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 80, damping: 20, delay: 0.3 },
    },
  };

  const handleScrollToGuide = (e) => {
    e.preventDefault();
    const targetElement = document.getElementById("guide");
    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-cream/40 via-white to-white overflow-hidden py-16 md:py-24"
    >
      {/* Background decorations */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-soft/30 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[550px] bg-primary/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            className="lg:col-span-6 flex flex-col items-start text-left gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* KKN Badge */}
            <motion.div variants={itemVariants}>
              <Badge 
                variant="soft" 
                className="px-3.5 py-1 text-xs font-semibold tracking-wide rounded-full border border-primary/20 bg-soft text-dark flex items-center gap-1.5 shadow-sm"
              >
                <Leaf className="h-3.5 w-3.5 text-primary animate-pulse" />
                Program KKN UBP Karawang 2026
              </Badge>
            </motion.div>

            {/* Heading */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-text font-heading leading-[1.1] md:leading-[1.08]"
            >
              Kelola <span className="text-primary relative inline-block">Sampah<span className="absolute bottom-1.5 left-0 w-full h-[6px] bg-primary/10 rounded-full -z-10" /></span> <br />
              Menjadi Karya Bersama
            </motion.h1>

            {/* Description */}
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg text-secondary leading-relaxed font-body max-w-xl"
            >
              Green PKK Setiajaya merupakan program pemberdayaan masyarakat dalam mengelola sampah plastik melalui ecobrick agar menjadi produk yang bermanfaat bagi lingkungan.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2"
            >
              <Button 
                variant="default" 
                size="lg"
                onClick={handleScrollToGuide}
                className="w-full sm:w-auto rounded-full shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/25 cursor-pointer flex items-center justify-center gap-2 group"
              >
                Pelajari Program
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <a 
                href="/documents/panduan-ecobrick.pdf"
                download="panduan-ecobrick.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full text-base font-semibold transition-all duration-200 border border-neutral-300 bg-white hover:bg-neutral-50 text-text hover:text-dark h-11 px-8 py-3 gap-2 shadow-sm active:scale-[0.98]"
              >
                <Download className="h-4 w-4 text-text/80" />
                Download Panduan
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image Column */}
          <motion.div 
            className="lg:col-span-6 relative w-full flex justify-center items-center lg:pl-6"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Graphic ornament: Dot Pattern */}
            <div className="absolute right-[-24px] top-[-24px] -z-10 text-primary/10 pointer-events-none hidden sm:block">
              <svg width="100" height="100" fill="currentColor">
                <pattern id="dotPattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="2" />
                </pattern>
                <rect width="100" height="100" fill="url(#dotPattern)" />
              </svg>
            </div>

            {/* Graphic ornament: Colored Blob behind image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-soft to-cream rounded-[32px] -rotate-3 scale-102 -z-20 shadow-md pointer-events-none" />
            <div className="absolute inset-0 bg-primary/5 rounded-[24px] blur-xl -z-10 pointer-events-none" />

            {/* Image Wrapper */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[1.3] overflow-hidden rounded-2xl shadow-xl border border-neutral-100 bg-neutral-50 group">
              <Image
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
                alt="Green Leaf Plant sprout - Green PKK Setiajaya"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Dynamic Overlay Label */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-md border border-white/20 flex items-center gap-2 max-w-[280px]">
                <div className="bg-primary p-1.5 rounded-full text-white">
                  <Leaf className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-secondary">Aksi Nyata</span>
                  <span className="text-xs font-semibold text-text">Bebas Plastik di Desa Setiajaya</span>
                </div>
              </div>
            </div>
            
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
