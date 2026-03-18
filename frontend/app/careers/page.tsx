"use client";

import { FC } from "react";
import {
  Brain,
  Dna,
  ShieldCheck,
  Rocket,
  Users,
  Mail,
  ArrowRight,
} from "lucide-react";

const CareersPage: FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 
    dark:bg-black dark:text-gray-300 
    transition-colors duration-300 px-6 md:px-16 py-20">

      {/* ===== HERO ===== */}
      <section className="max-w-7xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-5xl font-bold text-cyan-500 mb-6">
              Careers at GSDP
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              Join a frontier initiative redefining healthcare through
              genomic intelligence, predictive modeling, and
              pre-symptomatic disease prevention infrastructure.
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-[#111111] 
          p-8 rounded-xl border border-gray-300 dark:border-gray-800
          hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition">
            <p className="text-sm text-cyan-500 mb-2">Mission Alignment</p>
            <h3 className="text-xl font-semibold mb-3">
              Engineering Preventative Genomic Intelligence
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              We build institutional-grade AI systems that identify
              disease risk before clinical manifestation.
            </p>
            <button className="flex items-center gap-2 text-cyan-500 font-medium">
              Explore Open Roles <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </section>

      {/* ===== WHY JOIN ===== */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mb-24">

        <FeatureCard
          icon={<Brain />}
          title="Cutting-Edge AI Research"
          desc="Work on disease modeling engines, genomic switch mapping, and federated learning systems."
        />

        <FeatureCard
          icon={<Dna />}
          title="Genomic Infrastructure"
          desc="Contribute to building large-scale genomic intelligence platforms deployed at institutional level."
        />

        <FeatureCard
          icon={<Rocket />}
          title="Global Impact"
          desc="Transform healthcare from reactive treatment to predictive prevention."
        />

      </section>

      {/* ===== OPEN ROLES ===== */}
      <section className="max-w-7xl mx-auto mb-24">

        <h2 className="text-2xl font-semibold mb-10 text-cyan-500">
          Priority Roles
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <RoleCard
            title="Genomic Data Scientist"
            desc="Develop predictive risk models integrating genomic, biomarker, and clinical datasets."
          />

          <RoleCard
            title="Bioinformatics Engineer"
            desc="Build scalable genomic processing pipelines and switch mapping systems."
          />

          <RoleCard
            title="Clinical AI Researcher"
            desc="Translate AI predictions into actionable preventative health strategies."
          />

          <RoleCard
            title="Ethical AI Auditor"
            desc="Ensure bias mitigation, explainability, and regulatory alignment."
          />

        </div>
      </section>

      {/* ===== HIRING PROCESS ===== */}
      <section className="max-w-7xl mx-auto mb-24">

        <h2 className="text-2xl font-semibold mb-10 text-cyan-500">
          Hiring Process
        </h2>

        <div className="space-y-8">

          <ProcessStep step="01" title="Application Review" />
          <ProcessStep step="02" title="Technical Evaluation" />
          <ProcessStep step="03" title="Strategic Interview" />
          <ProcessStep step="04" title="Final Alignment & Offer" />

        </div>
      </section>

      {/* ===== STATS STRIP ===== */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-24">

        <StatCard number="15+" label="Active Research Projects" />
        <StatCard number="8+" label="Global Collaborations" />
        <StatCard number="50K+" label="Genomic Markers Mapped" />
        <StatCard number="100%" label="Mission-Driven Team" />

      </section>

      {/* ===== CTA ===== */}
      <section className="max-w-7xl mx-auto text-center">
        <a
          href="mailto:careers@gsdp-platform.org"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl 
          bg-cyan-500 text-black font-medium
          hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]
          transition"
        >
          <Mail size={20} />
          Apply to GSDP
        </a>
      </section>

    </div>
  );
};

/* ===== COMPONENTS ===== */

const FeatureCard = ({ icon, title, desc }: any) => (
  <div className="group bg-gray-100 dark:bg-[#111111]
  p-8 rounded-xl border border-gray-300 dark:border-gray-800
  hover:-translate-y-2 hover:border-cyan-500
  hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]
  transition-all duration-300">

    <div className="text-cyan-500 mb-4 group-hover:rotate-6 group-hover:scale-110 transition">
      {icon}
    </div>

    <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
      {title}
    </h3>

    <p className="text-gray-600 dark:text-gray-400">
      {desc}
    </p>
  </div>
);

const RoleCard = ({ title, desc }: any) => (
  <div className="bg-gray-100 dark:bg-[#111111]
  p-8 rounded-xl border border-gray-300 dark:border-gray-800
  hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]
  transition">

    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
      {title}
    </h4>

    <p className="text-gray-600 dark:text-gray-400">
      {desc}
    </p>
  </div>
);

const ProcessStep = ({ step, title }: any) => (
  <div className="flex items-center gap-6 border-b border-gray-300 dark:border-gray-800 pb-6">
    <span className="text-3xl font-bold text-cyan-500">{step}</span>
    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
      {title}
    </h4>
  </div>
);

const StatCard = ({ number, label }: any) => (
  <div className="bg-gray-100 dark:bg-[#111111]
  p-8 rounded-xl border border-gray-300 dark:border-gray-800
  text-center hover:border-cyan-500
  hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]
  transition">

    <p className="text-3xl font-bold text-cyan-500 mb-2">
      {number}
    </p>
    <p className="text-gray-600 dark:text-gray-400">
      {label}
    </p>
  </div>
);

export default CareersPage;