"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";

export default function VideoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section 
      id="video-documentation" 
      ref={ref} 
      className="py-16 md:py-24 bg-soft/10 relative z-10 overflow-hidden border-t border-neutral-100"
    >
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-primary/5 rounded-full blur-[126px] -z-10 pointer-events-none" />

      <Container>
        <SectionTitle
          title="Dokumentasi Video Kegiatan"
          subtitle="Saksikan liputan dokumentasi komprehensif mengenai program pemberdayaan dan pengelolaan sampah plastik di Desa Setiajaya."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <Card className="overflow-hidden border border-neutral-200/80 shadow-xl rounded-[24px] bg-white p-2">
            <div className="relative w-full aspect-video rounded-[18px] overflow-hidden bg-black shadow-inner">
              <iframe
                src="https://www.youtube.com/embed/afrYd2lzLkY?autoplay=0&rel=0"
                title="Dokumentasi Video Kegiatan Green PKK Setiajaya"
                className="absolute inset-0 w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
