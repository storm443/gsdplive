"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dna, Activity, ShieldCheck, Zap, Info, ChevronRight, AlertCircle, CheckCircle, Box } from "lucide-react";

interface GeneSwitch {
  id: string;
  name: string;
  disease: string;
  description: string;
  preventions: string;
  initialState: boolean;
  pdbId: string;
}

const geneSwitches: GeneSwitch[] = [
  {
    id: "tp53",
    name: "TP53",
    disease: "Multiple Cancers (Li-Fraumeni Syndrome)",
    description: "Known as the 'Guardian of the Genome', TP53 encodes a protein that regulates the cell cycle and functions as a tumor suppressor.",
    preventions: "Activating or maintaining TP53 function ensures damaged cells undergo repair or apoptosis, preventing tumor formation.",
    initialState: true,
    pdbId: "1TUP"
  },
  {
    id: "brca1",
    name: "BRCA1",
    disease: "Breast and Ovarian Cancer",
    description: "BRCA1 is critical for DNA repair. It works with other proteins to fix breaks in DNA that can lead to cancer.",
    preventions: "Optimizing BRCA1 expression enhances the cell's ability to maintain genomic stability against environmental stressors.",
    initialState: true,
    pdbId: "1JNX"
  },
  {
    id: "hif1a",
    name: "HIF1A",
    disease: "Hypoxia-related Disorders & Solid Tumors",
    description: "HIF1A regulates the body's response to low oxygen levels. While essential, its over-activation can fuel tumor growth.",
    preventions: "Modulating HIF1A prevents excessive angiogenesis (blood vessel growth) that tumors use to thrive.",
    initialState: false,
    pdbId: "1L8B"
  },
  {
    id: "myc",
    name: "MYC",
    disease: "Lymphoma and various Carcinomas",
    description: "MYC is a proto-oncogene that plays a role in cell cycle progression and apoptosis. Deregulation is common in many cancers.",
    preventions: "Switching 'Off' MYC over-expression halts uncontrolled cell proliferation in pre-cancerous tissues.",
    initialState: false,
    pdbId: "1NKP"
  },
  {
    id: "kras",
    name: "KRAS",
    disease: "Pancreatic, Colon, and Lung Cancers",
    description: "KRAS acts as an on/off switch in cell signaling. Mutations keep it 'On', leading to continuous growth signals.",
    preventions: "Inhibiting mutated KRAS pathways 'resets' the signaling balance, preventing aggressive metastatic spread.",
    initialState: false,
    pdbId: "4OBE"
  },
  {
    id: "vegf",
    name: "VEGF",
    disease: "Macular Degeneration & Diabetic Retinopathy",
    description: "VEGF stimulates the formation of blood vessels. Over-expression leads to leaky vessels in the eye and tumor nutrient supply.",
    preventions: "Controlling VEGF production prevents abnormal vessel growth, preserving vision and limiting tumor expansion.",
    initialState: true,
    pdbId: "1VPF"
  }
];

interface GeneSwitchExplorerProps {
  onView3D?: (pdbId: string) => void;
}

export default function GeneSwitchExplorer({ onView3D }: GeneSwitchExplorerProps) {
  const [selectedGene, setSelectedGene] = useState<GeneSwitch | null>(null);
  const [activeStates, setActiveStates] = useState<Record<string, boolean>>(
    geneSwitches.reduce((acc, gene) => ({ ...acc, [gene.id]: gene.initialState }), {})
  );

  const toggleGene = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveStates(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-[600px] animate-in fade-in duration-700">
      {/* List of Gene Switches */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {geneSwitches.map((gene) => {
          const isActive = activeStates[gene.id];
          const isSelected = selectedGene?.id === gene.id;
          
          return (
            <motion.div
              key={gene.id}
              onClick={() => setSelectedGene(gene)}
              whileHover={{ y: -4 }}
              className={`
                relative p-5 rounded-2xl border cursor-pointer transition-all duration-300
                ${isSelected 
                  ? "bg-white dark:bg-white/10 border-[#00f5ff] shadow-[0_0_20px_rgba(0,245,255,0.15)]" 
                  : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20"}
              `}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg ${isActive ? "bg-[#00f5ff]/10" : "bg-slate-200 dark:bg-slate-800"}`}>
                  <Dna className={`w-5 h-5 ${isActive ? "text-[#00f5ff]" : "text-slate-400 dark:text-slate-500"}`} />
                </div>
                <div 
                  onClick={(e) => toggleGene(gene.id, e)}
                  className={`
                    w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center
                    ${isActive ? "bg-[#00f5ff]" : "bg-slate-300 dark:bg-slate-700"}
                  `}
                >
                  <motion.div 
                    animate={{ x: isActive ? 24 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-4 h-4 bg-white rounded-full shadow-sm"
                  />
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{gene.name}</h3>
              <p className="text-xs text-[#00f5ff] font-mono uppercase tracking-widest mb-3">
                {isActive ? "Status: Active" : "Status: Latent"}
              </p>
              
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[10px] font-medium uppercase tracking-wider">
                <AlertCircle className="w-3 h-3" />
                Linked to {gene.id === 'tp53' ? 'Genomic Stability' : 'Pathways'}
              </div>

              {isSelected && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute -right-2 top-1/2 -translate-y-1/2 w-1 h-12 bg-[#00f5ff] rounded-full"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Side Detail Panel */}
      <AnimatePresence mode="wait">
        {selectedGene ? (
          <motion.div
            key={selectedGene.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-full lg:w-[400px] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-xl dark:shadow-none"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
                  <Activity className="w-6 h-6 text-[#00f5ff]" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedGene.name}</h2>
              </div>
              <button 
                onClick={() => setSelectedGene(null)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              </button>
            </div>

            <div className="space-y-6">
              <section>
                <h4 className="text-[10px] font-bold text-[#00f5ff] uppercase tracking-[0.2em] mb-3">Disease Link</h4>
                <div className="p-4 bg-red-50 dark:bg-[#ef4444]/10 border border-red-200 dark:border-[#ef4444]/20 rounded-2xl text-red-900 dark:text-white text-sm">
                  {selectedGene.disease}
                </div>
              </section>

              <section>
                <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Current Activation State</h4>
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <Zap className={`w-4 h-4 ${activeStates[selectedGene.id] ? "text-amber-500" : "text-slate-400 dark:text-slate-600"}`} />
                    <span className="text-sm text-slate-700 dark:text-white font-medium">
                      {activeStates[selectedGene.id] ? "Gene Expressing" : "Gene Suppressed"}
                    </span>
                  </div>
                  <button 
                    onClick={() => toggleGene(selectedGene.id)}
                    className={`
                      px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all
                      ${activeStates[selectedGene.id] 
                        ? "bg-amber-400/20 text-amber-400 border border-amber-400/30" 
                        : "bg-[#00f5ff]/20 text-[#00f5ff] border border-[#00f5ff]/30"}
                    `}
                  >
                    {activeStates[selectedGene.id] ? "Suppress" : "Activate"}
                  </button>
                </div>
              </section>

              <section>
                <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Molecular Description</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedGene.description}
                </p>
              </section>

              <section className="bg-gradient-to-br from-[#00f5ff]/10 to-transparent border border-[#00f5ff]/20 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#00f5ff]" />
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Prevention Strategy</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{selectedGene.preventions}"
                </p>
              </section>

              <button
                onClick={() => onView3D?.(selectedGene.pdbId)}
                className="w-full py-4 bg-gradient-to-r from-[#00f5ff] to-cyan-600 hover:from-[#00d8e2] hover:to-cyan-700 text-white dark:text-[#0a0e1a] font-bold rounded-2xl shadow-[0_0_20px_rgba(0,245,255,0.2)] transition-all flex items-center justify-center gap-2 group"
              >
                <div className="bg-white/20 p-1.5 rounded-lg group-hover:scale-110 transition-transform">
                  <Box className="w-4 h-4" />
                </div>
                <span>🔬 View 3D Structure</span>
              </button>

              <div className="pt-2 mt-auto">
                <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-mono">
                  <CheckCircle className="w-3 h-3" />
                  STABLE SIMULATION ENVIRONMENT ACTIVE
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="w-full lg:w-[400px] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm dark:shadow-none">
            <div className="w-16 h-16 bg-slate-50 dark:bg-white/5 rounded-full flex items-center justify-center mb-6">
              <Info className="w-8 h-8 text-slate-400 dark:text-slate-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Select a Gene Switch</h3>
            <p className="text-sm text-slate-400">
              Click on a gene card to explore its molecular pathways and disease prevention mechanisms.
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
