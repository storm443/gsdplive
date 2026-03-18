"use client";

import React from "react";
import { motion } from "framer-motion";

export default function LabHeader() {
  return (
    <header className="relative pt-32 pb-12 px-6 overflow-hidden border-b border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0e1a] transition-colors duration-300">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#7c3aed] rounded-full blur-[120px] opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#00f5ff] rounded-full blur-[120px] opacity-10" />
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#00f5ff]" />
            <span className="text-[#00f5ff] font-mono text-sm tracking-widest uppercase">GSDP Intelligence Node</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-space font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">Lab</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed font-light">
            Experiential Genomic Intelligence — Visualize switch networks, simulate disease trajectories, and design preventative interventions in real-time.
          </p>
        </motion.div>
      </div>
    </header>
  );
}
