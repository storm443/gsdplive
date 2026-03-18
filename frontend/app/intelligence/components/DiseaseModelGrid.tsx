
"use client";

import React from "react";
import { DISEASE_MODELS } from "../data/intelligence-engine";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function DiseaseModelGrid() {
  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-space font-bold text-foreground mb-2">Disease AI Model Suite</h2>
        <p className="text-foreground/60 max-w-2xl">
          Comprehensive catalog of validated predictive models across key therapeutic areas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DISEASE_MODELS.map((model, idx) => (
            <TooltipProvider key={idx}>
                <Tooltip delayDuration={200}>
                    <TooltipTrigger asChild>
                        <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer hover:shadow-[0_0_20px_rgba(6,182,212,0.1)]">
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
                                <CardTitle className="text-xl font-space font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                                    {model.name}
                                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                                </CardTitle>
                                <div className="text-sm font-medium text-foreground/60 pt-1">
                                    {model.description}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-2">
                                    <CheckCircle className="w-3.5 h-3.5" />
                                    <span>Preventative Modeling Available</span>
                                </div>
                            </CardContent>
                        </Card>
                    </TooltipTrigger>
                    <TooltipContent className="bg-popover text-popover-foreground border-border p-3 shadow-xl max-w-xs">
                        <p className="text-xs font-medium">
                            Each intelligence engine is trained on multimodal genomic and clinical datasets.
                        </p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        ))}
      </div>
    </section>
  );
}
