"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { monthlyProductionData, productDistributionData } from "@/data/economyData";

// Circumference calculation for Donut Chart (Radius = 70)
const radius = 70;
const circumference = 2 * Math.PI * radius; // Approx 439.82

// Pre-calculate accumulated percent offsets for slice placement
let tempOffsetSum = 0;
const pieOffsets = productDistributionData.map((item) => {
  const currentOffset = tempOffsetSum;
  tempOffsetSum += item.value;
  return currentOffset;
});

export default function EconomyChart() {
  // Interactive hover states
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredPie, setHoveredPie] = useState(null);


  return (
    <section className="py-16 md:py-24 bg-white relative z-10 overflow-hidden">
      <Container>
        <SectionTitle
          title="Visualisasi Valuasi & Distribusi"
          subtitle="Grafik ringkasan progres produksi ecobrick setiap bulan dan alokasi produk daur ulang."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 mt-12">
          
          {/* Column Left: Monthly Production (Bar Chart) */}
          <Card className="lg:col-span-7 p-6 sm:p-8 border border-neutral-100 hover:shadow-lg transition-all duration-300 rounded-[24px] bg-white flex flex-col h-full justify-between">
            <div>
              <h4 className="font-extrabold text-base sm:text-lg text-text font-heading">
                Tren Produksi Bulanan (Botol)
              </h4>
              <p className="text-xs text-secondary font-body mt-1">
                Grafik jumlah botol ecobrick 600ml terkumpul per periode aksi.
              </p>
            </div>

            {/* SVG custom Bar Chart */}
            <div className="relative h-64 mt-8 flex flex-col justify-end">
              {/* Grid Y-Axis Guide Lines */}
              <div className="absolute inset-x-0 top-0 h-full flex flex-col justify-between pointer-events-none text-[10px] text-secondary/35 font-heading">
                <div className="w-full border-b border-dashed border-neutral-150 pb-1">80 Botol</div>
                <div className="w-full border-b border-dashed border-neutral-150 pb-1">60 Botol</div>
                <div className="w-full border-b border-dashed border-neutral-150 pb-1">40 Botol</div>
                <div className="w-full border-b border-dashed border-neutral-150 pb-1">20 Botol</div>
                <div className="w-full border-b border-dashed border-neutral-150 pb-1">0 Botol</div>
              </div>

              {/* Bars flex list */}
              <div className="relative flex justify-around items-end h-52 px-4 sm:px-8 z-10">
                {monthlyProductionData.map((data, index) => {
                  const maxVal = 80;
                  const ratio = data.produksi / maxVal;
                  const barHeightPercent = `${ratio * 100}%`;

                  return (
                    <div 
                      key={data.name} 
                      className="flex flex-col justify-end items-center group relative w-1/4 h-full"
                    >
                      {/* Interaction tooltip bubble */}
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={hoveredBar === index ? { opacity: 1, y: -5 } : { opacity: 0, y: 10 }}
                        className="absolute -top-12 bg-dark text-white text-xs px-2.5 py-1.5 rounded-xl font-heading shadow-md pointer-events-none z-20 flex flex-col items-center gap-0.5"
                      >
                        <span className="font-extrabold">{data.produksi} Botol</span>
                        <div className="w-1.5 h-1.5 bg-dark rotate-45 -mb-2 mt-0.5" />
                      </motion.div>

                      {/* Bar Pillar */}
                      <motion.div
                        onMouseEnter={() => setHoveredBar(index)}
                        onMouseLeave={() => setHoveredBar(null)}
                        className={`w-12 sm:w-16 rounded-t-2xl cursor-pointer origin-bottom transition-colors duration-200 ${
                          hoveredBar === index ? "bg-primary shadow-md" : "bg-soft"
                        }`}
                        style={{ height: barHeightPercent }}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ type: "spring", stiffness: 60, damping: 12, delay: index * 0.1 }}
                      />

                      {/* Bar label month */}
                      <span className="text-xs font-bold text-text font-heading mt-3 uppercase tracking-wide">
                        {data.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Column Right: Distribution Ratio (Pie Chart/Donut) */}
          <Card className="lg:col-span-5 p-6 sm:p-8 border border-neutral-100 hover:shadow-lg transition-all duration-300 rounded-[24px] bg-white flex flex-col h-full justification-between">
            <div>
              <h4 className="font-extrabold text-base sm:text-lg text-text font-heading">
                Persentase Distribusi Produk
              </h4>
              <p className="text-xs text-secondary font-body mt-1">
                Pembagian porsi pemanfaatan total botol ke aneka macam furniture.
              </p>
            </div>

            {/* Custom SVG Donut Pie render */}
            <div className="flex flex-col sm:flex-row items-center gap-6 mt-8 justify-around flex-grow">
              
              {/* Circular SVG Area */}
              <div className="relative w-40 h-40 shrink-0">
                <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                  {productDistributionData.map((item, index) => {
                    const percentage = item.value;
                    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
                    const strokeDashoffset = -((pieOffsets[index] / 100) * circumference);

                    const isHovered = hoveredPie === index;

                    return (
                      <motion.circle
                        key={item.name}
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="transparent"
                        stroke={item.color}
                        strokeWidth={isHovered ? "20" : "15"}
                        strokeDasharray={strokeDasharray}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: strokeDashoffset }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="cursor-pointer origin-center"
                        onMouseEnter={() => setHoveredPie(index)}
                        onMouseLeave={() => setHoveredPie(null)}
                      />
                    );
                  })}
                </svg>

                {/* Donut Center Hole Text Layer */}
                <div className="absolute inset-0 flex flex-col items-center justify-center font-heading pointer-events-none">
                  <span className="text-[10px] uppercase font-bold text-secondary tracking-widest">Aset Program</span>
                  <span className="text-lg font-black text-text mt-0.5">150 Botol</span>
                </div>
              </div>

              {/* Legend List */}
              <div className="flex flex-col gap-2.5 font-heading text-xs text-text w-full sm:w-auto">
                {productDistributionData.map((item, index) => (
                  <div 
                    key={item.name}
                    onMouseEnter={() => setHoveredPie(index)}
                    onMouseLeave={() => setHoveredPie(null)}
                    className={`flex items-center gap-2 cursor-pointer p-1.5 rounded-xl transition-all duration-200 ${
                      hoveredPie === index ? "bg-neutral-50" : ""
                    }`}
                  >
                    <div 
                      className="w-3.5 h-3.5 rounded-full shrink-0" 
                      style={{ backgroundColor: item.color }} 
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold text-secondary/90 leading-tight">{item.name}</span>
                      <span className="font-extrabold text-text mt-0.5">{item.value}%</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </Card>

        </div>
      </Container>
    </section>
  );
}
