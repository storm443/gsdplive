"use client";

import { APIOverview } from "./components/APIOverview";
import { APISimulator } from "./components/APISimulator";
import { DevDashboard } from "./components/DevDashboard";
import { WebhooksSection } from "./components/WebhooksSection";

export default function DeveloperPortalPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="pt-32 pb-16 px-6 border-b border-border">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-space font-extrabold">
            Developer <span className="text-primary">Portal</span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-3xl">
            Integrate GSDP genomic intelligence into your applications using secure APIs, SDKs, and real-time monitoring systems.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16 space-y-24">
        <APIOverview />
        <APISimulator />
        <DevDashboard />
        <WebhooksSection />
      </main>
    </div>
  );
}
