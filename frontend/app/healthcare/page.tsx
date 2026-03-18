"use client";

import React from "react";
import { HospitalIntegration } from "./components/HospitalIntegration";
import { NationalScreening } from "./components/NationalScreening";
import { PopulationAI } from "./components/PopulationAI";
import { RemoteMonitoring } from "./components/RemoteMonitoring";
import PredictionUI from "./components/PredictionUI";

export default function HealthcareDeploymentPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* HEADER */}

      <header className="pt-32 pb-16 px-6 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-space font-extrabold tracking-tight">
            Healthcare <span className="text-primary">Deployment</span>
          </h1>

          <p className="text-lg text-foreground/60 max-w-3xl">
            Operationalizing genomic intelligence across hospitals, national health systems,
            and population-scale screening infrastructures.
          </p>
        </div>
      </header>

      {/* MAIN CONTENT */}

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">

        <HospitalIntegration />

        {/* AI Prediction Section */}

        <section className="py-20 border-t border-border">
          <div className="max-w-4xl mx-auto space-y-6">

            <h2 className="text-3xl font-bold">
              AI Risk Prediction
            </h2>

            <p className="text-foreground/60">
              Run AI-powered clinical risk predictions using our deployed models.
            </p>

            <PredictionUI />

          </div>
        </section>

        <NationalScreening />
        <PopulationAI />
        <RemoteMonitoring />

      </main>

    </div>
  );
}