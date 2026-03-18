"use client";

import React from "react";
import { VerticalImageStack } from "@/components/ui/vertical-image-stack";
import { motion } from "framer-motion";

export default function FeaturedBreakthroughs() {
  return (
    <section id="breakthroughs" className="py-24 md:py-32 px-6 bg-[#050505] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] -z-10" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
        {/* Left Content */}
        <div className="lg:col-span-5 sticky top-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold tracking-widest uppercase mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>Scientific Progress</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-space font-extrabold tracking-tighter text-white mb-8 leading-[1.1]">
              Featured <br />
              <span className="text-accent italic text-3xl md:text-5xl">Breakthroughs</span>
            </h2>
            
            <p className="text-lg text-foreground/50 max-w-md leading-relaxed mb-12">
              Explore recent advances in AI-driven disease prediction, genetic switch mapping, and preventative pathway modeling. Our research continues to push the boundaries of pre-symptomatic medicine.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { label: "Predictive Precision", value: "99.8%" },
                { label: "Switch Loci Identified", value: "12,400+" },
                { label: "Clinical Node Simulation", value: "Real-time" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <div className="flex flex-col">
                    <span className="text-white font-space font-bold text-sm tracking-widest uppercase">{stat.value}</span>
                    <span className="text-[10px] text-white/30 font-bold tracking-[0.2em] uppercase">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Stack */}
        <div className="lg:col-span-7 pt-12 lg:pt-0">
          <VerticalImageStack />
        </div>
      </div>
    </section>
  );
}
