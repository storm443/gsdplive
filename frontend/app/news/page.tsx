"use client";

import { FC } from "react";
import {
  Newspaper,
  Globe,
  Landmark,
  CalendarDays,
  Mail,
  ArrowRight,
} from "lucide-react";

const NewsPage: FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 
    dark:bg-black dark:text-gray-300 
    transition-colors duration-300 px-6 md:px-16 py-20">

      {/* ===== HERO ===== */}
      <section className="max-w-7xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-5xl font-bold text-cyan-500 mb-6">
              News & Intelligence
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              Scientific milestones, regulatory developments, global
              partnerships, and institutional advancements driving
              genomic intelligence forward.
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-[#111111] 
          p-8 rounded-xl border border-gray-300 dark:border-gray-800
          hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition">
            <p className="text-sm text-cyan-500 mb-2">Featured Announcement</p>
            <h3 className="text-xl font-semibold mb-3">
              Multi-Disease AI Engine Expansion Completed
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              New predictive intelligence modules deployed across
              hematologic and metabolic disease categories.
            </p>
            <button className="flex items-center gap-2 text-cyan-500 font-medium">
              Read Full Release <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </section>

      {/* ===== CATEGORY GRID ===== */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mb-24">

        <CategoryCard
          icon={<Newspaper />}
          title="Research Releases"
          desc="Model updates, validation benchmarks, and scientific publications."
        />

        <CategoryCard
          icon={<Landmark />}
          title="Policy & Regulation"
          desc="Global AI governance and genomic compliance developments."
        />

        <CategoryCard
          icon={<Globe />}
          title="Global Partnerships"
          desc="Institutional collaborations and expansion initiatives."
        />

      </section>

      {/* ===== NEWS LIST ===== */}
      <section className="max-w-7xl mx-auto mb-24">

        <h2 className="text-2xl font-semibold mb-10 text-cyan-500">
          Latest Updates
        </h2>

        <div className="space-y-8">

          <NewsRow
            date="Jan 2026"
            title="Clinical Pilot Deployment Across Three Hospitals"
            desc="Risk modeling engines integrated within institutional EHR systems for predictive monitoring."
          />

          <NewsRow
            date="Dec 2025"
            title="Genetic Switch Atlas Expansion Milestone"
            desc="Over 50,000 regulatory elements mapped across disease categories."
          />

          <NewsRow
            date="Nov 2025"
            title="International Prevention Summit Participation"
            desc="GSDP leadership presented genomic activation modeling framework."
          />

        </div>
      </section>

      {/* ===== STAT STRIP ===== */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-24">

        <StatCard number="12+" label="Disease Engines Deployed" />
        <StatCard number="50K+" label="Switches Mapped" />
        <StatCard number="1M+" label="Risk Profiles Simulated" />
        <StatCard number="8+" label="Global Partnerships" />

      </section>

      {/* ===== CTA ===== */}
      <section className="max-w-7xl mx-auto text-center">
        <a
          href="mailto:media@gsdp-platform.org"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl 
          bg-cyan-500 text-black font-medium
          hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]
          transition"
        >
          <Mail size={20} />
          Contact Media Relations
        </a>
      </section>

    </div>
  );
};

/* ================= COMPONENTS ================= */

const CategoryCard = ({ icon, title, desc }: any) => (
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

const NewsRow = ({ date, title, desc }: any) => (
  <div className="flex flex-col md:flex-row md:items-center md:justify-between
  border-b border-gray-300 dark:border-gray-800 pb-6">

    <div>
      <p className="text-sm text-cyan-500 mb-2">{date}</p>
      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h4>
      <p className="text-gray-600 dark:text-gray-400">
        {desc}
      </p>
    </div>

    <button className="mt-4 md:mt-0 text-cyan-500 font-medium">
      Read →
    </button>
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

export default NewsPage;