"use client";

import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from "recharts";
import { Zap, Pill, BrainCircuit, Timer } from "lucide-react";

export default function PreventionSimulator() {
  const [interventions, setInterventions] = useState({
    lifestyle: false,
    pharma: false,
    gene: false,
  });

  // Mock Trajectory Generation
  const generateData = () => {
    const data = [];
    let risk = 10;
    
    // Impact factors
    const lifestyleImpact = interventions.lifestyle ? 0.8 : 1;
    const pharmaImpact = interventions.pharma ? 0.6 : 1;
    const geneImpact = interventions.gene ? 0.3 : 1; // Strongest

    const totalImpact = lifestyleImpact * pharmaImpact * geneImpact;

    for (let i = 0; i <= 20; i++) { // 20 year projection
        const year = 2024 + i;
        // Natural progression
        risk = risk * 1.15; 
        if (risk > 100) risk = 100;

        const interventionRisk = risk * totalImpact;

        data.push({
            year,
            baseline: Math.round(risk),
            intervention: Math.round(interventionRisk)
        });
    }
    return data;
  };

  const chartData = generateData();

  const toggle = (key: keyof typeof interventions) => {
    setInterventions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
      {/* CONTROLS */}
      <div className="lg:col-span-4 space-y-4">
        <h3 className="text-xl font-space font-bold text-slate-900 dark:text-white mb-6">Intervention Protocols</h3>
        
        <button 
            onClick={() => toggle("lifestyle")}
            className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${interventions.lifestyle ? "bg-cyan-50 dark:bg-[#00f5ff]/10 border-cyan-500 dark:border-[#00f5ff] shadow-[0_0_15px_rgba(6,182,212,0.2)] dark:shadow-[0_0_15px_rgba(0,245,255,0.2)]" : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10"}`}
        >
            <div className={`p-3 rounded-lg ${interventions.lifestyle ? "bg-cyan-500 dark:bg-[#00f5ff] text-white dark:text-black" : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400"}`}>
                <Timer className="w-5 h-5" />
            </div>
            <div className="text-left">
                <span className={`block font-bold text-sm uppercase ${interventions.lifestyle ? "text-cyan-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>Lifestyle Modification</span>
                <span className="text-xs text-slate-500 dark:text-slate-500">Dietary & environmental adjustment</span>
            </div>
        </button>

        <button 
            onClick={() => toggle("pharma")}
            className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${interventions.pharma ? "bg-violet-50 dark:bg-violet-500/10 border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.2)] dark:shadow-[0_0_15px_rgba(124,58,237,0.2)]" : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10"}`}
        >
            <div className={`p-3 rounded-lg ${interventions.pharma ? "bg-violet-500 text-white" : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400"}`}>
                <Pill className="w-5 h-5" />
            </div>
            <div className="text-left">
                <span className={`block font-bold text-sm uppercase ${interventions.pharma ? "text-violet-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>Pharmacologic Prevention</span>
                <span className="text-xs text-slate-500 dark:text-slate-500">Prophylactic suppression dosage</span>
            </div>
        </button>

        <button 
            onClick={() => toggle("gene")}
            className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${interventions.gene ? "bg-amber-50 dark:bg-amber-500/10 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.2)]" : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10"}`}
        >
            <div className={`p-3 rounded-lg ${interventions.gene ? "bg-amber-500 text-white dark:text-black" : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400"}`}>
                <BrainCircuit className="w-5 h-5" />
            </div>
            <div className="text-left">
                <span className={`block font-bold text-sm uppercase ${interventions.gene ? "text-amber-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>Gene Therapy</span>
                <span className="text-xs text-slate-500 dark:text-slate-500">Direct switch modulation (CRISPR-off)</span>
            </div>
        </button>
      </div>

      {/* GRAPH */}
      <div className="lg:col-span-8 bg-white dark:bg-[#0a0e1a] rounded-2xl border border-slate-200 dark:border-white/10 p-6 relative">
         <div className="absolute top-6 right-6 flex items-center gap-4">
             <div className="flex items-center gap-2">
                 <span className="w-3 h-1 bg-red-500/50" />
                 <span className="text-xs text-slate-400 uppercase">Natural History (Baseline)</span>
             </div>
             <div className="flex items-center gap-2">
                 <span className="w-3 h-1 bg-[#00f5ff]" />
                 <span className="text-xs text-[#00f5ff] uppercase">Intervention Path</span>
             </div>
         </div>

         <div className="h-[400px] w-full mt-8">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="year" stroke="#475569" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 12 }} label={{ value: 'Disease Activation %', angle: -90, position: 'insideLeft', fill: '#64748b' }} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Line type="monotone" dataKey="baseline" stroke="#ef4444" strokeWidth={2} dot={false} strokeOpacity={0.6} />
                    <Line type="monotone" dataKey="intervention" stroke="#00f5ff" strokeWidth={3} dot={{ r: 4, fill: '#0a0e1a', strokeWidth: 2 }} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
}
