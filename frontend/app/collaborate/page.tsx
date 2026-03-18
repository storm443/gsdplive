"use client";

import { CollaborationTracks } from "./components/CollaborationTracks";
import { ProposalForm } from "./components/ProposalForm";
import { PartnershipBenefits } from "./components/PartnershipBenefits";
import { GlobalNetwork } from "./components/GlobalNetwork";

export default function CollaboratePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="pt-32 pb-16 px-6 border-b border-border">
        <div className="max-w-7xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-space font-extrabold">
            Collaborate <span className="text-primary">With GSDP</span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-3xl">
            Partner with us to advance genomic intelligence, AI-driven disease prevention,
            and global healthcare innovation.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16 space-y-24">
        <CollaborationTracks />
        <PartnershipBenefits />
        <GlobalNetwork />
        <ProposalForm />
      </main>
    </div>
  );
}
