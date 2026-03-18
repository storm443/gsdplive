"use client";
import { useState } from "react";

type Endpoint = {
  name: string;
  method: string;
  path: string;
  body?: string;
  description: string;
};

export function APIOverview() {
  const endpoints: Endpoint[] = [
    {
      name: "Risk Inference",
      method: "POST",
      path: "/api/v1/risk/infer",
      description: "Run ASCVD risk inference for a patient using PCE equations.",
      body: `{
  "patientId": "uuid-here",
  "model": "ascvd_v1",
  "horizonDays": 3650
}`
    },
    {
      name: "Monitoring: Data Quality",
      method: "GET",
      path: "/api/v1/monitoring/data-quality",
      description: "Get data quality metrics (completeness, accuracy, latency) for the organization."
    },
    {
      name: "Monitoring: Model Drift",
      method: "GET",
      path: "/api/v1/monitoring/model-drift?modelId=ascvd_v1",
      description: "Check for prediction drift in implemented ML models."
    },
    {
      name: "Patient Search",
      method: "POST",
      path: "/api/v1/patients/search",
      description: "Search for a patient by SHA-256 hashed MRN.",
      body: `{
  "mrnHash": "sha256-hash-of-mrn"
}`
    }
  ];

  const [selected, setSelected] = useState<Endpoint>(endpoints[0]);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Real-Time API Documentation</h2>

      <div className="grid md:grid-cols-2 gap-8">

        {/* Endpoint Selector */}
        <div className="p-6 rounded-xl border border-border bg-background/50">
          <h3 className="font-semibold mb-4 text-primary">Live Endpoints</h3>

          <div className="space-y-3">
            {endpoints.map((ep) => (
              <div
                key={ep.name}
                onClick={() => setSelected(ep)}
                className={`p-3 rounded-lg cursor-pointer transition-all border
                  ${
                    selected.name === ep.name
                      ? "border-primary bg-primary/10 shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                      : "border-border hover:border-primary/40"
                  }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    ep.method === "POST" ? "bg-blue-500/20 text-blue-400" : "bg-green-500/20 text-green-400"
                  }`}>
                    {ep.method}
                  </span>
                  <div className="text-sm font-medium">{ep.name}</div>
                </div>
                <div className="text-[11px] text-foreground/40 font-mono truncate">{ep.path}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Endpoint Details */}
        <div className="p-6 rounded-xl border border-border bg-background/50">
          <div className="flex items-center gap-3 mb-2">
            <span className={`px-3 py-1 text-xs font-bold rounded ${
              selected.method === "POST"
                ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                : "bg-green-600/20 text-green-400 border border-green-500/30"
            }`}>
              {selected.method}
            </span>

            <span className="text-sm font-mono text-foreground/80">
              {selected.path}
            </span>
          </div>
          
          <p className="text-xs text-foreground/60 mb-6 italic">
            {selected.description}
          </p>

          <div className="space-y-4">
            <div>
              <div className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider mb-2">
                Required Headers
              </div>
              <pre className="bg-black/40 text-primary p-4 rounded-lg text-[13px] font-mono border border-border/50">
{`Authorization: Bearer <JWT_TOKEN>
x-api-key: gsdp-phoenix-labs-global`}
              </pre>
            </div>

            {selected.body && (
              <div>
                <div className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider mb-2">
                  Request Body
                </div>
                <pre className="bg-black/40 text-green-400 p-4 rounded-lg text-[13px] font-mono overflow-x-auto border border-border/50">
{selected.body}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
