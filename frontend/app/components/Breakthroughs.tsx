"use client";

import React from "react";
import { motion } from "framer-motion";

const breakthroughs = [
  {
    title: "AI Disease Prediction Models",
    description: "Neural networks trained on longitudinal genetic datasets to forecast disease onset.",
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" />
        <path d="M7 10H7.01M12 10H12.01M17 10H17.01M7 14H7.01M12 14H12.01M17 14H17.01" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Genetic Switch Mapping",
    description: "Comprehensive atlas of epigenetic triggers that activate latent pathological pathways.",
    icon: (
      <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
      </svg>
    ),
  },
  {
    title: "Gene Expression Modulation",
    description: "Simulated therapeutic interventions designed to recalibrate aberrant switch states.",
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 8V16M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" />
      </svg>
    ),
  },
  {
    title: "Multimodal Risk Engines",
    description: "Integrative platforms combining genomic, proteomic, and lifestyle data for risk scoring.",
    icon: (
      <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4H20V20H4V4Z" />
        <path d="M9 9H15V15H9V9Z" />
        <path d="M2 12H4M20 12H22M12 2V4M12 20V22" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Breakthroughs() {
  return (
    <section className="pt-12 pb-24 px-6 bg-background/30 text-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-space font-extrabold mb-4">
            Featured <span className="text-primary italic">Breakthroughs</span>
          </h2>
          <p className="text-foreground/40 font-medium">
            Core technological pillars of the GSDP ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {breakthroughs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-background border border-foreground/5 hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="mb-6 p-3 rounded-lg bg-foreground/5 w-fit group-hover:bg-primary/10 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl font-space font-bold mb-4 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-foreground/40 leading-relaxed font-medium">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
