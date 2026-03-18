"use client";

import { useState, useEffect } from "react";
import { inferRisk } from "../../services/risk";
import { getToken } from "../../services/auth";

export function RemoteMonitoring() {
  const [biomarker, setBiomarker] = useState(40);
  const [sleep, setSleep] = useState<"Good" | "Moderate" | "Poor">("Good");
  const [trigger, setTrigger] = useState(false);
  
  // Live Integration State
  const [loading, setLoading] = useState(false);
  const [liveResult, setLiveResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const runLiveInference = async () => {
    setLoading(true);
    setError("");
    try {
      // Using a test patient ID. In production, this would come from the context or search.
      const result = await inferRisk("test-patient-id");
      setLiveResult(result);
    } catch (err: any) {
      setError(err.message || "Inference failed");
    } finally {
      setLoading(false);
    }
  };

  // Simulated Risk calculation logic (fallback)
  let simulatedRisk = biomarker;
  if (sleep === "Poor") simulatedRisk += 15;
  if (sleep === "Moderate") simulatedRisk += 5;
  if (trigger) simulatedRisk += 20;
  simulatedRisk = Math.min(100, simulatedRisk);

  const riskScore = liveResult ? Math.round(liveResult.riskScore * 100) : simulatedRisk;

  const getStatus = () => {
    if (riskScore < 40) return "Stable";
    if (riskScore < 70) return "Warning";
    return "Critical";
  };

  const getColor = () => {
    if (riskScore < 40) return "text-green-400";
    if (riskScore < 70) return "text-orange-400";
    return "text-red-500";
  };

  const getRecommendation = () => {
    if (liveResult) {
      return `Backend Result (${liveResult.calibrationBand}): ${liveResult.status === 'OK' ? 'Data validated.' : 'Insufficient data.'}`;
    }
    if (riskScore < 40)
      return "All biomarkers within safe range. Continue passive monitoring.";
    if (riskScore < 70)
      return "Elevated activity detected. Recommend lifestyle adjustment and screening.";
    return "High activation risk. Immediate clinical intervention advised.";
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Remote Monitoring – Live Activation System
        </h2>
        {isLoggedIn && (
          <button
            onClick={runLiveInference}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-primary/20 border border-primary/50 text-primary text-sm font-semibold hover:bg-primary/30 transition-all"
          >
            {loading ? "Running..." : "Run Live Backend Inference"}
          </button>
        )}
      </div>

      <p className="text-foreground/60 max-w-3xl mb-8">
        Simulate real-time patient monitoring using wearable signals,
        environmental triggers, and AI-driven genomic risk detection. 
        {!isLoggedIn && (
          <span className="text-primary ml-1 font-medium underline cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            Login to test live backend integration.
          </span>
        )}
      </p>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-500 text-sm">
          <strong>Integration Error:</strong> {error}
          <p className="mt-1 opacity-80">Make sure the test patient exists and your backend is running.</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-10">

        {/* LEFT PANEL - CONTROLS */}
        <div className="space-y-6 p-6 rounded-xl border border-border bg-background/50">

          {/* Biomarker Slider */}
          <div>
            <label className="text-sm text-foreground/50">
              Biomarker Activation Level
            </label>
            <input
              type="range"
              min="10"
              max="90"
              value={biomarker}
              onChange={(e) => setBiomarker(Number(e.target.value))}
              className="w-full mt-3"
            />
            <div className="text-sm mt-2 text-primary font-semibold">
              {biomarker}%
            </div>
          </div>

          {/* Sleep Quality */}
          <div>
            <label className="text-sm text-foreground/50">
              Sleep Quality
            </label>
            <select
              value={sleep}
              onChange={(e) =>
                setSleep(e.target.value as "Good" | "Moderate" | "Poor")
              }
              className="mt-2 w-full p-2 rounded-lg bg-background border border-border"
            >
              <option>Good</option>
              <option>Moderate</option>
              <option>Poor</option>
            </select>
          </div>

          {/* Environmental Trigger */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground/50">
              Environmental Trigger Detected
            </span>
            <button
              onClick={() => setTrigger(!trigger)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                trigger
                  ? "bg-red-500 text-background"
                  : "bg-background border border-border"
              }`}
            >
              {trigger ? "Active" : "Inactive"}
            </button>
          </div>

        </div>

        {/* RIGHT PANEL - LIVE STATUS */}
        <div className="p-6 rounded-xl border border-border bg-background/50 flex flex-col items-center justify-center text-center">

          <h3 className="text-lg font-semibold mb-4">
            Genomic Activation Status {liveResult && <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded ml-2">LIVE</span>}
          </h3>

          <div className={`text-5xl font-extrabold mb-4 ${getColor()}`}>
            {getStatus()}
          </div>

          <div className="text-3xl font-bold mb-4 text-primary">
            {riskScore}%
          </div>

          {/* Pulse Effect */}
          <div
            className={`w-6 h-6 rounded-full mb-4 ${
              riskScore >= 70
                ? "bg-red-500 animate-ping"
                : riskScore >= 40
                ? "bg-orange-400"
                : "bg-green-400"
            }`}
          />

          <div className="mt-4 px-4 py-3 rounded-lg bg-background border border-border text-sm">
            {getRecommendation()}
          </div>
          
          {liveResult && (
            <button 
              onClick={() => setLiveResult(null)}
              className="mt-4 text-xs text-foreground/30 hover:text-foreground/60 underline"
            >
              Reset to Simulation
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
