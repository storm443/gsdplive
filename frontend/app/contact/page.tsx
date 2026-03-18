"use client";

import { FC } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Globe,
  Users,
  Send,
} from "lucide-react";

const ContactPage: FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 
    dark:bg-black dark:text-gray-300 
    transition-colors duration-300 px-6 md:px-16 py-24">

      {/* ===== HERO (CENTERED HEADING) ===== */}
      <section className="max-w-4xl mx-auto text-center mb-24">
        <h1 className="text-5xl font-bold text-cyan-500 mb-6">
          Contact GSDP
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
          Institutional inquiries, licensing discussions, media relations,
          research collaboration proposals, and strategic partnerships.
        </p>
      </section>

      {/* ===== CONTACT GRID ===== */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 mb-24">

        {/* ---- FORM ---- */}
        <div className="bg-gray-100 dark:bg-[#111111] 
        p-10 rounded-xl border border-gray-300 dark:border-gray-800
        hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition">

          <h2 className="text-2xl font-semibold text-cyan-500 mb-8">
            Send a Message
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-4 rounded-lg bg-white dark:bg-black
              border border-gray-300 dark:border-gray-700
              focus:border-cyan-500 outline-none transition"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-4 rounded-lg bg-white dark:bg-black
              border border-gray-300 dark:border-gray-700
              focus:border-cyan-500 outline-none transition"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full p-4 rounded-lg bg-white dark:bg-black
              border border-gray-300 dark:border-gray-700
              focus:border-cyan-500 outline-none transition"
            ></textarea>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3
              px-6 py-4 rounded-lg bg-cyan-500 text-black font-medium
              hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]
              transition"
            >
              <Send size={18} />
              Submit Inquiry
            </button>

          </form>
        </div>

        {/* ---- CONTACT INFO ---- */}
        <div className="space-y-8">

          <InfoCard
            icon={<Mail />}
            title="General Inquiries"
            content="info@gsdp-platform.org"
          />

          <InfoCard
            icon={<Building2 />}
            title="Institutional Partnerships"
            content="partnerships@gsdp-platform.org"
          />

          <InfoCard
            icon={<Users />}
            title="Careers & Talent"
            content="careers@gsdp-platform.org"
          />

          <InfoCard
            icon={<Phone />}
            title="Global Office Line"
            content="+1 (000) 000-0000"
          />

          <InfoCard
            icon={<MapPin />}
            title="Headquarters"
            content="Global Genomic Intelligence Hub"
          />

        </div>
      </section>

      {/* ===== GLOBAL PRESENCE ===== */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mb-24">

        <StatCard number="8+" label="Global Collaborations" />
        <StatCard number="12+" label="Research Institutions" />
        <StatCard number="4" label="Regional Intelligence Hubs" />

      </section>

      {/* ===== FOOTER CTA ===== */}
      <section className="max-w-4xl mx-auto text-center">
        <div className="bg-gray-100 dark:bg-[#111111]
        p-10 rounded-xl border border-gray-300 dark:border-gray-800
        hover:border-cyan-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]
        transition">

          <Globe className="mx-auto text-cyan-500 mb-4" size={28} />

          <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Global Genomic Intelligence Network
          </h3>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            GSDP operates across research institutions, healthcare systems,
            and public health agencies worldwide — advancing preventative
            genomic intelligence infrastructure.
          </p>

        </div>
      </section>

    </div>
  );
};

/* ===== COMPONENTS ===== */

const InfoCard = ({ icon, title, content }: any) => (
  <div className="group bg-gray-100 dark:bg-[#111111]
  p-6 rounded-xl border border-gray-300 dark:border-gray-800
  hover:-translate-y-1 hover:border-cyan-500
  hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]
  transition-all duration-300">

    <div className="flex items-center gap-4">
      <div className="text-cyan-500 group-hover:scale-110 group-hover:rotate-6 transition">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white">
          {title}
        </h4>
        <p className="text-gray-600 dark:text-gray-400">
          {content}
        </p>
      </div>
    </div>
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

export default ContactPage;