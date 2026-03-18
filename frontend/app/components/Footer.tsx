"use client";

import React from "react";
import Link from "next/link";
import { Beaker, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const sections = [
    {
      title: "Platform",
      links: [
        { text: "Overview", href: "/overview" },
        { text: "Disease Intelligence", href: "/intelligence" },
        { text: "Switch Engineering", href: "/engineering" },
        { text: "Interactive Lab", href: "/lab" },
      ],
    },
    {
      title: "Resources",
      links: [
        { text: "Research Papers", href: "/research" },
        { text: "Developer Portal", href: "/dev" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "Careers", href: "/careers" },
        { text: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { text: "Governance", href: "/governance" },
      ],
    },
  ];

  return (
    <footer className="bg-background border-t border-foreground/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 mb-20">
          {/* Logo & Tagline */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Beaker className="w-6 h-6 text-primary group-hover:rotate-12 transition-transform" />
              </div>
              <span className="font-space font-extrabold text-2xl tracking-tighter text-foreground">
                GSDP
              </span>
            </Link>
            <p className="text-foreground/40 text-sm max-w-[240px] leading-relaxed font-medium mb-8">
              Engineering the future of pre-symptomatic medicine through genetic switch modulation.
            </p>
            
          </div>

          {/* Nav Sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-foreground/20 mb-6 pb-2 border-b border-foreground/5">
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.text}>
                    <Link 
                      href={link.href} 
                      className="text-sm font-medium text-foreground/40 hover:text-secondary transition-colors"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-medium text-foreground/20 italic">
            © 2026 Genetic Switches & Disease Prevention (GSDP). All scientific data simulated for demonstration.
          </p>
        </div>
      </div>
    </footer>
  );
}
