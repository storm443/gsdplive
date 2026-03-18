
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { HelpCircle, ShieldCheck, Microscope, FileSearch } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function ExplainabilityPanel() {
  return (
    <section className="space-y-6 bg-secondary/5 p-8 rounded-3xl border border-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-space font-bold text-foreground">Explainability & Trust Layer</h2>
          <p className="text-sm text-foreground/60">
            Transparent breakdown of risk vectors and model auditing.
          </p>
        </div>
        <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground/80">Full Explainability Mode</span>
            <Switch checked={true} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Factor 1 */}
        <Card className="bg-card border-border shadow-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                    Top Contributing Biomarker
                    <Microscope className="w-4 h-4" />
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-lg font-bold font-space text-foreground">HbA1c Variance</div>
                <div className="text-xs text-primary mt-1 flex items-center gap-1">
                    <span>+42% Impact on Score</span>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <HelpCircle className="w-3 h-3 text-muted-foreground cursor-help" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="text-xs max-w-[200px]">Compared to age-adjusted baseline of 5.7%.</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
            </CardContent>
        </Card>

        {/* Factor 2 */}
        <Card className="bg-card border-border shadow-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                    Genetic Switch Loci
                    <Dna className="w-4 h-4" />
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-lg font-bold font-space text-foreground">rs7903146 (TCF7L2)</div>
                <div className="text-xs text-primary mt-1">Enhancer Activation Detected</div>
            </CardContent>
        </Card>

        {/* Factor 3 */}
        <Card className="bg-card border-border shadow-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                    Model Audit Status
                    <ShieldCheck className="w-4 h-4" />
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Bias Check Passed</Badge>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Drift Stable</Badge>
                </div>
                <p className="text-[10px] text-muted-foreground mt-2">
                    Last audit: 2 hours ago by GSDP Governance Node.
                </p>
            </CardContent>
        </Card>
      </div>

        <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
            <FileSearch className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
                <h4 className="text-sm font-bold text-foreground">Use Limitation & Disclaimer</h4>
                <p className="text-xs text-foreground/70 leading-relaxed mt-1">
                    This risk score is probabilistic and intended for research and clinical decision support only. It is not a definitive diagnosis. 
                    All high-risk flags must be validated by standard serological or imaging assays.
                </p>
            </div>
        </div>
    </section>
  );
}

// Icon component helper (lucide-react icons exported directly in file for simplicity or imported)
function Dna(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 15c6.667-6 13.333 0 20-6" />
      <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
      <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
      <path d="M17 6l-2.5-2.5" />
      <path d="M14 8l-1-1" />
      <path d="M7 18l2.5 2.5" />
      <path d="M3.5 14.5l.5.5" />
      <path d="M20 9l.5.5" />
      <path d="M6.5 12.5l1 1" />
      <path d="M16.5 10.5l1 1" />
      <path d="M10 16l1.5 1.5" />
    </svg>
  )
}
