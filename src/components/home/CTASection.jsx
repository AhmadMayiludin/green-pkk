"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Leaf, ArrowRight } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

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
    <section ref={ref} className="py-12 md:py-16 bg-white relative z-10">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          className="relative rounded-[24px] bg-gradient-to-br from-primary to-dark text-white p-8 md:p-16 overflow-hidden shadow-xl border border-primary/10 group cursor-default"
        >
          {/* Background decorative transparent leaves with hover effect */}
          <div className="absolute right-[-40px] bottom-[-40px] text-white/5 pointer-events-none group-hover:rotate-45 group-hover:scale-110 transition-all duration-700">
            <Leaf className="w-80 h-80 stroke-[0.8] rotate-12" />
          </div>
          <div className="absolute left-[-45px] top-[-45px] text-white/5 pointer-events-none group-hover:-rotate-45 group-hover:scale-110 transition-all duration-700">
            <Leaf className="w-48 h-48 stroke-[0.8] -rotate-[30deg]" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
            {/* Header Badge */}
            <div className="bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15 backdrop-blur-sm flex items-center gap-2">
              <Leaf className="h-4 w-4 text-soft animate-bounce" />
              <span className="text-xs font-bold tracking-wider uppercase text-soft">Program Sosialisasi</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-heading leading-tight md:leading-[1.15]">
              Mari Bersama Menjaga Lingkungan
            </h2>

            {/* Description */}
            <p className="text-base text-soft/80 leading-relaxed font-body max-w-lg mb-2">
              Gabung dalam gerakan kepedulian lingkungan Desa Setiajaya. Pelajari cara mengubah sampah plastik rumah tangga menjadi produk ecobrick siap guna.
            </p>

            {/* Button */}
            <Button
              onClick={handleScrollToGuide}
              className="bg-white text-primary hover:bg-[#FAF8F3] hover:text-dark hover:scale-[1.03] transition-all duration-300 rounded-full py-3.5 px-8 h-auto text-base font-bold shadow-lg border-transparent flex items-center justify-center gap-2 group cursor-pointer"
            >
              Pelajari Ecobrick
              <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
