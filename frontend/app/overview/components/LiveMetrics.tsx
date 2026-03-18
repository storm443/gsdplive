"use client";

import React from "react";
import { motion } from "framer-motion";

const metrics = [
  {
    label: "Diseases Modeled",
    value: "12+",
    subtext: "Validated clinical models"
  },
  {
    label: "Genetic Markers Analyzed",
    value: "50,239",
    subtext: "High-resolution loci data"
  },
  {
    label: "Patient Risk Profiles Simulated",
    value: "1,250,000+",
    subtext: "Synthetic population nodes"
  },
  {
    label: "Switch Activation Pathways Mapped",
    value: "842",
    subtext: "Active molecular trails"
  }
];

export default function LiveMetrics() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#020617] border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-2">Real-Time Data</h2>
            <h3 className="text-3xl font-space font-bold text-slate-900 dark:text-white">Live Impact Metrics</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-center hover:shadow-lg transition-all"
            >
              <div className="text-sm font-bold tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-4">
                {metric.label}
              </div>
              <div className="text-4xl md:text-5xl font-space font-bold text-slate-900 dark:text-white mb-4">
                {metric.value}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                {metric.subtext}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
