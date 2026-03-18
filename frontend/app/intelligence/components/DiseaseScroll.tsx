"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { DISEASE_MODELS } from "../data/intelligence-engine";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function DiseaseScroll() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const intervalId = setTimeout(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent(current + 1);
      }
    }, 2500); // 2.5s interval for better readability

    return () => clearTimeout(intervalId);
  }, [api, current]);

  return (
    <section className="w-full py-12">
        <div className="flex flex-col gap-8">
            <div>
                <h2 className="text-2xl font-space font-bold text-foreground mb-2">Disease AI Model Suite</h2>
                <p className="text-foreground/60 max-w-2xl">
                Comprehensive catalog of validated predictive models across key therapeutic areas.
                </p>
            </div>
            
            <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="w-full">
            <CarouselContent>
                {DISEASE_MODELS.concat(DISEASE_MODELS).map((model, index) => (
                <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4" key={`${model.name}-${index}`}>
                    <TooltipProvider>
                    <Tooltip delayDuration={200}>
                        <TooltipTrigger asChild>
                            <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] h-full">
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start mb-3">
                                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider text-muted-foreground border-border group-hover:text-primary group-hover:border-primary/30 transition-colors">
                                        {model.category}
                                    </Badge>
                                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wide">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        Active
                                    </div>
                                    </div>
                                    <CardTitle className="text-lg font-space font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                                        {model.name}
                                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                                    </CardTitle>
                                    <div className="text-sm font-medium text-foreground/60 pt-1 line-clamp-2">
                                        {model.description}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-auto">
                                        <CheckCircle className="w-3.5 h-3.5" />
                                        <span>Preventative Modeling Available</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </TooltipTrigger>
                        <TooltipContent className="bg-popover text-popover-foreground border-border p-3 shadow-xl max-w-xs z-50">
                            <p className="text-xs font-medium">
                                Each intelligence engine is trained on multimodal genomic and clinical datasets.
                            </p>
                        </TooltipContent>
                    </Tooltip>
                    </TooltipProvider>
                </CarouselItem>
                ))}
            </CarouselContent>
            </Carousel>
        </div>
    </section>
  );
};
