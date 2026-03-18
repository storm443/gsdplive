"use client";

import { BrainCircuit, Fingerprint, Activity, Zap } from "lucide-react";

export default function Features() {
  const overviewCards = [
    {
      title: "AI Disease Modeling",
      description: "Neural forecasting of disease progression based on multi-omic integration.",
      icon: <BrainCircuit className="w-5 h-5 text-primary" />,
      tag: "CORE_AI"
    },
    {
      title: "Genetic Switch Mapping",
      description: "High-resolution identification of epi-genetic toggles governing health states.",
      icon: <Fingerprint className="w-5 h-5 text-secondary" />,
      tag: "MAPPING"
    },
    {
      title: "Preventative Pathway Simulation",
      description: "Predictive modulation scenarios to design optimal biological prevention.",
      icon: <Activity className="w-5 h-5 text-emerald-400" />,
      tag: "SIMULATION"
    }
  ];

  return (
    <section id="platform" className="py-32 px-6 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -z-10" />
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        {/* Left Content */}
        <div className="flex-1 lg:sticky lg:top-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase mb-8">
            <Zap className="w-3 h-3" />
            <span>Operational Architecture</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-space font-extrabold tracking-tighter mb-8 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Platform Overview
          </h2>
          
          <div className="space-y-6 text-lg text-foreground/50 leading-relaxed max-w-xl">
            <p>
              The GSDP platform operates at the convergence of genomics, machine learning, and preventative medicine.
            </p>
            <p>
              It analyzes gene activation pathways, environmental triggers, and physiological biomarkers to forecast disease risk and design prevention strategies.
            </p>
          </div>
          
          <div className="mt-12 p-8 glass rounded-3xl border-l-4 border-l-primary/50 flex flex-col gap-4 max-w-md">
            <div className="text-xs font-bold tracking-widest text-primary/80">SYSTEM_UPTIME</div>
            <div className="text-4xl font-space font-bold">99.999%</div>
            <div className="text-sm text-foreground/40">Continuously monitoring genetic shift patterns across distributed data lakes.</div>
          </div>
        </div>

        {/* Right Content - Stacked Cards */}
        <div className="flex-1 w-full space-y-6">
          {overviewCards.map((card, i) => (
            <div 
              key={i} 
              className="group relative p-8 rounded-[2rem] glass border border-white/5 hover:border-primary/20 transition-all duration-500 overflow-hidden cursor-default"
            >
              {/* Card Glow */}
              <div className="absolute -inset-px bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative flex items-start gap-6">
                {/* Icon Container */}
                <div className="shrink-0 p-4 bg-white/5 rounded-2xl group-hover:bg-primary/20 transition-colors duration-500">
                  {card.icon}
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold font-space text-white group-hover:text-primary transition-colors">
                      {card.title}
                    </h3>
                    <span className="text-[9px] font-mono tracking-widest text-white/20 bg-white/5 px-2 py-1 rounded">
                      {card.tag}
                    </span>
                  </div>
                  <p className="text-foreground/50 leading-relaxed">
                    {card.description}
                  </p>
                  
                  {/* Progress simulation bar (21st.dev style) */}
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex-grow h-1 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary/40 rounded-full w-0 group-hover:w-[75%] transition-all duration-1000 delay-300" 
                      />
                    </div>
                    <span className="text-[10px] font-mono text-white/20">ANALYZING...</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Bottom CTA for Section */}
          <div className="pt-6 group cursor-pointer flex items-center justify-between p-8 rounded-[2rem] border border-dashed border-white/10 hover:border-primary/40 transition-colors">
            <span className="text-sm font-bold text-foreground/40 group-hover:text-primary transition-colors uppercase tracking-widest">
              Explore Our Architecture
            </span>
            <Zap className="w-5 h-5 text-foreground/20 group-hover:text-primary animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
