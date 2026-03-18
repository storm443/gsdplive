"use client";

import { useEffect, useState, useRef } from "react";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function Counter({ end, suffix = "", duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return <span ref={countRef}>{count.toLocaleString()}{suffix}</span>;
}

export default function Metrics() {
  const stats = [
    {
      label: "Diseases Modeled",
      value: <Counter end={12} suffix="+" />,
      description: "Validated clinical models",
      color: "from-primary/20",
    },
    {
      label: "Genetic Markers Analyzed",
      value: <Counter end={50239} suffix="" />,
      description: "High-resolution loci data",
      color: "from-secondary/20",
    },
    {
      label: "Patient Risk Profiles Simulated",
      value: <Counter end={1250000} suffix="+" />,
      description: "Synthetic population nodes",
      color: "from-primary/20",
    },
    {
      label: "Switch Activation Pathways Mapped",
      value: <Counter end={842} suffix="" />,
      description: "Active molecular trails",
      color: "from-secondary/20",
    },
  ];

  return (
    <section className="py-12 border-y border-foreground/5 bg-background/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-[10px] font-bold tracking-[0.2em] text-foreground/30 uppercase mb-2">
                {stat.label}
              </span>
              <div className="text-3xl font-space font-extrabold text-foreground mb-1">
                {stat.value}
              </div>
              <p className="text-xs text-foreground/20 font-medium">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
