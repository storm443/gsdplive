"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const caseStudies = [
  {
    title: "Precision Nutrition for Cardiovascular Health",
    description: "This case study demonstrates how a personalized nutrition plan, based on genetic analysis, helped improve cardiovascular health outcomes in a participant with a family history of cardiovascular disease.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
    links: { read: "#", download: "#" }
  },
  {
    title: "Genetic Switches in Diabetes Management",
    description: "Learn how the GSDP platform provided tailored dietary recommendations that addressed individual genetic factors in managing type 2 diabetes, leading to improved glycemic control.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
    links: { read: "#", download: "#" }
  },
  {
    title: "Enhancing Cognitive Function through Nutrigenomics",
    description: "This case illustrates how targeted nutritional interventions based on genetic insights can enhance cognitive health, as demonstrated in a participant experiencing cognitive decline.",
    image: "https://images.unsplash.com/photo-1454165833767-02654ef5a121?q=80&w=2070&auto=format&fit=crop",
    links: { read: "#", download: "#" }
  }
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 px-6 bg-background text-foreground overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >

          
          <h2 className="text-4xl md:text-6xl font-space font-extrabold tracking-tighter mb-4 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
            Successful Case Studies
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-background border border-foreground/5 hover:border-primary/20 rounded-[2rem] overflow-hidden transition-all duration-500 flex flex-col h-full relative"
            >
              {/* Card Glow */}
              <div className="absolute -inset-px bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="p-8 flex flex-col flex-grow relative z-10">
                <h3 className="text-xl font-space font-bold mb-4 leading-tight group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/40 leading-relaxed mb-8 flex-grow font-medium">
                  {item.description}
                </p>
                <div className="flex items-center gap-8 text-[10px] font-bold tracking-widest uppercase">
                  <a href={item.links.read} className="text-primary hover:text-white transition-colors">READ ANALYSIS</a>
                  <a href={item.links.download} className="text-white/20 hover:text-primary transition-colors">DOWNLOAD PDF</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
