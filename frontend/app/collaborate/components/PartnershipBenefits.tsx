"use client";
import { FlaskConical, Hospital, Globe, Activity } from "lucide-react";

export function PartnershipBenefits() {
  const stats = [
    { label: "Active Research Labs", value: "42+", icon: FlaskConical },
    { label: "Hospital Networks", value: "18", icon: Hospital },
    { label: "Global Collaborators", value: "120+", icon: Globe },
    { label: "AI Models Deployed", value: "36", icon: Activity },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Partnership Impact</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group p-6 rounded-xl border border-border bg-background/50 text-center
              transition-all duration-300
              hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/40"
            >
              {/* Icon Circle */}
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 mx-auto mb-4 transition group-hover:bg-primary/20">
                <Icon className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>

              {/* Value */}
              <div className="text-3xl font-bold text-primary mb-2">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-sm text-foreground/50">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

