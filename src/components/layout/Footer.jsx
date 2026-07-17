"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Leaf, Phone, Mail, MapPin, Globe } from "lucide-react";
import Container from "./Container";
import { SITE_INFO } from "@/constants/site";

const InstagramIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    
    if (pathname === "/") {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const navOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - navOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    } else {
      router.push(`/${href}`);
    }
  };

  return (
    <footer className="bg-dark text-white pt-16 pb-8 border-t border-dark/20 relative overflow-hidden">
      {/* Decorative subtle background glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-soft/5 rounded-full blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 font-body text-sm text-soft/80">
          {/* Column 1: Info & Logo */}
          <div className="flex flex-col gap-4">
            <Link 
              href="#home" 
              onClick={(e) => handleClick(e, "#home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="bg-white/10 p-1.5 rounded-full group-hover:bg-white/20 transition-colors duration-300">
                <Leaf className="h-5 w-5 text-soft" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-lg text-white font-heading tracking-tight">
                  Green PKK
                </span>
                <span className="text-[10px] font-bold tracking-widest uppercase text-soft/70">
                  Setiajaya
                </span>
              </div>
            </Link>
            
            <p className="leading-relaxed mt-2 text-soft/80">
              Pemberdayaan masyarakat dalam mengelola sampah plastik secara modern demi mewujudkan lingkungan desa yang asri, bersih, dan estetik.
            </p>

            <div className="flex items-center gap-3 mt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-white transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a 
                href="mailto:kkn.ubp.setiajaya@gmail.com" 
                className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-white transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white text-base tracking-wide font-heading relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Navigasi Halaman
            </h4>
            <ul className="flex flex-col gap-2.5 mt-2">
              {SITE_INFO.navigation.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-white text-sm tracking-wide font-heading relative pb-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-6 after:h-0.5 after:bg-primary mt-6">
              Lembaga & Dokumen
            </h4>
            <ul className="flex flex-col gap-2.5 mt-2">
              <li>
                <Link 
                  href="/posyandu"
                  className="hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                  Pembina Posyandu
                </Link>
              </li>
              <li>
                <Link 
                  href="/posyandu/mawar"
                  className="hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                  Posyandu Mawar 4
                </Link>
              </li>
              <li>
                <Link 
                  href="/dokumen"
                  className="hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                  Dokumen Resmi SK
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white text-base tracking-wide font-heading relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Kontak Kami
            </h4>
            <ul className="flex flex-col gap-4 mt-2">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Kantor Kepala Desa Setiajaya, Kec. Cabangbungin, Kab. Bekasi, Jawa Barat
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+62 812-9011-2026</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>kkn.setiajaya2026@ubp.ac.id</span>
              </li>
            </ul>
          </div>

          {/* Column 4: KKN Initiative */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white text-base tracking-wide font-heading relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-primary">
              Program KKN 2026
            </h4>
            <p className="leading-relaxed mt-2 text-soft/80">
              Proyek ini diinisiasi oleh mahasiswa Kuliah Kerja Nyata (KKN) Universitas Buana Perjuangan (UBP) Karawang tahun 2026 demi kelestarian alam Desa Setiajaya.
            </p>
            <div className="mt-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-soft/60">Kolaborator</span>
                <span className="font-semibold text-sm text-white">UBP Karawang 2026</span>
              </div>
              <Globe className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>

        {/* Bottom Border and Copyright */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-soft/50 font-medium">
          <div>
            &copy; {new Date().getFullYear()} Green PKK Setiajaya. Seluruh hak cipta dilindungi.
          </div>
          <div className="flex items-center gap-6">
            <span>Dirancang dengan cinta untuk bumi 💚</span>
            <span className="hidden md:inline">|</span>
            <span>Mahasiswa KKN UBP Karawang 2026</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
