"use client";

import React, { useState } from "react";
import Image from "next/image";

const accordionItems = [
  {
    id: 1,
    title: "AI Disease Modeling",
    imageUrl: "https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Genetic Switch Mapping",
    imageUrl: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "AI Risk Prediction",
    imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Preventative Pathway Simulation",
    imageUrl: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=2090&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Multimodal Health AI",
    imageUrl: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=2070&auto=format&fit=crop",
  },
];

type AccordionItemProps = {
  item: { id: number; title: string; imageUrl: string };
  isActive: boolean;
  onMouseEnter: () => void;
};

const AccordionItem = ({ item, isActive, onMouseEnter }: AccordionItemProps) => {
  return (
    <div
      className={`
        relative h-[350px] md:h-[450px] rounded-3xl overflow-hidden cursor-pointer
        transition-all duration-700 ease-in-out
        ${isActive ? "w-[280px] md:w-[400px] shadow-2xl shadow-primary/20" : "w-[60px] md:w-[80px] grayscale opacity-50 hover:opacity-100 hover:grayscale-0"}
      `}
      onMouseEnter={onMouseEnter}
    >
      <Image
        src={item.imageUrl}
        alt={item.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes={isActive ? "400px" : "80px"}
      />
      <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`} />
      <span
        className={`
          absolute text-white text-sm md:text-lg font-space font-bold whitespace-nowrap
          transition-all duration-500 ease-in-out
          ${
            isActive
              ? "bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 rotate-0 opacity-100 scale-100"
              : "bottom-24 md:bottom-32 left-1/2 -translate-x-1/2 rotate-90 opacity-40 scale-75"
          }
        `}
      >
        {item.title}
      </span>
    </div>
  );
};

export function LandingAccordionItem() {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <div id="lab" className="bg-black text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      
      <section className="container mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>

            <h2 className="text-4xl md:text-6xl font-space font-extrabold tracking-tighter mb-8 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
              Methodology & <br /> Visualization
            </h2>
            <p className="text-lg text-foreground/50 max-w-xl leading-relaxed">
              GSDP integrates genomics, AI, and preventative medicine to forecast disease risk and model intervention pathways before symptoms emerge.
            </p>
            

          </div>

          <div className="flex items-center justify-start lg:justify-center gap-4 overflow-x-auto pb-10 scrollbar-hide py-4">
            {accordionItems.map((item, index) => (
              <AccordionItem
                key={item.id}
                item={item}
                isActive={index === activeIndex}
                onMouseEnter={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
