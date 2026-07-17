"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Leaf, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll } from "@/hooks/useScroll";
import Container from "./Container";
import { SITE_INFO } from "@/constants/site";
import Button from "../ui/Button";

export default function Navbar() {
  const isScrolled = useScroll(10);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Active section spy
  useEffect(() => {
    const handleScrollActive = () => {
      const scrollPosition = window.scrollY + 120; // offset for nav height
      
      // Default to home if on top
      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }

      const sections = SITE_INFO.navigation.map((item) => item.href.replace("#", ""));
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollActive);
    // run once initially
    handleScrollActive();
    return () => window.removeEventListener("scroll", handleScrollActive);
  }, []);

  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    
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
        setActiveSection(targetId);
      }
    } else {
      router.push(`/${href}`);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link 
              href="#home" 
              onClick={(e) => handleClick(e, "#home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="bg-soft p-1.5 rounded-full group-hover:bg-primary/10 transition-colors duration-300">
                <Leaf className="h-6 w-6 text-primary group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-lg text-text tracking-tight font-heading">
                  Green PKK
                </span>
                <span className="text-[10px] font-bold tracking-widest uppercase text-primary">
                  Setiajaya
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {SITE_INFO.navigation.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                      isActive ? "text-primary" : "text-text/75 hover:text-primary"
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Button */}
            <div className="hidden lg:block">
              <Button 
                variant="default" 
                size="sm" 
                className="rounded-full shadow-sm hover:translate-y-[-1px] active:translate-y-0"
                onClick={(e) => handleClick(e, "#guide")}
              >
                Pelajari Ecobrick
              </Button>
            </div>

            {/* Mobile/Tablet Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-neutral-100 transition-colors text-text"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Menu Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white z-50 p-6 shadow-2xl flex flex-col justify-between lg:hidden"
            >
              <div className="flex flex-col gap-8 mt-12">
                <div className="flex items-center gap-2">
                  <div className="bg-soft p-1.5 rounded-full">
                    <Leaf className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-bold text-lg text-text">Green PKK Setiajaya</span>
                </div>

                <nav className="flex flex-col space-y-4">
                  {SITE_INFO.navigation.map((item) => {
                    const isActive = activeSection === item.href.replace("#", "");
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={(e) => handleClick(e, item.href)}
                        className={`text-base font-semibold py-2 px-3 rounded-xl transition-colors ${
                          isActive 
                            ? "bg-soft text-primary" 
                            : "text-text/80 hover:bg-neutral-50 hover:text-primary"
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-4 mt-auto">
                <Button 
                  variant="default" 
                  className="w-full rounded-full"
                  onClick={(e) => handleClick(e, "#guide")}
                >
                  Pelajari Program
                </Button>
                <div className="text-center text-xs text-secondary font-medium">
                  Program KKN UBP Karawang 2026
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
