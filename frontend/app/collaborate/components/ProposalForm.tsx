"use client";
import { useState } from "react";

export function ProposalForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Submit a Collaboration Proposal</h2>

      <div className="p-6 rounded-xl border border-border bg-background/50 space-y-4">
        <input
          type="text"
          placeholder="Organization Name"
          className="w-full p-3 rounded-lg bg-background border border-border"
        />

        <input
          type="email"
          placeholder="Contact Email"
          className="w-full p-3 rounded-lg bg-background border border-border"
        />

        <textarea
          placeholder="Describe your collaboration idea..."
          className="w-full p-3 rounded-lg bg-background border border-border"
        />

        <button
          onClick={() => setSubmitted(true)}
          className="px-6 py-3 rounded-lg bg-primary text-background font-semibold transition hover:opacity-90"
        >
          Submit Proposal
        </button>

        {submitted && (
          <p className="text-green-500 mt-4">
            Proposal submitted successfully. Our team will reach out shortly.
          </p>
        )}
      </div>
    </section>
  );
}
