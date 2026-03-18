"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const modules = [
  {
    name: "Disease AI Model Suite",
    description: "Predictive engines trained on longitudinal genetic datasets for risk forecasting.",
    href: "/intelligence"
  },
  {
    name: "Genetic Switch Engineering",
    description: "Mapping and modeling epigenetic triggers that activate complex disease pathways.",
    href: "/engineering"
  },
  {
    name: "Interactive Lab",
    description: "Cloud-based simulation environment for modeling genetic interventions.",
    href: "/lab"
  },
  {
    name: "Healthcare Deployment",
    description: "Integration frameworks for clinical settings and preventative care units.",
    href: "/healthcare"
  },
  {
    name: "Data Governance",
    description: "Protocols ensuring safe, ethical, and compliant genetic data orchestration.",
    href: "/governance"
  },
  {
    name: "Developer Portal",
    description: "APIs, SDKs, and sandbox environments for clinical application development.",
    href: "/dev"
  },
];

export default function ModulesGrid() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-primary mb-2">Core Infrastructure</h2>
          <h3 className="text-3xl font-space font-extrabold text-black dark:text-white">Platform Modules</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, i) => (
            <motion.div
              key={module.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-8 rounded-2xl bg-zinc-100 dark:bg-[#080b14] border border-zinc-200 dark:border-white/5 hover:border-secondary/30 hover:shadow-lg shadow-md transition-all group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-primary/10 border border-slate-200 dark:border-transparent flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-sm dark:shadow-none">
                  <span className="text-xs font-bold">0{i + 1}</span>
                </div>
                <div className="p-2 text-black/40 dark:text-foreground/20 group-hover:text-primary transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              
              <h4 className="text-xl font-space font-bold text-black dark:text-white mb-3 group-hover:text-primary transition-colors">
                {module.name}
              </h4>
              <p className="text-sm text-black/80 dark:text-foreground/40 leading-relaxed font-medium mb-8">
                {module.description}
              </p>
              
              <div className="text-[10px] font-bold tracking-widest uppercase text-black/60 dark:text-foreground/20 group-hover:text-primary dark:group-hover:text-white transition-colors flex items-center gap-2">
                Open Module <div className="h-px w-4 bg-primary/20 group-hover:w-8 group-hover:bg-primary transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
