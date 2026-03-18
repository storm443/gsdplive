"use client";

import { FC } from "react";
import {
  GraduationCap,
  Hospital,
  Globe2,
  FlaskConical,
  ShieldCheck,
  Mail,
} from "lucide-react";

const LicensingPage: FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 
    dark:bg-black dark:text-gray-300 
    transition-colors duration-300 px-6 md:px-16 py-20">

      {/* Header */}
      <section className="max-w-6xl mx-auto text-center mb-24">
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-500 mb-6">
          Licensing & Access Framework
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
          Modular institutional access to genomic intelligence infrastructure,
          enabling scalable research, clinical deployment, and pharmaceutical collaboration.
        </p>
      </section>

      {/* Licensing Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-24">

        <LicenseCard
          icon={<GraduationCap />}
          title="Research Edition"
          features={[
            "Disease prediction models",
            "Synthetic genomic datasets",
            "Research API access",
            "Switch mapping visualizations",
          ]}
        />

        <LicenseCard
          icon={<Hospital />}
          title="Clinical Pilot Edition"
          features={[
            "Risk scoring dashboards",
            "EHR integration",
            "Screening workflow augmentation",
            "Model explainability panels",
          ]}
        />

        <LicenseCard
          icon={<Globe2 />}
          title="Enterprise Genomic Edition"
          features={[
            "Population-scale risk modeling",
            "Genomic cluster mapping",
            "Federated infrastructure",
            "Prevention campaign forecasting",
          ]}
        />

        <LicenseCard
          icon={<FlaskConical />}
          title="Pharmaceutical Intelligence Edition"
          features={[
            "Gene target identification",
            "Expression pathway simulations",
            "Cohort stratification modeling",
            "Trial response forecasting",
          ]}
        />

      </div>

      {/* Compliance Section */}
      <section className="max-w-6xl mx-auto mb-24">
        <div className="group relative bg-gray-100 dark:bg-[#111111] 
        p-8 rounded-xl border border-gray-300 dark:border-gray-800
        transition-all duration-300 hover:-translate-y-2 
        hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]">

          <div className="absolute inset-0 rounded-xl opacity-0 
          group-hover:opacity-100 transition duration-300 
          bg-gradient-to-br from-cyan-500/10 to-transparent"></div>

          <div className="relative flex items-start gap-4">
            <ShieldCheck className="text-cyan-500" />
            <div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Regulatory & Compliance Alignment
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Architected for alignment with HIPAA, GDPR,
                genomic data governance directives, and
                institutional review board standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto text-center">
        <a
          href="mailto:licensing@gsdp-platform.org"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl 
          bg-cyan-500 font-medium text-black transition-all duration-300
          hover:scale-105 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)]"
        >
          <Mail size={20} />
          Request Licensing Information
        </a>
      </section>

    </div>
  );
};

/* ---------- License Card Component ---------- */

interface LicenseCardProps {
  icon: React.ReactNode;
  title: string;
  features: string[];
}

const LicenseCard: FC<LicenseCardProps> = ({
  icon,
  title,
  features,
}) => {
  return (
    <div
      className="group relative bg-gray-100 dark:bg-[#111111]
      p-8 rounded-xl border border-gray-300 dark:border-gray-800
      transition-all duration-300 hover:-translate-y-2 
      hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
    >
      <div className="absolute inset-0 rounded-xl opacity-0 
      group-hover:opacity-100 transition duration-300 
      bg-gradient-to-br from-cyan-500/10 to-transparent"></div>

      <div className="relative">
        <div className="flex items-center gap-4 mb-6">
          <div className="text-cyan-500 transition-transform duration-300 
          group-hover:scale-110 group-hover:rotate-6">
            {icon}
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
        </div>

        <ul className="space-y-2 text-gray-600 dark:text-gray-400">
          {features.map((feature, index) => (
            <li key={index} className="group-hover:text-gray-900 dark:group-hover:text-white transition">
              • {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LicensingPage;