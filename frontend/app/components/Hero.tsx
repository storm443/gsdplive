"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const PulseNode = ({ delay = 0, x, y }: { delay?: number; x: string; y: string }) => (
  <motion.div
    initial={{ scale: 0, opacity: 0 }}
    animate={{ 
      scale: [1, 1.5, 1],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      delay: delay,
      ease: "easeInOut"
    }}
    className="absolute w-2 h-2 rounded-full bg-primary"
    style={{ left: x, top: y }}
  />
);

import { HelixVisual } from "./HelixVisual";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-visible pt-32 pb-20 px-6">
      {/* Futuristic Visuals / Pulse Nodes */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.05),transparent_70%)]" />
      <div className="absolute inset-0 -z-10 opacity-30">
        <PulseNode x="20%" y="30%" delay={0} />
        <PulseNode x="15%" y="60%" delay={1} />
        <PulseNode x="30%" y="80%" delay={2} />
        <PulseNode x="70%" y="20%" delay={0.5} />
        <PulseNode x="85%" y="50%" delay={1.5} />
        <PulseNode x="75%" y="75%" delay={2.5} />
      </div>

      <div className="max-w-7xl mx-auto z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-6xl font-space font-extrabold tracking-tight mb-6 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
              Genetic Switches & <br />
              <span className="text-primary italic">Disease Prevention</span>
            </h1>
            <h2 className="text-lg md:text-xl font-medium text-foreground/60 mb-8 max-w-2xl">
              Engineering the Future of Pre-Symptomatic Medicine
            </h2>
            <p className="text-base text-foreground/40 max-w-xl mb-12 leading-relaxed">
              The GSDP infrastructure leverages decentralized AI nodes and extreme-scale genomic datasets to map the epigenetic landscape.
            </p>


          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="block w-full"
          >
            <HelixVisual />
          </motion.div>
        </div>
      </div>

      {/* Animated Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-gradient-to-t from-primary/10 to-transparent blur-[100px] -z-10" />
    </section>
  );
}
