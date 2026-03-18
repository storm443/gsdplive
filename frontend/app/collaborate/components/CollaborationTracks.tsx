"use client";
import { useState } from "react";
import { FlaskConical, Hospital, Cpu, Code2 } from "lucide-react";

export function CollaborationTracks() {
  const [active, setActive] = useState("Research Partnerships");

  const tracks = [
    { name: "Research Partnerships", icon: FlaskConical },
    { name: "Healthcare Systems", icon: Hospital },
    { name: "Enterprise AI Integration", icon: Cpu },
    { name: "Developer Contributions", icon: Code2 },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Collaboration Tracks</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {tracks.map((track) => {
          const Icon = track.icon;
          return (
            <div
              key={track.name}
              onClick={() => setActive(track.name)}
              className={`group p-6 rounded-xl border cursor-pointer text-center
              transition-all duration-300
            hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/20
                ${
                  active === track.name
                    ? "border-primary bg-primary/10 scale-105"
                    : "border-border bg-background/50 hover:border-primary/40"
                }`}
            >
              <Icon className="w-8 h-8 mx-auto mb-4 text-primary transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-semibold">{track.name}</h3>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-6 rounded-xl border border-border bg-background/50">
        <p className="text-foreground/60">
          Currently exploring:{" "}
          <span className="text-primary font-semibold">{active}</span>
        </p>
      </div>
    </section>
  );
}
