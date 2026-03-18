"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Scale, Network, CheckCircle } from "lucide-react";

const cards = [
  {
    icon: <Shield className="w-6 h-6 text-primary" />,
    title: "Privacy & Consent",
    description: "Granular patient-controlled consent layers with zero-trust data access protocols."
  },
  {
    icon: <Scale className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
    title: "Ethical AI Standards",
    description: "Algorithmic bias monitoring and institutional review board-aligned prediction logic."
  },
  {
    icon: <Network className="w-6 h-6 text-primary" />,
    title: "Federated Learning",
    description: "Training models on local institutional data without clinical records leaving source servers."
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
    title: "Global Compliance",
    description: "Strict alignment with HIPAA, GDPR-H, and regional genomic data governance laws."
  },
];
3
export default function GovernanceBlock() {
  return (
    <section className="py-24 px-6 border-b border-slate-200 dark:border-white/5 bg-white dark:bg-transparent transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-black dark:text-violet-400 mb-2">Ethics & Integrity</h2>
          <h3 className="text-3xl font-space font-extrabold text-black dark:text-white">Safety & Governance</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 hover:border-secondary/30 transition-all group"
            >
              <div className="mb-6 p-2 w-fit rounded-lg bg-white dark:bg-white/5 border border-slate-100 dark:border-transparent group-hover:bg-secondary/10 transition-colors shadow-sm dark:shadow-none">
                {card.icon}
              </div>
              <h4 className="text-lg font-space font-bold text-black dark:text-white mb-3 tracking-tight">
                {card.title}
              </h4>
              <p className="text-sm text-black/80 dark:text-foreground/40 leading-relaxed font-medium">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
