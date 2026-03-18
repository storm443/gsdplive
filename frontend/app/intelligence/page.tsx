"use client";

import React from "react";
import { DiseaseScroll } from "./components/DiseaseScroll";
import { ModelBenchmarks } from "./components/ModelBenchmarks";
import { RiskVisualization } from "./components/RiskVisualization";
import { ExplainabilityPanel } from "./components/ExplainabilityPanel";

export default function DiseaseIntelligencePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* 1. Page Header */}
      <header className="pt-32 pb-16 px-6 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto space-y-4">

            <h1 className="text-4xl md:text-6xl font-space font-extrabold tracking-tight text-foreground">
                Disease Intelligence <span className="text-primary">Engine</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-3xl leading-relaxed font-medium">
                The Disease Intelligence Engine applies multimodal AI models to forecast disease risk, 
                monitor progression, and translate genomic signals into preventative intervention pathways.
            </p>
             <p className="text-sm text-foreground/40 font-mono pt-2">
                Predictive modeling across hematologic, metabolic, oncologic, autoimmune, and neurodegenerative domains.
            </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        {/* Section 1: Disease AI Model Suite */}
        <DiseaseScroll />

        {/* Section 3: Benchmarks */}
        <ModelBenchmarks />

         {/* Section 5: Risk Visualization */}
        <RiskVisualization />

        {/* Section 6: Explainability */}
        <ExplainabilityPanel />
      </main>
    </div>
  );
}
