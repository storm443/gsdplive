"use client";

import React, { useState } from "react";
import LabHeader from "./components/LabHeader";
import LabTabs from "./components/LabTabs";
import GeneSwitchExplorer from "./components/GeneSwitchExplorer";
import DiseaseRiskCalculator from "./components/DiseaseRiskCalculator";
import PreventionSimulator from "./components/PreventionSimulator";
import DataVisualizationDashboard from "./components/DataVisualizationDashboard";
import MolecularAnalysis from "./components/MolecularAnalysis";

export default function InteractiveLabPage() {
  const [activeTab, setActiveTab] = useState("explorer");
  const [selectedPdbId, setSelectedPdbId] = useState<string | null>(null);

  const handleView3D = (pdbId: string) => {
    setSelectedPdbId(pdbId);
    setActiveTab("molecular");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0e1a] text-slate-900 dark:text-white overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-800 dark:selection:text-[#00f5ff]">
      {/* 1. Page Header */}
      <LabHeader />

      <main className="max-w-[1600px] mx-auto px-4 md:px-6 py-8">
        {/* 2. Tab Navigation */}
        <LabTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* 3. Main Content Area */}
        <div className="mt-8 min-h-[600px]">
          {activeTab === "explorer" && <GeneSwitchExplorer onView3D={handleView3D} />}
          {activeTab === "risk" && <DiseaseRiskCalculator />}
          {activeTab === "prevention" && <PreventionSimulator />}
          {activeTab === "molecular" && <MolecularAnalysis externalPdbId={selectedPdbId} />}
          {activeTab === "dataviz" && <DataVisualizationDashboard />}
        </div>
      </main>
    </div>
  );
}
