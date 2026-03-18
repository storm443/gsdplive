"use client";
import { useState } from "react";

const states = ["Dormant", "Activated", "Suppressed"];

export function ExpressionModels() {
  const [state, setState] = useState("Dormant");

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">
        Gene Expression Control Models
      </h2>

      <div className="flex gap-3 mb-6">
        {states.map((s) => (
          <button
            key={s}
            onClick={() => setState(s)}
            className={`px-4 py-2 rounded-lg text-sm transition-all
              ${
                state === s
                  ? "bg-secondary text-background"
                  : "bg-background/50 border border-border hover:border-secondary"
              }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="p-6 rounded-xl border border-border bg-background/50">
        <p className="text-foreground/70">
          Current gene expression state:{" "}
          <span className="font-semibold text-secondary">{state}</span>
        </p>
        <p className="text-sm text-foreground/50 mt-2">
          AI models simulate how environmental triggers and genetic signals
          transition expression states.
        </p>
      </div>
    </section>
  );
}

