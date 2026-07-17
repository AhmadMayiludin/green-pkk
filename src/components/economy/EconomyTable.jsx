"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ClipboardList, CheckCircle2 } from "lucide-react";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { productionTableData } from "@/data/economyData";

export default function EconomyTable() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-cream/20 relative z-10 overflow-hidden border-t border-neutral-100/50">
      <Container>
        <SectionTitle
          title="Tabel Hasil & Estimasi Biaya"
          subtitle="Catatan lengkap hasil perakitan furniture modular ecobrick, alokasi dana, dan valuasi aset Desa Setiajaya."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12 w-full"
        >
          <Card className="p-0 border border-neutral-100 overflow-hidden shadow-md rounded-[24px]">
            {/* Horizontal scroll container for responsive mobile styling */}
            <div className="overflow-x-auto w-full scrollbar-thin">
              <table className="min-w-full divide-y divide-neutral-100 text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF8F3] text-text font-heading font-extrabold text-xs uppercase tracking-wider">
                    <th scope="col" className="px-6 py-4 rounded-tl-[24px]">Tanggal</th>
                    <th scope="col" className="px-6 py-4">Nama Produk</th>
                    <th scope="col" className="px-6 py-4 text-center">Bahan Botol</th>
                    <th scope="col" className="px-6 py-4 text-center">Biaya Keluar</th>
                    <th scope="col" className="px-6 py-4 text-center">Estimasi Nilai</th>
                    <th scope="col" className="px-6 py-4 text-center rounded-tr-[24px]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-body text-xs sm:text-sm text-secondary/90 bg-white">
                  {productionTableData.map((row) => (
                    <tr key={row.id} className="hover:bg-neutral-50/50 transition-colors">
                      {/* Date */}
                      <td className="px-6 py-4.5 font-medium whitespace-nowrap text-text">{row.date}</td>
                      
                      {/* Product Name */}
                      <td className="px-6 py-4.5 font-bold text-primary">{row.product}</td>
                      
                      {/* Quantity */}
                      <td className="px-6 py-4.5 text-center whitespace-nowrap">{row.quantity}</td>
                      
                      {/* Cost */}
                      <td className="px-6 py-4.5 text-center font-bold text-red-600 whitespace-nowrap">{row.cost}</td>
                      
                      {/* Market Value */}
                      <td className="px-6 py-4.5 text-center font-bold text-emerald-600 whitespace-nowrap">{row.value}</td>
                      
                      {/* QC Status Badge */}
                      <td className="px-6 py-4.5 text-center whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full px-2.5 py-0.5 text-[10px] font-bold font-heading">
                          <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
