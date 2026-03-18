"use client";

import React from "react";
import Image from "next/image";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";

const content = [
  {
    title: "Switch Mapping Atlas",
    description:
      "Our mapping systems analyze promoter regions, enhancer sequences, and epigenetic markers to visualize gene activation networks. The atlas maps the specific switches controlling disease expression across categories.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,#06b6d4,#10b981)] flex items-center justify-center text-white">
        <Image
          src="/images/lab-work-2.jpg"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="Switch Mapping Atlas"
        />
      </div>
    ),
  },
  {
    title: "Gene Expression Control",
    description:
      "Using neural networks trained on gene expression datasets, we simulate activation thresholds and suppression pathways. These models form the computational basis for preventative genomic therapies.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,#ec4899,#6366f1)] flex items-center justify-center text-white">
        <Image
          src="/images/lab-work-3.jpg"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="Gene Expression Control"
        />
      </div>
    ),
  },
  {
    title: "Preventative Pathway Modeling",
    description:
      "By combining switch mapping with disease risk engines, we simulate the probability of disease onset and time-to-expression forecasts, identifying precise intervention windows before symptoms emerge.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,#f97316,#eab308)] flex items-center justify-center text-white">
        <Image
          src="/images/lab-work-final-3.jpg"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="Preventative Pathway Modeling"
        />
      </div>
    ),
  },
];

export default function Overview() {
  return (
    <section id="overview" className="pt-24 pb-0 px-0 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-space font-extrabold mb-6 tracking-tight text-slate-900 dark:text-white">
          Platform <span className="text-primary italic">Overview</span>
        </h2>
        <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-8" />
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl mx-auto">
          The Genetic Switches and Disease Prevention platform operates at the convergence of genomics, machine learning, and preventative medicine. Our system analyzes gene activation pathways, environmental triggers, and physiological biomarkers to forecast disease risk trajectories and design mitigation strategies tailored to individual genomic profiles.
        </p>
      </div>

      <StickyScroll content={content} />
    </section>
  );
}
