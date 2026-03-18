"use client";

import { FC } from "react";
import {
  TrendingUp,
  Brain,
  Dna,
  Building2,
  FlaskConical,
  Landmark,
  Mail,
  Rocket,
} from "lucide-react";

const InvestorRelationsPage: FC = () => {
  return (
    <div
      className="min-h-screen bg-white text-gray-900
      dark:bg-black dark:text-gray-300
      transition-colors duration-300 px-6 md:px-16 py-20"
    >
      {/* Header */}
      <section className="max-w-6xl mx-auto text-center mb-24">
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-500 mb-6">
          Investor Relations
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
          Institutional-grade genomic intelligence infrastructure designed
          to transform global healthcare economics through pre-symptomatic
          disease prevention.
        </p>
      </section>

      {/* Overview */}
      <SectionTitle icon={<Building2 size={22} />} title="Platform Overview" />

      <SectionText>
        The Genetic Switches and Disease Prevention (GSDP) platform operates
        at the convergence of artificial intelligence, genomic modeling,
        and preventative healthcare deployment. Positioned as a genomic
        intelligence operating system, GSDP enables early risk detection,
        activation modeling, and precision intervention strategies.
      </SectionText>

      {/* Investment Thesis */}
      <SectionTitle icon={<TrendingUp size={22} />} title="Investment Thesis" />

      <Grid>
        <Card icon={<Brain />} text="AI-powered multi-disease intelligence engines" />
        <Card icon={<Dna />} text="Genetic switch mapping at institutional scale" />
        <Card icon={<FlaskConical />} text="Pharmaceutical co-development capabilities" />
        <Card icon={<Landmark />} text="Population-scale preventative health modeling" />
      </Grid>

      {/* Capital Allocation */}
      <SectionTitle icon={<Rocket size={22} />} title="Capital Allocation Strategy" />

      <Grid>
        <Card text="Genomic dataset acquisition & sequencing partnerships" />
        <Card text="Disease model expansion & validation trials" />
        <Card text="Genetic switch modulation research initiatives" />
        <Card text="Clinical pilot deployment infrastructure" />
      </Grid>

      {/* Milestones */}
      <SectionTitle icon={<TrendingUp size={22} />} title="Milestone Roadmap" />

      <Grid>
        <Card text="Phase I — Multi-disease AI deployment" />
        <Card text="Phase II — Genetic Switch Atlas expansion" />
        <Card text="Phase III — Clinical pilot integrations" />
        <Card text="Phase IV–V — Pharmaceutical co-development & simulation trials" />
      </Grid>

      {/* CTA */}
      <section className="max-w-6xl mx-auto text-center mt-24">
        <a
          href="mailto:investors@gsdp-platform.org"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl 
          bg-cyan-500 font-medium text-black transition-all duration-300
          hover:scale-105 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)]"
        >
          <Mail size={20} />
          Contact Investor Relations
        </a>
      </section>
    </div>
  );
};

/* ---------- Reusable Blocks ---------- */

const SectionTitle: FC<{ icon: React.ReactNode; title: string }> = ({
  icon,
  title,
}) => (
  <div className="max-w-6xl mx-auto flex items-center gap-3 mb-6">
    <div className="text-cyan-500">{icon}</div>
    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
      {title}
    </h2>
  </div>
);

const SectionText: FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="max-w-6xl mx-auto text-gray-600 dark:text-gray-400 mb-16 leading-relaxed">
    {children}
  </p>
);

const Grid: FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 mb-20">
    {children}
  </div>
);

const Card: FC<{ icon?: React.ReactNode; text: string }> = ({
  icon,
  text,
}) => (
  <div
    className="group relative bg-gray-100 dark:bg-[#111111]
    p-6 rounded-xl border border-gray-300 dark:border-gray-800
    transition-all duration-300 hover:-translate-y-2
    hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
  >
    <div
      className="absolute inset-0 rounded-xl opacity-0
      group-hover:opacity-100 transition duration-300
      bg-gradient-to-br from-cyan-500/10 to-transparent"
    ></div>

    <div className="relative flex items-start gap-4">
      {icon && (
        <div className="text-cyan-500 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          {icon}
        </div>
      )}
      <p className="text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition">
        {text}
      </p>
    </div>
  </div>
);

export default InvestorRelationsPage;