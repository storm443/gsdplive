"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Cpu, Activity, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: <Database className="w-5 h-5" />,
    title: "Data Acquisition",
    description: "Aggregation of multi-omic, clinical, and lifestyle data streams.",
    tooltip: "Includes EHR, Whole Genome Sequencing (WGS), and wearable telemetry."
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "AI Risk Modeling",
    description: "Processing raw data through neural prediction engines.",
    tooltip: "Deep learning models calculate polygenic risk scores and switch activation probabilities."
  },
  {
    icon: <Activity className="w-5 h-5" />,
    title: "Switch Mapping",
    description: "Identifying actionable epigenetic triggers within the genome.",
    tooltip: "Pinpoints the exact molecular switches that govern disease onset transitions."
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "Intervention",
    description: "Simulating therapeutic pathways to modulate switch states.",
    tooltip: "Predicts the clinical outcome of specific gene-switch calibrations."
  },
];

export default function SystemPipeline() {
  return (
    <section className="py-24 px-6 bg-slate-50/50 dark:bg-primary/[0.02] border-y border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary/80 mb-4">Processing Engine</h2>
          <h3 className="text-3xl font-space font-extrabold text-slate-900 dark:text-white">System Pipeline</h3>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[40px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-primary/30 to-transparent dark:shadow-[0_0_10px_var(--color-primary)] opacity-50" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white dark:bg-[#080b14] border border-slate-200 dark:border-white/5 flex items-center justify-center text-primary mb-6 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all relative shadow-sm dark:shadow-none">
                  {step.icon}
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-secondary text-white text-[10px] flex items-center justify-center font-bold shadow-sm">
                    {i + 1}
                  </div>
                </div>
                
                <h4 className="text-lg font-space font-bold text-black dark:text-white mb-2 group-hover:text-primary transition-colors">
                  {step.title}
                </h4>
                <p className="text-sm text-black/80 dark:text-foreground/40 leading-relaxed font-medium mb-4">
                  {step.description}
                </p>
                
                <div className="px-3 py-1 rounded bg-slate-100 dark:bg-white/5 text-[9px] font-bold tracking-wider text-black/60 dark:text-foreground/30 uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                   {step.tooltip}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
