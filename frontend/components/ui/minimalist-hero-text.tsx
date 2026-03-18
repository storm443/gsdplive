"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { LucideIcon, ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavLink {
  label: string;
  href: string;
}

interface SocialLink {
  icon: LucideIcon;
  href: string;
}

interface OverlayText {
  part1: string;
  part2: string;
}

interface MinimalistHeroTextProps {
  logoText: string;
  navLinks: NavLink[];
  mainText: string;
  readMoreLink: string;
  overlayText: OverlayText;
}

export function MinimalistHeroText({
  logoText,
  navLinks,
  mainText,
  readMoreLink,
  overlayText,
}: MinimalistHeroTextProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white font-inter overflow-hidden flex flex-col">
      {/* --- Header --- */}
      <header className="relative z-50 flex items-center justify-between px-8 py-8 md:px-12">
        <div className="flex items-center gap-2">
          {/* Logo removed as requested */}
        </div>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[11px] font-bold tracking-[0.2em] text-white/40 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:block text-[11px] font-bold tracking-[0.2em] px-6 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
            SIGN IN
          </button>
          
          <button 
            className="md:hidden text-white/60 hover:text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* --- Mobile Menu Overlay --- */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 z-[100] flex flex-col items-center py-12 gap-8 md:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[14px] font-bold tracking-[0.4em] text-white/60 hover:text-white uppercase"
                >
                  {link.label}
                </Link>
              ))}
              <button className="mt-4 text-[11px] font-bold tracking-[0.2em] px-8 py-4 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                SIGN IN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* --- Main Section --- */}
      <main className="relative flex-grow grid grid-cols-1 lg:grid-cols-12 items-center px-8 md:px-12 py-12 lg:py-0">
        
        {/* --- Main Content --- */}
      <div className="lg:col-span-4 z-20">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="relative"
        >
          {/* Main Title Block */}
          <div className="flex flex-col items-center lg:items-start">
            <h1 className="text-7xl md:text-9xl font-space font-black tracking-[-0.05em] leading-[0.85] text-white text-center lg:text-left">
              {logoText}
            </h1>
            
            <p className="mt-8 max-w-lg text-lg md:text-xl text-white/40 font-light tracking-wide text-center lg:text-left">
              {mainText}
            </p>
          </div>
        </motion.div>
      </div>

        {/* Center Section (Emptied for maximum minimalism) */}
        <div className="lg:col-span-4 relative z-10 flex flex-col items-center justify-center text-center px-4 lg:px-0 mt-20 lg:mt-0">
        </div>

        {/* Right Overlay Text */}
        <div className="hidden lg:flex lg:col-span-4 justify-end items-center h-full pointer-events-none">
           <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="flex flex-col items-end"
           >
              <span className="text-[12rem] font-space font-black leading-[0.8] tracking-[-0.05em] text-white/[0.03] uppercase">
                {overlayText.part1}
              </span>
              <span className="text-[12rem] font-space font-black leading-[0.8] tracking-[-0.05em] text-white/[0.03] uppercase">
                {overlayText.part2}
              </span>
           </motion.div>
        </div>

      </main>

      {/* --- Footer (Empty/Minimal as requested) --- */}
      <footer className="relative z-50 flex items-center justify-center px-8 py-8 md:px-12 h-20">
      </footer>
      
      {/* Global Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full -z-50 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
