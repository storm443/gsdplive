"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  BookOpen, 
  Dna, 
  Microscope, 
  BrainCircuit, 
  Globe2, 
  Network, 
  ArrowRight,
  FlaskConical,
  Activity
} from "lucide-react";

export default function ResearchPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const methods = [
    {
      title: "Deep Learning Genomic Interpreters",
      description: "Neural networks trained on extreme-scale datasets to decode non-coding DNA regulatory logic.",
      icon: BrainCircuit,
      color: "text-blue-500"
    },
    {
      title: "Neural Gene Expression Models",
      description: "Predictive algorithms simulating transcriptional responses to environmental stimuli.",
      icon: Network,
      color: "text-cyan-500"
    },
    {
      title: "Epigenetic Signal Processors",
      description: "Real-time analysis of chromatin accessibility and methylation patterns.",
      icon: Dna,
      color: "text-emerald-500"
    },
    {
      title: "Cellular Imaging Analytics",
      description: "High-throughput computer vision for phenotypic screening at single-cell resolution.",
      icon: Microscope,
      color: "text-rose-500"
    }
  ];

  const initiatives = [
    "Switch activation in hematologic diseases",
    "Neurodegenerative gene suppression modeling",
    "Metabolic pathway regulation",
    "Autoimmune gene response mapping"
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0e1a] text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden border-b border-slate-200 dark:border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.1),transparent_70%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-sky-600 dark:text-sky-400 mb-6">
              Scientific Foundation
            </h1>
            <h2 className="text-4xl md:text-6xl font-space font-bold tracking-tight mb-8 leading-tight">
              Introduction to <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-400 dark:from-sky-400 dark:to-cyan-300">
                Genetic Switch Science
              </span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light">
              Genetic switches regulate the timing, intensity, and suppression of gene expression. They function as biological command systems, determining whether physiological processes activate normally or pathologically. Understanding these mechanisms is foundational to disease prevention.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. KEY PUBLICATIONS */}
      <section className="py-20 px-6 bg-white dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h3 className="text-2xl font-space font-bold mb-2 flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-sky-500" />
                Key Publications & Portfolio
              </h3>
              <p className="text-slate-500 dark:text-slate-400">Peer-reviewed research and institutional collaborations.</p>
            </div>
            <div className="text-sm font-mono text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-900/30 bg-cyan-50 dark:bg-cyan-900/10 px-3 py-1 rounded-full">
              STATUS: ONGOING
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Gene activation pathway modeling",
              "AI genomic interpretation",
              "Disease expression forecasting",
              "Preventative intervention simulations"
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 hover:border-sky-500/50 transition-all group"
              >
                <div className="w-8 h-1 bg-sky-500 mb-4 group-hover:w-16 transition-all" />
                <h4 className="text-lg font-bold mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {item}
                </h4>
                <div className="flex justify-end mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. METHODS & TECHNOLOGIES */}
      <section className="py-20 px-6 bg-slate-50 dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-2xl md:text-3xl font-space font-bold mb-4">Research Methods & Technologies</h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our technological stack integrates advanced computational biology with high-precision experimental validation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {methods.map((method, i) => (
              <div 
                key={i} 
                className="flex gap-6 p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-cyan-500/30 transition-all"
              >
                <div className={`p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 h-fit ${method.color}`}>
                  <method.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{method.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                    {method.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INITIATIVES & FUTURE */}
      <section className="py-20 px-6 bg-white dark:bg-[#050810] border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Current Initiatives */}
          <div>
            <h3 className="text-2xl font-space font-bold mb-8 flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
              <Activity className="w-6 h-6" />
              Current Initiatives
            </h3>
            <div className="space-y-4">
              {initiatives.map((init, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-medium text-slate-700 dark:text-slate-200">{init}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Future Directions */}
          <div className="relative pl-0 lg:pl-16 border-l-0 lg:border-l border-slate-200 dark:border-white/10">
            <h3 className="text-2xl font-space font-bold mb-8 flex items-center gap-3 text-cyan-600 dark:text-cyan-400">
              <Globe2 className="w-6 h-6" />
              Future Directions
            </h3>
            <ul className="space-y-6">
              {[
                "CRISPR-guided switch modulation",
                "Real-time genomic monitoring",
                "Federated genomic AI",
                "Preventative pharmacogenomics"
              ].map((future, i) => (
                <li key={i} className="flex items-start gap-4 group">
                  <span className="font-mono text-cyan-500/50 text-sm mt-1">0{i + 1}</span>
                  <div className="pb-4 border-b border-slate-100 dark:border-white/5 w-full group-last:border-0">
                    <span className="text-lg font-medium text-slate-800 dark:text-slate-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {future}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>



    </div>
  );
}
