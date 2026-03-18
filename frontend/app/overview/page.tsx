"use client";

import React from "react";
import OverviewHero from "./components/OverviewHero";
import FeaturedBreakthroughs from "./components/FeaturedBreakthroughs";
import LiveMetrics from "./components/LiveMetrics";

export default function PlatformOverviewPage() {
  return (
    <main className="min-h-screen bg-background">
      <article>
        <OverviewHero />
        <FeaturedBreakthroughs />
        <LiveMetrics />
      </article>

      {/* Subtle global background effects */}
      <div className="fixed inset-0 pointer-events-none -z-50">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full" />
      </div>
    </main>
  );
}
