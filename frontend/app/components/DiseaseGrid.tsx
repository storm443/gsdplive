"use client";

import React from "react";
import { DiseaseCarousel } from "@/components/ui/disease-carousel";

export default function DiseaseGrid() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <DiseaseCarousel />
      </div>
    </section>
  );
}
