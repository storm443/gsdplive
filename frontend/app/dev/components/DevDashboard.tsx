"use client";
import { useState } from "react";

export function DevDashboard() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");

  const simulateFetch = () => {
    setState("loading");

    setTimeout(() => {
      setState("success");
    }, 1200);
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Developer Dashboard</h2>

      {/* Control Button */}
      <button
        onClick={simulateFetch}
        className="mb-6 px-4 py-2 rounded-lg bg-primary text-background"
      >
        Load Backend Data
      </button>

      {/* States */}
      {state === "idle" && (
        <div className="p-6 border border-dashed border-border rounded-xl text-foreground/50">
          Dashboard data will appear here after backend integration.
        </div>
      )}

      {state === "loading" && (
        <div className="p-6 border border-border rounded-xl animate-pulse text-foreground/50">
          Fetching data from backend...
        </div>
      )}

      {state === "error" && (
        <div className="p-6 border border-red-500 rounded-xl text-red-500">
          Failed to fetch backend data.
        </div>
      )}

      {state === "success" && (
        <div className="grid md:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl border border-border bg-background/50 text-center">
            <div className="text-2xl font-bold text-primary">12,438</div>
            <div className="text-sm text-foreground/50">API Calls Today</div>
          </div>
          <div className="p-6 rounded-xl border border-border bg-background/50 text-center">
            <div className="text-2xl font-bold text-primary">3</div>
            <div className="text-sm text-foreground/50">Active Keys</div>
          </div>
          <div className="p-6 rounded-xl border border-border bg-background/50 text-center">
            <div className="text-2xl font-bold text-primary">80%</div>
            <div className="text-sm text-foreground/50">Rate Limit Used</div>
          </div>
          <div className="p-6 rounded-xl border border-border bg-background/50 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              Operational
            </div>
            <div className="text-sm text-foreground/50">System Status</div>
          </div>
        </div>
      )}
    </section>
  );
}
