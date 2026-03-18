"use client";

import React from "react";
import { motion } from "framer-motion";
import { Dna, Activity, ShieldAlert, BarChart3, Box } from "lucide-react";

interface LabTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function LabTabs({ activeTab, setActiveTab }: LabTabsProps) {
  const tabs = [
    { id: "explorer", label: "Gene Switch Explorer", icon: Dna },
    { id: "risk", label: "Disease Risk Calculator", icon: Activity },
    { id: "prevention", label: "Prevention Simulator", icon: ShieldAlert },
    { id: "molecular", label: "Molecular Analysis", icon: Box },
    { id: "dataviz", label: "Data Visualization", icon: BarChart3 },
  ];

  return (
    <div className="w-full border-b border-slate-200 dark:border-white/10 mb-8 sticky top-0 z-40 bg-white/80 dark:bg-[#0a0e1a]/80 backdrop-blur-md pt-4 transition-colors duration-300">
      <div className="flex overflow-x-auto no-scrollbar gap-2 md:gap-4 pb-0">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative px-6 py-4 flex items-center gap-3 transition-all duration-300 outline-none
                ${isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}
              `}
            >
              <div className={`p-1.5 rounded-md ${isActive ? "bg-[#00f5ff]/10 text-[#00f5ff]" : "bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-400"}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-space font-medium tracking-wide whitespace-nowrap">{tab.label}</span>
              
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00f5ff] shadow-[0_0_10px_rgba(0,245,255,0.7)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
