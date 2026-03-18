"use client";

import React from "react";
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Globe, Activity, Scan, TrendingUp } from "lucide-react";
import { useTheme } from "next-themes";

export default function DataVisualizationDashboard() {
  const trendData = [
    { month: "Jan", baseline: 40, actual: 42 },
    { month: "Feb", baseline: 42, actual: 45 },
    { month: "Mar", baseline: 45, actual: 55 },
    { month: "Apr", baseline: 43, actual: 60 },
    { month: "May", baseline: 46, actual: 48 },
    { month: "Jun", baseline: 48, actual: 45 },
  ];

  const confidenceData = [
    { name: "SCD", val: 92 },
    { name: "T2D", val: 78 },
    { name: "BCA", val: 85 },
    { name: "AD", val: 64 },
    { name: "HTN", val: 88 },
  ];

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const dataGrid = React.useMemo(() => {
    return Array.from({ length: 48 }).map(() => ({
      color: Math.random() > 0.8 ? '#ef4444' : Math.random() > 0.6 ? '#f59e0b' : '#1e293b',
      opacity: Math.random() * 0.5 + 0.1
    }));
  }, []);

  const pathwayGrid = React.useMemo(() => {
    return Array.from({ length: 25 }).map(() => Math.random());
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      {/* 1. Global Map (Mock) */}
      <div className="bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 p-6 flex flex-col shadow-sm dark:shadow-none transition-colors">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00f5ff]" />
                Global Risk Heatmap
            </h3>
            <span className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Feed
            </span>
        </div>
        <div className="flex-1 rounded-xl bg-slate-100 dark:bg-[#050810] relative overflow-hidden flex items-center justify-center opacity-70 dark:opacity-50">
             {/* Abstract grid representing map */}
             <div className="grid grid-cols-12 gap-1 w-full h-full p-4">
                {mounted && dataGrid.map((item, i) => (
                    <div 
                        key={i} 
                        className="rounded-sm"
                        style={{ 
                            backgroundColor: item.color,
                            opacity: item.opacity
                        }} 
                    />
                ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-500 font-mono tracking-widest pointer-events-none">
                GEOSPATIAL RENDERING ACTIVE
            </div>
        </div>
      </div>

      {/* 2. Biomarker Trend */}
      <div className="bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 p-6 flex flex-col shadow-sm dark:shadow-none transition-colors">
         <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-500" />
                Biomarker Deviation
            </h3>
        </div>
        <div className="flex-1 h-[200px]">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                    <defs>
                        <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <Tooltip 
                        contentStyle={{ backgroundColor: 'var(--tooltip-bg, #0f172a)', borderColor: 'var(--tooltip-border, #334155)', borderRadius: '12px' }} 
                        itemStyle={{ color: 'var(--tooltip-text, #fff)' }}
                        wrapperClassName="dark:[--tooltip-bg:#0f172a] dark:[--tooltip-border:#334155] dark:[--tooltip-text:#fff] [--tooltip-bg:#fff] [--tooltip-border:#e2e8f0] [--tooltip-text:#1e293b] shadow-xl"
                    />
                    <Area type="monotone" dataKey="actual" stroke="#f59e0b" fillOpacity={1} fill="url(#colorActual)" />
                    <Area type="monotone" dataKey="baseline" stroke="#94a3b8" strokeDasharray="3 3" fill="transparent" />
                </AreaChart>
             </ResponsiveContainer>
        </div>
        <p className="text-xs text-amber-600 dark:text-amber-500/80 mt-2 text-center bg-amber-50 dark:bg-amber-950/30 py-1 rounded border border-amber-200 dark:border-amber-900/50">
            Warning: Deviation detected in March cohort (Week 12)
        </p>
      </div>

      {/* 3. Pathway Heatmap (Grid) */}
      <div className="bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 p-6 flex flex-col shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <Scan className="w-4 h-4 text-violet-500" />
                Pathway Activation Matrix
            </h3>
        </div>
         <div className="grid grid-cols-5 gap-2 flex-1">
             {mounted && pathwayGrid.map((val, i) => (
                 <div 
                    key={i} 
                    className="rounded bg-slate-100 dark:bg-white/5 hover:scale-105 transition-transform duration-300"
                    style={{
                        backgroundColor: `rgba(124, 58, 237, ${val})`
                    }}
                 />
             ))}
        </div>
      </div>

      {/* 4. Confidence Intervals */}
      <div className="bg-white dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 p-6 flex flex-col shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Predictive Confidence
            </h3>
        </div>
        <div className="flex-1 h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={confidenceData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#94a3b8" width={40} tick={{ fontSize: 10 }} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: 'var(--tooltip-bg, #0f172a)', borderColor: 'var(--tooltip-border, #334155)', borderRadius: '12px' }} 
                        itemStyle={{ color: 'var(--tooltip-text, #fff)' }}
                        wrapperClassName="dark:[--tooltip-bg:#0f172a] dark:[--tooltip-border:#334155] dark:[--tooltip-text:#fff] [--tooltip-bg:#fff] [--tooltip-border:#e2e8f0] [--tooltip-text:#1e293b] shadow-xl"
                        cursor={{fill: resolvedTheme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}} 
                    />
                    <Bar dataKey="val" fill="#00f5ff" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
