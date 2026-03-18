"use client";

import { useState, useEffect } from "react";
import { generateReport } from "../../services/analytics";
import { getToken } from "../../services/auth";

export function PopulationAI() {
  const [timeRange, setTimeRange] = useState<"6M" | "1Y" | "5Y">("1Y");
  const [disease, setDisease] = useState<
    "Cardiovascular" | "Diabetes" | "Oncology" | "Neurodegenerative"
  >("Cardiovascular");

  // Base growth logic
  const baseGrowth =
    disease === "Cardiovascular"
      ? 18
      : disease === "Diabetes"
      ? 12
      : disease === "Oncology"
      ? 22
      : 15;

  const multiplier = timeRange === "6M" ? 0.5 : timeRange === "1Y" ? 1 : 2.5;
  const projectedGrowth: number = baseGrowth * multiplier;
  const trendUp = projectedGrowth > 20;

  const getInsight = (): string => {
    if (projectedGrowth > 25)
      return "Significant projected increase. Immediate regional intervention advised.";
    if (projectedGrowth > 15)
      return "Moderate growth detected. Expand preventive screening initiatives.";
    return "Stable trend. Maintain monitoring infrastructure.";
  };

  // Generate dynamic bar heights
  const chartData: number[] = Array.from({ length: 8 }, (_, i) =>
    Math.min(90, 10 + i * (projectedGrowth / 5))
  );

  // Live Integration State
  const [loading, setLoading] = useState(false);
  const [reportResult, setReportResult] = useState<any>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      // In a real app, we'd pass an actual inference ID
      const result = await generateReport("demo-inference-id");
      setReportResult(result);
    } catch (err) {
      console.error(err);
      alert("Report generation failed. Using demo data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Population Health AI – Genomic Trend Forecast
        </h2>
        {isLoggedIn && (
          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-primary text-background text-sm font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:scale-105 transition-all"
          >
            {loading ? "Generating..." : "Generate AI Report"}
          </button>
        )}
      </div>

      <p className="text-foreground/60 max-w-3xl mb-8">
        Project future healthcare demands by modeling how genomic risk profiles
        evolve across entire populations.
      </p>

      {reportResult && (
        <div className="mb-8 p-6 rounded-xl bg-primary/5 border border-primary/30 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-primary uppercase text-xs tracking-widest">Live Report Generated</h3>
            <button onClick={() => setReportResult(null)} className="text-xs opacity-50 hover:opacity-100">Close</button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-lg bg-background/50 border border-border">
              <div className="text-xs opacity-50 mb-1">Report ID</div>
              <div className="font-mono text-sm">{reportResult.reportId.slice(0, 8)}...</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-background/50 border border-border">
              <div className="text-xs opacity-50 mb-1">Generated At</div>
              <div className="text-sm">{new Date(reportResult.generatedAt).toLocaleDateString()}</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-background/50 border border-border">
              <div className="text-xs opacity-50 mb-1">Insights</div>
              <div className="text-sm font-bold text-primary">{reportResult.summary.findings.split(',').length} Key Drivers</div>
            </div>
          </div>
          <p className="mt-4 text-sm italic opacity-80">"{reportResult.summary.description}"</p>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-8">
        {/* LEFT - Controls */}
        <div className="p-6 rounded-xl border border-border bg-background/50">
          <div className="mb-6">
            <label className="text-sm text-foreground/50">Select Disease Category</label>
            <select
              value={disease}
              onChange={(e) => setDisease(e.target.value as any)}
              className="mt-2 w-full p-2 rounded-lg bg-background border border-border text-sm"
            >
              <option>Cardiovascular</option>
              <option>Diabetes</option>
              <option>Oncology</option>
              <option>Neurodegenerative</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="text-sm text-foreground/50">Forecast Range</label>
            <div className="flex gap-2 mt-2">
              {(["6M", "1Y", "5Y"] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
                    timeRange === range
                      ? "bg-primary text-background border-primary"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h4 className="text-sm font-semibold mb-4 text-foreground/60">
              Inferred Trajectory
            </h4>
            <div className="space-y-4">
              <div className="h-2 w-full bg-border rounded-full relative">
                <div 
                  className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min(100, projectedGrowth * 2)}%` }}
                ></div>
              </div>
              <div className="text-[10px] text-foreground/40 flex justify-between">
                <span>Current Risk Base</span>
                <span>{projectedGrowth.toFixed(1)}% Growth</span>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE - Visualization */}
        <div className="md:col-span-2 p-6 rounded-xl border border-border bg-background/50">
          <h3 className="text-sm font-semibold mb-6 flex items-center justify-between">
            <span>Aggregated Risk Projection ({disease})</span>
            <span className="text-[10px] uppercase font-bold text-primary">
              AI Powered Forecast
            </span>
          </h3>

          <div className="text-4xl font-extrabold mb-2 text-primary">
            +{projectedGrowth.toFixed(1)}%
          </div>

          <div
            className={`text-sm mb-4 ${
              trendUp ? "text-red-500" : "text-green-400"
            }`}
          >
            {trendUp ? "↑ Accelerating Trend" : "↓ Controlled Growth"}
          </div>

          {/* Trend Chart */}
          <div className="flex items-end gap-2 h-32 mt-6">
            {chartData.map((value, i) => (
              <div
                key={i}
                className="flex-1 bg-primary/20 hover:bg-primary rounded-t transition-all duration-500"
                style={{ height: `${value}%` }}
              />
            ))}
          </div>

          {/* Insight Box */}
          <div className="mt-8 p-4 rounded-lg bg-background border border-border text-sm italic text-foreground/70">
            {getInsight()}
          </div>
        </div>
      </div>
    </section>
  );
}
