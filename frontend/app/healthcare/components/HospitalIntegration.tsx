"use client";

import { useState, useEffect } from "react";
import { inferRisk } from "../../services/risk";
import { getToken } from "../../services/auth";

export function HospitalIntegration() {
  const [ageGroup, setAgeGroup] = useState("30-45");
  const [disease, setDisease] = useState("Diabetes");
  const [risk, setRisk] = useState(40);

  // Live Integration State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [liveInfo, setLiveInfo] = useState<any>(null);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const runLiveAssessment = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await inferRisk("demo-patient-hospital");
      setRisk(Math.round(result.riskScore * 100));
      setLiveInfo(result);
    } catch (err: any) {
      setError(err.message || "Assessment failed");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = () => {
    if (risk < 40) return "text-green-400";
    if (risk < 70) return "text-orange-400";
    return "text-red-500";
  };

  const getRecommendation = () => {
    if (liveInfo) {
      return `[Backend Result] Calibration: ${liveInfo.calibrationBand}. Status: ${liveInfo.status}. Recommended genomic action based on PCE coefficients.`;
    }
    if (risk < 40) return "Low risk. Continue annual monitoring.";
    if (risk < 70) return "Moderate risk. Recommend early screening.";
    return "High risk. Immediate genomic intervention suggested.";
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Hospital System Integration – Live Risk Simulation
        </h2>
        {isLoggedIn && (
          <button
            onClick={runLiveAssessment}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-primary/20 border border-primary/50 text-primary text-sm font-semibold hover:bg-primary/30 transition-all"
          >
            {loading ? "Syncing..." : "Live Hospital Sync"}
          </button>
        )}
      </div>

      <p className="text-foreground/60 max-w-3xl mb-8">
        Simulate how genomic AI integrates into hospital systems to provide
        real-time patient risk alerts.
        {!isLoggedIn && (
          <span className="text-primary ml-1 font-medium underline cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            Sign in to enable live hospital data sync.
          </span>
        )}
      </p>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-500 text-sm">
          <strong>Sync Error:</strong> {error}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-10">

        {/* LEFT SIDE - Controls */}
        <div className="space-y-6 p-6 rounded-xl border border-border bg-background/50">

          {/* Age Selector */}
          <div>
            <label className="text-sm text-foreground/50">
              Select Age Group
            </label>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="mt-2 w-full p-2 rounded-lg bg-background border border-border"
            >
              <option>18-30</option>
              <option>30-45</option>
              <option>45-60</option>
              <option>60+</option>
            </select>
          </div>

          {/* Disease Selector */}
          <div>
            <label className="text-sm text-foreground/50">
              Select Disease Category
            </label>
            <select
              value={disease}
              onChange={(e) => setDisease(e.target.value)}
              className="mt-2 w-full p-2 rounded-lg bg-background border border-border"
            >
              <option>Diabetes</option>
              <option>Cardiovascular</option>
              <option>Oncology</option>
              <option>Neurodegenerative</option>
            </select>
          </div>

          {/* Risk Slider */}
          <div>
            <label className="text-sm text-foreground/50">
              Adjust Genetic Activation Risk (Manual Override)
            </label>
            <input
              type="range"
              min="10"
              max="95"
              value={risk}
              onChange={(e) => {
                setRisk(Number(e.target.value));
                setLiveInfo(null);
              }}
              className="w-full mt-3"
            />
          </div>
        </div>

        {/* RIGHT SIDE - Output Panel */}
        <div className="p-6 rounded-xl border border-border bg-background/50 flex flex-col justify-center items-center text-center">

          <h3 className="text-lg font-semibold mb-4">
            Patient Risk Assessment {liveInfo && <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded ml-2">LIVE SYNC</span>}
          </h3>

          <div className={`text-5xl font-extrabold mb-4 ${getRiskColor()}`}>
            {risk}%
          </div>

          <p className="text-sm text-foreground/50 mb-4">
            Age Group: {ageGroup} <br />
            Disease Focus: {disease}
          </p>

          <div className="mt-4 px-4 py-3 rounded-lg bg-background border border-border text-sm">
            {getRecommendation()}
          </div>
        </div>

      </div>
    </section>
  );
}
