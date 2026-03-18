"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, FlaskConical } from "lucide-react";

export default function OverviewHeader() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.1),transparent_70%)] -z-10" />
      
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-space font-extrabold tracking-tight mb-6 bg-gradient-to-b from-cyan-900 to-cyan-600 dark:from-white dark:to-black/70 bg-clip-text text-transparent">
            GSDP Platform Overview
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto leading-relaxed mb-10 font-medium">
            The GSDP initiative integrates advanced AI, genomics, and preventative medicine 
            into a unified ecosystem. Our platform predicts disease risk with high accuracy 
            by modeling the complex dynamics of genetic switches.
          </p>
        </motion.div>
      </div>
      
      {/* Subtle Grid Motif */}
      <div className="absolute inset-0 -z-20 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />
    </section>
  );
}
