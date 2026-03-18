"use client";

import React from "react";
import { motion } from "framer-motion";

export const HelixVisual = () => {
  const points = 20;
  const helixPoints = Array.from({ length: points }, (_, i) => i);

  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="relative w-full h-[400px] flex items-center justify-center pointer-events-none opacity-40">
      <svg width="200" height="400" viewBox="0 0 200 400" className="overflow-visible">
        {/* Helix Strand A */}
        {helixPoints.map((i) => (
          <motion.circle
            key={`a-${i}`}
            r="3"
            cx={100 + 60 * Math.sin(i * 0.5)}
            cy={i * 20}
            fill="#06b6d4"
            initial={{ opacity: 0.2 }}
            animate={{
              cx: [100 + 60 * Math.sin(i * 0.5), 100 - 60 * Math.sin(i * 0.5), 100 + 60 * Math.sin(i * 0.5)],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1,
            }}
          />
        ))}

        {/* Helix Strand B */}
        {helixPoints.map((i) => (
          <motion.circle
            key={`b-${i}`}
            r="3"
            cx={100 - 60 * Math.sin(i * 0.5)}
            cy={i * 20}
            fill="#8b5cf6"
            initial={{ opacity: 0.2 }}
            animate={{
              cx: [100 - 60 * Math.sin(i * 0.5), 100 + 60 * Math.sin(i * 0.5), 100 - 60 * Math.sin(i * 0.5)],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1,
            }}
          />
        ))}

        {/* Connection Lines (Base Pairs) */}
        {helixPoints.map((i) => (
          <motion.line
            key={`l-${i}`}
            x1={100 + 60 * Math.sin(i * 0.5)}
            y1={i * 20}
            x2={100 - 60 * Math.sin(i * 0.5)}
            y2={i * 20}
            stroke="white"
            strokeWidth="0.5"
            initial={{ opacity: 0.05 }}
            animate={{
              x1: [100 + 60 * Math.sin(i * 0.5), 100 - 60 * Math.sin(i * 0.5), 100 + 60 * Math.sin(i * 0.5)],
              x2: [100 - 60 * Math.sin(i * 0.5), 100 + 60 * Math.sin(i * 0.5), 100 - 60 * Math.sin(i * 0.5)],
              opacity: [0.05, 0.2, 0.05],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1,
            }}
          />
        ))}
      </svg>
      
      {/* Gene Activation Pulse Nodes around the helix */}
      <div className="absolute inset-0">
         {[1, 2, 3].map((_, i) => (
           <motion.div
             key={i}
             className="absolute w-1 h-1 bg-primary rounded-full blur-[2px]"
             animate={{
               opacity: [0, 1, 0],
               scale: [1, 2, 1],
               x: [i * 100, Math.random() * 200],
               y: [i * 100, Math.random() * 400],
             }}
             transition={{
               duration: 5 + i,
               repeat: Infinity,
               ease: "linear",
             }}
             style={{
               left: `${20 + i * 30}%`,
               top: `${10 + i * 25}%`,
             }}
           />
         ))}
      </div>
    </div>
  );
};
