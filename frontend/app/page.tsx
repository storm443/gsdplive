"use client";

import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import Overview from "./components/Overview";
import Breakthroughs from "./components/Breakthroughs";
import DiseaseGrid from "./components/DiseaseGrid";
import Partners from "./components/Partners";
// import FooterCTA from "./components/FooterCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      <main className="flex-grow">
        <Hero />
        <Metrics />
        <Overview />
        <Breakthroughs />
        <DiseaseGrid />
        <Partners />
        {/* <FooterCTA /> */}
      </main>
    </div>
  );
}
