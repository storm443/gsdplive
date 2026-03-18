"use client";

import React from "react";
import { SwitchOverview } from "./components/SwitchOverview";
import { SwitchAtlas } from "./components/SwitchAtlas";
import { ExpressionModels } from "./components/ExpressionModels";
import { PreventionModeling } from "./components/PreventionModeling";

export default function GeneticSwitchEngineeringPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      
      {/* ===== Page Header ===== */}
      <header className="pt-32 pb-16 px-6 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto space-y-4">
          
          <h1 className="text-4xl md:text-6xl font-space font-extrabold tracking-tight">
            Genetic Switch <span className="text-primary">Engineering</span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/60 max-w-3xl leading-relaxed font-medium">
            Engineering, mapping, and controlling regulatory genetic switches
            that govern gene expression and disease activation pathways.
          </p>

          <p className="text-sm text-foreground/40 font-mono pt-2">
            Switch-level intelligence across promoters, enhancers, epigenetic markers,
            and transcriptional control systems.
          </p>

        </div>
      </header>

      {/* ===== Page Content ===== */}
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        <SwitchOverview />
        <SwitchAtlas />
        <ExpressionModels />
        <PreventionModeling />
      </main>

    </div>
  );
}
