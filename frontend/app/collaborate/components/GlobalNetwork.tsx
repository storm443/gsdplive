"use client";

import { Globe, Building2, Microscope, Hospital } from "lucide-react";

export function GlobalNetwork() {
  const regions = [
    { name: "North America", icon: Building2 },
    { name: "Europe", icon: Microscope },
    { name: "Asia-Pacific", icon: Hospital },
    { name: "Global Research Grid", icon: Globe },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Global Network</h2>

      {/* Main Container */}
      <div className="relative p-10 rounded-2xl border border-border bg-background/50 overflow-hidden">

        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

        <p className="relative text-foreground/60 max-w-3xl mb-10">
          GSDP operates across international research institutions, hospital
          systems, and AI innovation hubs, enabling coordinated genomic
          intelligence at a global scale.
        </p>

        {/* Region Grid */}
        <div className="relative grid md:grid-cols-4 gap-6">
          {regions.map((region) => {
            const Icon = region.icon;
            return (
              <div
                key={region.name}
                className="group p-6 rounded-xl border border-border bg-background
                text-center transition-all duration-300
                hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/40"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 mx-auto mb-4 transition group-hover:bg-primary/20">
                  <Icon className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                </div>

                <h3 className="font-semibold text-sm tracking-wide">
                  {region.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
