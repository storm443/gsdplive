"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  Scale, 
  Network, 
  FileText,
  UserCheck,
  Server
} from "lucide-react";

export default function GovernancePage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const privacyFeatures = [
    {
      title: "Data Usage Transparency",
      description: "Clear, accessible logs of all data access and processing activities.",
      icon: Eye
    },
    {
      title: "Revocation Rights",
      description: "Participants retain absolute control to withdraw data at any stage.",
      icon: UserCheck
    },
    {
      title: "Scope-Limited Authorization",
      description: "Granular consent settings for specific research initiatives.",
      icon: Lock
    }
  ];

  const ethicalFramework = [
    { title: "Bias Detection Audits", icon: Scale },
    { title: "Subpopulation Monitoring", icon: Network },
    { title: "Explainability Requirements", icon: FileText },
    { title: "Risk Mitigation Controls", icon: ShieldCheck }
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
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-sky-600 dark:text-sky-400 mb-6">
              Data Governance
            </h1>
            <h2 className="text-4xl md:text-6xl font-space font-bold tracking-tight mb-8 leading-tight">
              Sovereignty-First <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-400 dark:from-sky-400 dark:to-cyan-300">
                Architecture
              </span>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* 2. OVERVIEW */}
      <section className="py-20 px-6 bg-white dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-space font-bold mb-6">Overview</h3>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                Genomic data is among the most sensitive categories of human information. 
                GSDP operates under a sovereignty-first governance architecture designed to ensure ethical stewardship, privacy preservation, and compliant data utilization.
            </p>
        </div>
      </section>

      {/* 3. PRIVACY & CONSENT */}
      <section className="py-20 px-6 bg-slate-50 dark:bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-space font-bold mb-4 flex items-center gap-3">
                <Lock className="w-6 h-6 text-sky-500" />
                Privacy & Consent Architecture
            </h3>
            <p className="text-slate-600 dark:text-slate-400">Layered protocols for participant-centric data control.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {privacyFeatures.map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-sky-500/30 transition-all flex flex-col items-start">
                <div className="p-3 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 mb-6">
                    <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ETHICAL AI & FEDERATED LEARNING */}
      <section className="py-20 px-6 bg-white dark:bg-[#050810] border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Ethical AI */}
            <div>
                <h3 className="text-2xl font-space font-bold mb-8 flex items-center gap-3 text-sky-600 dark:text-sky-400">
                    <Scale className="w-6 h-6" />
                    Ethical AI Framework
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ethicalFramework.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                            <item.icon className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                            <span className="font-medium text-slate-800 dark:text-slate-200 text-sm">{item.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Federated Learning */}
            <div className="bg-sky-50 dark:bg-sky-900/10 rounded-3xl p-8 border border-sky-100 dark:border-sky-500/20">
                <h3 className="text-2xl font-space font-bold mb-4 flex items-center gap-3 text-sky-700 dark:text-sky-400">
                    <Server className="w-6 h-6" />
                    Federated Genomic Learning
                </h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                    To minimize data centralization risk, GSDP employs federated learning models that allow institutions to train AI systems locally while contributing encrypted insights to the broader intelligence network.
                </p>
                <div className="flex gap-2">
                    <span className="px-3 py-1 bg-white dark:bg-sky-500/20 rounded-full text-xs font-bold text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-500/30">DECENTRALIZED</span>
                    <span className="px-3 py-1 bg-white dark:bg-sky-500/20 rounded-full text-xs font-bold text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-500/30">ENCRYPTED</span>
                </div>
            </div>
        </div>
      </section>

      {/* 5. COMPLIANCE */}
      <section className="py-20 px-6 bg-slate-50 dark:bg-[#0a0e1a] border-t border-slate-200 dark:border-white/5 text-center">
        <h3 className="text-lg font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-10">Compliance & Regulatory Alignment</h3>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {["HIPAA", "GDPR", "Genomic Data Protection", "IRB Standards"].map((std, i) => (
                <div key={i} className="px-6 py-3 rounded-full border-2 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-bold opacity-60 hover:opacity-100 hover:border-sky-500 dark:hover:border-sky-500 transition-all cursor-default">
                    {std}
                </div>
            ))}
        </div>
      </section>

    </div>
  );
}
