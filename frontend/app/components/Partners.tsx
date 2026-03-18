"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Partners() {
  const partners = ["GENE-SYNERGY", "BIO-TRUST", "PHOENIX-NET", "NEURO-LINK"];

  return (
    <section className="py-24 px-6 border-t border-foreground/5 bg-background">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-[10px] font-bold tracking-[0.4em] text-foreground/20 uppercase mb-12">
          Institutional Collaborations
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24">
          {partners.map((partner, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-2xl font-space font-bold text-foreground/10 hover:text-primary/40 transition-colors cursor-default"
            >
              {partner}
            </motion.div>
          ))}
        </div>
        <p className="mt-12 text-[10px] text-foreground/20 tracking-wider">
          Partner institutions (coming soon)
        </p>
      </div>
    </section>
  );
}
