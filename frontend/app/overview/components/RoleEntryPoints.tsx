"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Microscope, Code2, Landmark } from "lucide-react";

const roles = [
  {
    title: "Clinicians & Hospitals",
    subtitle: "Healthcare Deployment",
    icon: <Users className="w-8 h-8" />,
    description: "Tools for risk screening and preventative clinical paths.",
    color: "from-primary/20"
  },
  {
    title: "Researchers",
    subtitle: "Switch Engineering",
    icon: <Microscope className="w-8 h-8" />,
    description: "Deep genome mapping and switch calibration models.",
    color: "from-secondary/20"
  },
  {
    title: "Developers",
    subtitle: "Portal Entry",
    icon: <Code2 className="w-8 h-8" />,
    description: "API access for building custom clinical integrations.",
    color: "from-primary/20"
  },
  {
    title: "Institutions & Policy",
    subtitle: "Data Governance",
    icon: <Landmark className="w-8 h-8" />,
    description: "Frameworks for governance and ethical oversight.",
    color: "from-secondary/20"
  }
];

export default function RoleEntryPoints() {
  return (
    <section className="py-24 px-6 bg-slate-50 dark:bg-[#020617] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary/80 mb-4">Stakeholder Access</h2>
          <h3 className="text-3xl font-space font-extrabold text-slate-900 dark:text-white">Global Entry Points</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, i) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl -z-10 group-hover:border-primary/50 transition-all shadow-sm dark:shadow-none" />
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${role.color} rounded-full blur-[10px] opacity-0 group-hover:opacity-100 transition-opacity`} />
              
              <div className="p-8 flex flex-col items-center text-center">
                <div className="mb-6 text-slate-400 dark:text-foreground/30 group-hover:text-primary group-hover:scale-110 transition-all duration-300">
                  {role.icon}
                </div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary mb-2">
                  {role.subtitle}
                </span>
                <h4 className="text-lg font-space font-bold text-slate-900 dark:text-white mb-4">
                  {role.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-foreground/40 font-medium leading-relaxed">
                  {role.description}
                </p>
                
                <div className="mt-8 flex items-center gap-2 text-[10px] font-bold tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  ACCESS PORTAL <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18l6-6-6-6" />
  </svg>
);
