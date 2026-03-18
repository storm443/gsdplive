"use client";

import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Dna, Activity, ScanLine } from "lucide-react";

const features = [
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "Multi-disease AI Prediction",
    description: "Multi-disease AI prediction models across hematologic, metabolic, oncologic, and neurodegenerative conditions"
  },
  {
    icon: <Dna className="w-6 h-6" />,
    title: "Gene Expression Modulation",
    description: "Gene expression modulation simulations powered by deep learning"
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: "Multimodal Risk Engines",
    description: "Multimodal disease risk engines integrating genomics, lifestyle, and clinical data"
  },
  {
    icon: <ScanLine className="w-6 h-6" />,
    title: "Genetic Switch Mapping",
    description: "Early-stage genetic switch mapping for preventative therapeutics"
  }
];

export default function FeaturedBreakthroughs() {
  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-[#020617] border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-2">Capabilities</h2>
            <h3 className="text-3xl font-space font-bold text-slate-900 dark:text-white">Featured Breakthroughs</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-primary/50 hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-white/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <p className="text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
