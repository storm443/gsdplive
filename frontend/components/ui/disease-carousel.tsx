"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const domains = [
  {
    name: "Hematologic",
    icon: (
      <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L4.5 9.5C3.5 10.5 3 11.5 3 13C3 16 5.5 18.5 8.5 18.5C10 18.5 11 18 12 17C13 18 14 18.5 15.5 18.5C18.5 18.5 21 16 21 13C21 11.5 20.5 10.5 19.5 9.5L12 2Z" />
        <path d="M12 17V21M12 21H9M12 21H15" strokeLinecap="round" />
      </svg>
    ),
    description: "Blood-based genetic markers and disorder models.",
    pattern: (
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" viewBox="0 0 100 100">
        <circle cx="20" cy="20" r="10" fill="currentColor" />
        <circle cx="80" cy="50" r="15" fill="currentColor" />
        <circle cx="40" cy="80" r="8" fill="currentColor" />
      </svg>
    )
  },
  {
    name: "Metabolic",
    icon: (
      <svg className="w-10 h-10 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
      </svg>
    ),
    description: "Endocrine and metabolic pathway simulations.",
    pattern: (
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" viewBox="0 0 100 100">
        <path d="M0 50 Q 25 25, 50 50 T 100 50" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M0 70 Q 25 45, 50 70 T 100 70" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    name: "Oncologic",
    icon: (
      <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2V6M12 18V22M2 12H6M18 12H22" strokeLinecap="round" />
      </svg>
    ),
    description: "Cancer precursor detection and switch mapping.",
    pattern: (
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" viewBox="0 0 100 100">
        <rect x="10" y="10" width="20" height="20" rx="4" fill="currentColor" />
        <rect x="50" y="40" width="30" height="30" rx="8" fill="currentColor" />
        <rect x="20" y="70" width="15" height="15" rx="3" fill="currentColor" />
      </svg>
    )
  },
  {
    name: "Neurodegenerative",
    icon: (
      <svg className="w-10 h-10 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9.5 2c.4 0 .7.1 1 .2c.3.1.5.3.7.5c.2.2.3.5.4.8c.1.3.1.6.1.9c0 .4-.1.7-.2 1c-.1.3-.3.5-.5.7c-.2.2-.5.3-.8.4c-.3.1-.6.1-.9.1c-.4 0-.7-.1-1-.2c-.3-.1-.5-.3-.7-.5c-.2-.2-.3-.5-.4-.8c-.1-.3-.1-.6-.1-.9c0-.4.1-.7.2-1c.1-.3.3-.5.5-.7c.2-.2.5-.3.8-.4c.3-.1.6-.1.9-.1zM14.5 2c.4 0 .7.1 1 .2c.3.1.5.3.7.5c.2.2.3.5.4.8c.1.3.1.6.1.9c0 .4-.1.7-.2 1c-.1.3-.3.5-.5.7c-.2.2-.5.3-.8.4c-.3.1-.6.1-.9.1c-.4 0-.7-.1-1-.2c-.3-.1-.5-.3-.7-.5c-.2-.2-.3-.5-.4-.8c-.1-.3-.1-.6-.1-.9c0-.4.1-.7.2-1c.1-.3.3-.5.5-.7c.2-.2.5-.3.8-.4c.3-.1.6-.1.9-.1zM12 8c1.1 0 2.1.2 3 .6c.9.4 1.7 1 2.3 1.7c.6.7 1.1 1.5 1.5 2.4c.4.9.4 1.9.4 3s-.1 2.1-.4 3c-.3.9-.8 1.7-1.4 2.4c-.6.7-1.4 1.3-2.3 1.7c-.9.4-1.9.6-3 .6s-2.1-.2-3-.6c-.9-.4-1.7-1-2.3-1.7c-.6-.7-1.1-1.5-1.4-2.4c-.3-.9-.4-1.9-.4-3s.1-2.1.4-3c.3-.9.8-1.7 1.4-2.4c.6-.7 1.4-1.3 2.3-1.7c.9-.4 1.9-.6 3-.6zM12 12c-.5 0-1 .1-1.4.3c-.4.2-.8.5-1.1.8c-.3.3-.6.7-.8 1.1c-.2.4-.3.9-.3 1.4c0 .5.1 1 .3 1.4c.2.4.5.8.8 1.1c.3.3.7.6 1.1.8c.4.2.9.3 1.4.3c.5 0 1-.1 1.4-.3c.4-.2.8-.5 1.1-.8c.3-.3.6-.7.8-1.1c.2-.4.3-.9.3-1.4c0-.5-.1-1-.3-1.4c-.2-.4-.5-.8-.8-1.1c-.3-.3-.7-.6-1.1-.8c-.4-.2-.9-.3-1.4-.3z" />
      </svg>
    ),
    description: "Cognitive decline risk engines and neural modeling.",
    pattern: (
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" viewBox="0 0 100 100">
        <line x1="10" y1="10" x2="90" y2="90" stroke="currentColor" strokeWidth="1" />
        <line x1="90" y1="10" x2="100" y2="100" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="100" x2="50" y2="50" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
];

// Duplicate domains for infinite scroll effect
const allDomains = [...domains, ...domains, ...domains];

export function DiseaseCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const timer = setTimeout(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent(current + 1);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [api, current]);

  return (
    <div className="w-full">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {allDomains.map((domain, index) => (
            <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/4 pl-4" key={index}>
               <div className="bg-background p-10 hover:bg-primary/5 transition-all duration-500 group relative overflow-hidden h-[300px] border border-foreground/5 rounded-2xl flex flex-col justify-between">
                  {/* Abstract Pattern Layer */}
                  {domain.pattern}
                  
                  {/* Subtle hover glow accent */}
                  <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/[0.02] transition-colors pointer-events-none" />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-6 group-hover:scale-110 transition-transform duration-500 w-fit">
                      {domain.icon}
                    </div>
                    <div>
                        <h3 className="text-xl font-space font-bold mb-4 group-hover:text-primary transition-colors">
                        {domain.name}
                        </h3>
                        <p className="text-sm text-foreground/40 leading-relaxed font-medium">
                        {domain.description}
                        </p>
                    </div>
                  </div>

                  {/* Bottom accent line in Bio-luminescent Violet */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-secondary group-hover:w-full transition-all duration-700 ease-out shadow-[0_0_10px_var(--color-secondary)]" />
               </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};
