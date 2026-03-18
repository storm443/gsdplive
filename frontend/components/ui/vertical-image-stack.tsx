"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const images = [
  {
    url: "https://images.unsplash.com/photo-1579152276507-248227301c4c?q=80&w=2070&auto=format&fit=crop",
    alt: "Medical Laboratory",
  },
  {
    url: "https://images.unsplash.com/photo-1532187875605-2fe358a71e68?q=80&w=2070&auto=format&fit=crop",
    alt: "Genomic Sequencing",
  },
  {
    url: "https://images.unsplash.com/photo-1576086213369-97a306dca664?q=80&w=2080&auto=format&fit=crop",
    alt: "AI Medical Imaging",
  },
  {
    url: "https://images.unsplash.com/photo-1631477076171-77dd1b85601c?q=80&w=1974&auto=format&fit=crop",
    alt: "Genetic Switch Visualization",
  },
];

export function VerticalImageStack() {
  return (
    <div className="relative w-full max-w-lg mx-auto md:mx-0 flex flex-col gap-6 perspective-[1000px]">
      {images.map((image, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.8, 
            delay: idx * 0.2,
            ease: "easeOut" 
          }}
          whileHover={{ 
            scale: 1.05, 
            rotateY: 5,
            zIndex: 50 
          }}
          className={cn(
            "relative aspect-[16/9] md:aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl",
            idx % 2 === 0 ? "self-start" : "self-end",
            "bg-zinc-900"
          )}
        >
          <Image
            src={image.url}
            alt={image.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 500px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/80">
              {image.alt}
            </span>
          </div>
        </motion.div>
      ))}
      
      {/* Decorative vertical line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-primary/50 via-primary/5 to-transparent -z-10" />
    </div>
  );
}
