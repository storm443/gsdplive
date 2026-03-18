"use client";

import React from "react";
import { motion } from "framer-motion";

export default function OverviewHero() {
  return (
    <section className="relative pt-32 pb-16 px-6 md:px-12 bg-white dark:bg-[#020617] border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400 mb-6">
            Platform Overview
          </h1>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-space font-bold tracking-tight text-slate-900 dark:text-white mb-8 leading-tight">
            Engineering the Future of <br className="hidden md:block" />
            <span className="text-primary">Pre-Symptomatic Medicine</span>
          </h2>
          
          <div className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium space-y-6 max-w-3xl mx-auto">
            <p>
              The Genetic Switches and Disease Prevention platform operates at the convergence of genomics, machine learning, and preventative medicine.
            </p>
            <p>
              Our system analyzes gene activation pathways, environmental triggers, and physiological biomarkers to forecast disease risk trajectories and design mitigation strategies tailored to individual genomic profiles.
            </p>
            <p>
              From sickle cell crises to neurodegenerative onset modeling, GSDP transforms reactive healthcare into proactive genomic defense.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
