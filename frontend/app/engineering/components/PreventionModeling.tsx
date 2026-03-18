"use client";
import { useState } from "react";

export function PreventionModeling() {
  const [risk, setRisk] = useState(72);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">
        Preventative Pathway Modeling
      </h2>

      <div className="p-6 rounded-xl border border-border bg-background/50">
        <p className="text-sm text-foreground/50 mb-2">
          Estimated disease activation risk
        </p>

        <div className="text-4xl font-extrabold text-primary mb-4">
          {risk}%
        </div>

        <button
          onClick={() => setRisk((r) => Math.max(r - 15, 15))}
          className="px-5 py-2 rounded-lg bg-primary text-background font-semibold hover:opacity-90 transition"
        >
          Simulate Prevention Intervention
        </button>

        <p className="text-sm text-foreground/50 mt-4">
          Simulates how early intervention suppresses genetic activation
          pathways and delays disease onset.
        </p>
      </div>
    </section>
  );
}

