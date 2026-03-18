"use client";
import { useState } from "react";

const atlasData = [
  "Promoter Mapping",
  "Enhancer Density",
  "Transcription Factor Binding",
  "Disease Associations",
];

export function SwitchAtlas() {
  const [active, setActive] = useState(atlasData[0]);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Switch Mapping Atlas</h2>

      <div className="flex flex-wrap gap-3 mb-6">
        {atlasData.map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={`px-4 py-2 rounded-full text-sm border transition-all
              ${
                active === item
                  ? "bg-primary text-background border-primary"
                  : "border-border text-foreground/60 hover:border-primary/40"
              }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="p-6 rounded-xl border border-border bg-background/50">
        <p className="text-foreground/70">
          Currently visualizing <span className="text-primary font-semibold">{active}</span>{" "}
          across disease-related gene networks.  
          This module will support interactive genomic maps and AI-driven pathway overlays.
        </p>
      </div>
    </section>
  );
}
