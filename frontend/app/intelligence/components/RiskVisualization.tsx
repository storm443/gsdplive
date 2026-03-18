
"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import { Activity, Users, AlertTriangle } from "lucide-react";

// Local Mock Data for Visuals
const RISK_DATA = [
  { year: "2024", risk: 12, baseline: 10 },
  { year: "2025", risk: 18, baseline: 11 },
  { year: "2026", risk: 28, baseline: 12 },
  { year: "2027", risk: 45, baseline: 13 },
  { year: "2028", risk: 62, baseline: 14 },
  { year: "2029", risk: 78, baseline: 15 },
];

const COHORT_DATA = [
    { range: "Low", men: 15, women: 12, subject: 0 },
    { range: "Moderate", men: 35, women: 42, subject: 0 },
    { range: "High", men: 25, women: 22, subject: 0 },
    { range: "Critical", men: 10, women: 8, subject: 100 }, 
];

export function RiskVisualization() {
  const [activeTab, setActiveTab] = useState("gauge");

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-space font-bold text-foreground mb-2">Disease Risk Visualization</h2>
        <p className="text-foreground/60 max-w-2xl">
          Interactive modules for longitudinal risk forecasting and population-level comparative analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[450px]">
        {/* Module 1: Risk Gauge & Probability Panels */}
        <Card className="lg:col-span-1 bg-card border-border flex flex-col">
            <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Real-Time Risk State
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col items-center justify-center p-6">
                 {/* Gauge Visual */}
                 <div className="relative w-48 h-24 overflow-hidden mb-6">
                    <div className="absolute w-full h-full bg-secondary rounded-t-full" />
                    <div className="absolute w-full h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-600 rounded-t-full origin-bottom transition-transform duration-1000 rotate-[45deg] opacity-80" style={{ transform: 'rotate(135deg)' }} />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-card rounded-t-full flex items-end justify-center pb-2">
                         <span className="text-3xl font-space font-bold text-red-500">Critical</span>
                    </div>
                </div>
                
                <div className="w-full space-y-4 mt-4">
                     <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                        <span className="text-sm font-medium">Lifetime Risk</span>
                        <span className="font-space font-bold text-foreground">84%</span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                        <span className="text-sm font-medium">5-Year Onset</span>
                        <span className="font-space font-bold text-red-500">62%</span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg border border-red-500/20">
                        <span className="text-sm font-medium text-red-500">Preventative Window</span>
                        <span className="font-space font-bold text-red-500">14 Months</span>
                     </div>
                </div>
            </CardContent>
        </Card>

        {/* Module 2: Interactive Charts */}
        <Card className="lg:col-span-2 bg-card border-border flex flex-col">
            <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        Longitudinal Projection
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex-1 min-h-[350px] p-0">
                <Tabs defaultValue="trajectory" className="w-full h-full flex flex-col">
                    <div className="px-6 pb-4 border-b border-border/40">
                        <TabsList className="grid w-[240px] grid-cols-2">
                            <TabsTrigger value="trajectory">Trajectory</TabsTrigger>
                            <TabsTrigger value="cohort">Cohort</TabsTrigger>
                        </TabsList>
                    </div>
                    
                    <div className="flex-1 p-6 min-h-[300px]">
                        <TabsContent value="trajectory" className="h-full mt-0">
                             <ResponsiveContainer width="100%" height="100%" minHeight={300}>
                                <AreaChart data={RISK_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} opacity={0.5} />
                                    <XAxis 
                                        dataKey="year" 
                                        stroke="var(--muted-foreground)" 
                                        fontSize={12} 
                                        tickLine={false} 
                                        axisLine={false}
                                        dy={10}
                                    />
                                    <YAxis 
                                        stroke="var(--muted-foreground)" 
                                        fontSize={12} 
                                        tickLine={false} 
                                        axisLine={false} 
                                        tickFormatter={(value) => `${value}%`} 
                                        dx={-10}
                                    />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        itemStyle={{ color: 'var(--foreground)', fontSize: '12px', fontWeight: 'bold' }}
                                        labelStyle={{ color: 'var(--muted-foreground)', marginBottom: '4px' }}
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="risk" 
                                        stroke="#ef4444" 
                                        fillOpacity={1} 
                                        fill="url(#colorRisk)" 
                                        strokeWidth={3} 
                                        name="Projected Risk"
                                        animationDuration={1500}
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="baseline" 
                                        stroke="#10b981" 
                                        fillOpacity={0} 
                                        strokeWidth={2} 
                                        strokeDasharray="5 5" 
                                        name="Population Baseline" 
                                        dot={false}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </TabsContent>
                        <TabsContent value="cohort" className="h-full mt-0">
                            <ResponsiveContainer width="100%" height="100%" minHeight={300}>
                                <BarChart data={COHORT_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} opacity={0.5} />
                                    <XAxis 
                                        dataKey="range" 
                                        stroke="var(--muted-foreground)" 
                                        fontSize={12} 
                                        tickLine={false} 
                                        axisLine={false}
                                        dy={10}
                                    />
                                    <YAxis 
                                        stroke="var(--muted-foreground)" 
                                        fontSize={12} 
                                        tickLine={false} 
                                        axisLine={false} 
                                        dx={-10}
                                    />
                                    <Tooltip 
                                        cursor={{fill: 'var(--secondary)', opacity: 0.2}}
                                        contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        itemStyle={{ fontSize: '12px' }}
                                    />
                                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                    <Bar dataKey="men" name="Male Avg" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={20} />
                                    <Bar dataKey="women" name="Female Avg" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={20} />
                                    <Bar dataKey="subject" name="Subject" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        </TabsContent>
                    </div>
                </Tabs>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
