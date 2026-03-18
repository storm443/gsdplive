import React from "react";
import { Header } from "@/components/ui/header-2";
import { LandingAccordionItem } from "@/components/ui/interactive-image-accordion";

export default function Demo() {
  return (
    <div className="w-full bg-black text-white selection:bg-primary/30 selection:text-primary">
      <Header />

      <main>
        {/* Accordion Demonstration */}
        <LandingAccordionItem />

        {/* Placeholder Content for Scroll Demo */}
        <div className="mx-auto w-full max-w-3xl px-6 py-24">
          <div className="space-y-4 mb-4">
            <div className="bg-white/5 h-8 w-4/6 rounded-md border border-white/10" />
            <div className="bg-white/5 h-8 w-1/2 rounded-md border border-white/10" />
          </div>
          <div className="flex gap-2 mb-12">
            <div className="bg-white/5 h-4 w-14 rounded-md border border-white/10" />
            <div className="bg-white/5 h-4 w-12 rounded-md border border-white/10" />
          </div>

          {[...Array(5)].map((_, i) => (
            <div key={i} className="space-y-4 mb-12 opacity-50">
              <div className="bg-white/5 h-5 w-full rounded-md border border-white/10" />
              <div className="bg-white/5 h-5 w-full rounded-md border border-white/10" />
              <div className="bg-white/5 h-5 w-full rounded-md border border-white/10" />
              <div className="bg-white/5 h-5 w-1/2 rounded-md border border-white/10" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
