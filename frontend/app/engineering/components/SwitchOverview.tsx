"use client";
import { useState } from "react";

const switches = [
  {
    title: "Promoter Regions",
    desc: "Control gene transcription initiation.",
    detail:
      "Promoters determine when transcription machinery binds to DNA and initiates gene expression.",
  },
  {
    title: "Enhancer Sequences",
    desc: "Amplify gene expression signals.",
    detail:
      "Enhancers increase transcription intensity and respond to cellular and environmental cues.",
  },
  {
    title: "Epigenetic Markers",
    desc: "Regulate gene accessibility.",
    detail:
      "Chemical modifications that alter gene expression without changing DNA sequence.",
  },
];

export function SwitchOverview() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Genetic Switch Overview</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {switches.map((item, i) => (
          <div
            key={i}
            onClick={() => setActive(active === i ? null : i)}
            className="cursor-pointer p-6 rounded-xl border border-border bg-background/50 
            hover:border-primary/50 hover:bg-primary/5 transition-all"
          >
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-foreground/60">{item.desc}</p>

            {active === i && (
              <p className="mt-4 text-sm text-foreground/80">
                {item.detail}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
