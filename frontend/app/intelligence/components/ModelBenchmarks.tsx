"use client";

import React from "react";
import { BENCHMARK_DATA } from "../data/intelligence-engine";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity, AlertTriangle, CheckCircle, RefreshCw, TrendingUp, Users, ShieldAlert, Target } from "lucide-react";
import { motion } from "framer-motion";

export function ModelBenchmarks() {
  const metrics = [
    {
      label: "Predictive Accuracy",
      value: BENCHMARK_DATA.predictiveAccuracy,
      description: "Against confirmed clinical diagnoses.",
      icon: Target,
      color: "text-emerald-500",
      delay: 0
    },
    {
      label: "Recall Sensitivity",
      value: BENCHMARK_DATA.recallSensitivity,
      description: "Detection of pre-symptomatic markers.",
      icon: Activity,
      color: "text-blue-500",
      delay: 0.1
    },
    {
      label: "False Negative Risk",
      value: BENCHMARK_DATA.falseNegativeRisk,
      description: "Critical safety threshold maintained.",
      icon: ShieldAlert,
      color: "text-amber-500",
      delay: 0.2
    }
  ];

  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-space font-bold text-foreground mb-2">Algorithm Benchmarks</h2>
          <p className="text-foreground/60 max-w-2xl">
            Real-time performance metrics validated against diverse global datasets.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-bold animate-pulse">
            <RefreshCw className="w-3.5 h-3.5" />
            {BENCHMARK_DATA.calibrationSource}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {metrics.map((metric, i) => (
            <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: metric.delay }}
            >
                <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 group cursor-default hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] h-full">
                    <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                                {metric.label}
                            </h3>
                            <metric.icon className={`w-5 h-5 ${metric.color} opacity-80 group-hover:scale-110 transition-transform`} />
                        </div>
                        <div className="text-4xl font-space font-extrabold text-foreground mt-2 group-hover:translate-x-1 transition-transform">
                            {metric.value}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Progress value={90} className="h-1 mb-3 bg-secondary" />
                        <p className="text-xs text-foreground/50 font-medium">
                            {metric.description}
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
        ))}

        <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
        >
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
                <CardHeader className="pb-4">
                    <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-primary" />
                        <CardTitle className="text-lg font-space font-bold text-foreground">Population Subgroup Calibration</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {BENCHMARK_DATA.subgroups.map((item, i) => (
                        <div key={item.name} className="space-y-2 group">
                            <div className="flex justify-between text-sm font-medium">
                                <span className="text-foreground/80 group-hover:text-primary transition-colors">{item.name}</span>
                                <span className="font-mono text-primary">{item.score}%</span>
                            </div>
                            <Progress value={item.score} className="h-2 bg-secondary" />
                        </div>
                    ))}
                </CardContent>
            </Card>
        </motion.div>
      </div>
    </section>
  );
}
