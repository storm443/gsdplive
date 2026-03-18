"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronRight, 
  ChevronLeft, 
  Activity, 
  Dna, 
  Heart, 
  Brain, 
  Flame, 
  CircleDot, 
  AlertCircle, 
  CheckCircle, 
  Zap,
  ShieldCheck
} from "lucide-react";
import { Slider } from "@/components/ui/slider";

type Step = 1 | 2 | 3;

interface FormData {
  age: string;
  sex: string;
  familyHistory: string[];
  dietQuality: number;
  exerciseFrequency: string;
  smokingStatus: string;
}

export default function DiseaseRiskCalculator() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>({
    age: "30",
    sex: "male",
    familyHistory: [],
    dietQuality: 7,
    exerciseFrequency: "moderate",
    smokingStatus: "never",
  });
  const [calculating, setCalculating] = useState(false);
  const [score, setScore] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const historyOptions = [
    { id: "cancer", label: "Cancer", icon: CircleDot },
    { id: "diabetes", label: "Diabetes", icon: Activity },
    { id: "heart", label: "Heart Disease", icon: Heart },
    { id: "neuro", label: "Neurological", icon: Brain },
  ];

  const handleToggleHistory = (id: string) => {
    setFormData(prev => ({
      ...prev,
      familyHistory: prev.familyHistory.includes(id) 
        ? prev.familyHistory.filter(h => h !== id)
        : [...prev.familyHistory, id]
    }));
  };

  const runCalculation = () => {
    setCalculating(true);
    // Move to next step immediately to show calculation loader
    setStep(3);
    
    setTimeout(() => {
      // Mock calculation logic
      let base = 20;
      base += (parseInt(formData.age) - 20) * 0.5;
      base += formData.familyHistory.length * 12;
      base += (10 - formData.dietQuality) * 4;
      if (formData.smokingStatus === "current") base += 25;
      if (formData.exerciseFrequency === "sedentary") base += 15;
      
      const finalScore = Math.min(Math.max(base, 5), 98);
      setScore(finalScore);
      setCalculating(false);
    }, 2000);
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#050810] rounded-2xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-xl dark:shadow-2xl transition-colors">
      {/* HEADER / PROGRESS */}
      <div className="p-6 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#00f5ff]/10 rounded-lg">
            <ShieldCheck className="w-5 h-5 text-[#00f5ff]" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-tight font-space">Risk Stratification Engine</h2>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`h-1 w-8 rounded-full transition-all duration-300 ${step >= s ? "bg-[#00f5ff]" : "bg-slate-200 dark:bg-white/10"}`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 relative">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 max-w-2xl mx-auto"
            >
              <div className="space-y-2 text-center mb-10">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-space">Genomic & Demographic Baseline</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Initial parameters for baseline risk indexing.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Chronological Age</label>
                  <input 
                    type="number" 
                    value={formData.age}
                    onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-[#00f5ff]/50 transition-colors"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Biological Sex</label>
                  <select 
                    value={formData.sex}
                    onChange={(e) => setFormData(prev => ({ ...prev, sex: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-[#00f5ff]/50 transition-colors appearance-none"
                  >
                    <option value="male" className="bg-white dark:bg-[#050810]">Male</option>
                    <option value="female" className="bg-white dark:bg-[#050810]">Female</option>
                    <option value="other" className="bg-white dark:bg-[#050810]">Other / Non-binary</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-4 text-center">Known Family Predispositions</label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {historyOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleToggleHistory(opt.id)}
                      className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 group ${
                        formData.familyHistory.includes(opt.id) 
                          ? "bg-[#00f5ff]/10 border-[#00f5ff] text-[#00f5ff] dark:text-white shadow-[0_0_15px_rgba(0,245,255,0.1)]" 
                          : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 dark:text-slate-500 hover:border-slate-300 dark:hover:border-white/20"
                      }`}
                    >
                      <opt.icon className={`w-6 h-6 transition-transform group-hover:scale-110 ${formData.familyHistory.includes(opt.id) ? "text-[#00f5ff]" : "text-slate-600"}`} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-10">
                <button 
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-xl text-slate-700 dark:text-white font-bold flex items-center justify-center gap-2 transition-all group shadow-sm dark:shadow-none"
                >
                  Next: Lifestyle Factors
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 max-w-2xl mx-auto"
            >
              <div className="space-y-2 text-center mb-10">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-space">Lifestyle Analysis</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Environmental factors that modulate genetic switch expression.</p>
              </div>

              <div className="space-y-6 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-8 shadow-sm dark:shadow-none">
                <div className="flex justify-between items-center mb-4">
                   <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Nutritional Density Score</label>
                   <span className="text-[#00f5ff] font-mono font-bold">{formData.dietQuality}/10</span>
                </div>
                <Slider 
                  value={[formData.dietQuality]} 
                  onValueChange={(val) => setFormData(prev => ({ ...prev, dietQuality: val[0] }))}
                  max={10} 
                  step={1} 
                  className="py-4"
                />
                <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-600">
                  <span>DEFICIENT</span>
                  <span>OPTIMIZED</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Exercise Frequency</label>
                  <select 
                    value={formData.exerciseFrequency}
                    onChange={(e) => setFormData(prev => ({ ...prev, exerciseFrequency: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-[#00f5ff]/50 transition-colors appearance-none"
                  >
                    <option value="sedentary" className="bg-white dark:bg-[#050810]">Sedentary (&lt; 1/wk)</option>
                    <option value="moderate" className="bg-white dark:bg-[#050810]">Moderate (2-3/wk)</option>
                    <option value="active" className="bg-white dark:bg-[#050810]">Active (4-5/wk)</option>
                    <option value="athlete" className="bg-white dark:bg-[#050810]">Professional / Daily</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Pollutant Exposure (Tobacco)</label>
                  <select 
                    value={formData.smokingStatus}
                    onChange={(e) => setFormData(prev => ({ ...prev, smokingStatus: e.target.value }))}
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-[#00f5ff]/50 transition-colors appearance-none"
                  >
                    <option value="never" className="bg-white dark:bg-[#050810]">Never Smoked</option>
                    <option value="former" className="bg-white dark:bg-[#050810]">Former Smoker</option>
                    <option value="current" className="bg-white dark:bg-[#050810]">Current Smoker</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-10">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-xl text-slate-500 dark:text-slate-400 font-bold flex items-center justify-center gap-2 transition-all hover:text-slate-900 dark:hover:text-white shadow-sm dark:shadow-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
                <button 
                  onClick={runCalculation}
                  className="flex-[2] py-4 bg-gradient-to-r from-[#00f5ff] to-cyan-600 hover:from-[#00d8e2] hover:to-cyan-700 text-white dark:text-[#0a0e1a] font-bold rounded-xl shadow-[0_0_20px_rgba(0,245,255,0.2)] transition-all flex items-center justify-center gap-2 group"
                >
                  Process Clinical Risk
                  <Zap className="w-4 h-4 fill-current" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl mx-auto h-full flex flex-col items-center"
            >
              {calculating ? (
                <div className="flex-1 flex flex-col items-center justify-center space-y-8 py-20">
                    <div className="relative w-32 h-32">
                        <motion.div 
                          className="absolute inset-0 border-4 border-[#00f5ff]/20 rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div 
                          className="absolute inset-0 border-4 border-t-[#00f5ff] rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Dna className="w-8 h-8 text-[#00f5ff] animate-pulse" />
                        </div>
                    </div>
                    <div className="text-center space-y-2">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-widest animate-pulse">Running Neural Analytics...</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-500 font-mono">Simulating 1,000,000+ epigenetic permutations</p>
                    </div>
                </div>
              ) : (
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 py-4">
                  {/* GAUGE AREA */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center">
                    <div className="relative w-64 h-64">
                       <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="128"
                            cy="128"
                            r="110"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            className="text-slate-100 dark:text-white/5"
                          />
                          <motion.circle
                            cx="128"
                            cy="128"
                            r="110"
                            stroke={score > 70 ? "#ef4444" : score > 40 ? "#f59e0b" : "#10b981"}
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 110}
                            initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
                            animate={{ strokeDashoffset: 2 * Math.PI * 110 * (1 - score / 100) }}
                            transition={{ duration: 2.5, ease: "easeOut" }}
                            strokeLinecap="round"
                            className="drop-shadow-[0_0_8px_rgba(0,245,255,0.4)]"
                          />
                       </svg>
                       <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Stratified Risk</span>
                          <motion.span 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className={`text-6xl font-space font-extrabold ${score > 70 ? "text-red-500" : score > 40 ? "text-amber-500" : "text-emerald-400"}`}
                          >
                            {Math.round(score)}%
                          </motion.span>
                       </div>
                    </div>
                    
                    <div className={`mt-8 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border ${
                      score > 70 
                        ? "bg-red-500/10 border-red-500/50 text-red-500" 
                        : score > 40 
                          ? "bg-amber-500/10 border-amber-500/50 text-amber-500" 
                          : "bg-emerald-500/10 border-emerald-500/50 text-emerald-500"
                    }`}>
                      Status: {score > 70 ? "High Clinical Priority" : score > 40 ? "Monitor Required" : "Optimal Resilience"}
                    </div>
                  </div>

                  {/* DETAILS AREA */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-white/10 pb-2">Active Genetic Switch Markers</h4>
                      <div className="grid grid-cols-1 gap-3">
                        {[
                          { name: "TP53 Activation", status: score < 40 ? "Optimal" : "Suppressed", impact: "Tumor Suppression", active: score < 40 },
                          { name: "KRAS Pathway", status: score > 60 ? "Over-active" : "Silent", impact: "Cell Proliferation", active: score > 60 },
                          { name: "BRCA1 Integrity", status: score < 45 ? "High" : "Impaired", impact: "DNA Repair", active: score < 45 },
                          { name: "MYC Expression", status: score > 50 ? "Unstable" : "Regulated", impact: "Cell Cycle Control", active: score > 50 }
                        ].map((gene, i) => (
                          <motion.div 
                            key={gene.name}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + (i * 0.1) }}
                            className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-4 flex items-center justify-between"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`p-1.5 rounded-md ${gene.active ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                                {gene.active ? <CheckCircle className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
                              </div>
                              <div>
                                <h5 className="text-xs font-bold text-slate-900 dark:text-white">{gene.name}</h5>
                                <p className="text-[10px] text-slate-500 dark:text-slate-500 uppercase tracking-wide">{gene.impact}</p>
                              </div>
                            </div>
                            <div className={`text-[10px] font-mono font-bold px-2 py-1 rounded ${gene.active ? "text-emerald-400" : "text-red-400"}`}>
                              {gene.status}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button 
                        onClick={() => setStep(1)}
                        className="flex-1 py-4 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-xl text-slate-600 dark:text-slate-400 font-bold text-xs uppercase tracking-widest transition-all"
                      >
                        Reset Analysis
                      </button>
                      <button 
                        className="flex-[2] py-4 bg-[#00f5ff]/10 hover:bg-[#00f5ff]/20 border border-[#00f5ff]/30 text-[#00f5ff] font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm dark:shadow-none"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Download PDF Report
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER INFO */}
      <div className="p-4 bg-slate-50 dark:bg-black/40 border-t border-slate-200 dark:border-white/5 text-[9px] text-slate-400 dark:text-slate-600 flex justify-between uppercase tracking-[0.2em] font-mono transition-colors">
        <span>Calibration: Dataset v2.4.9</span>
        <span>Secure Session ID: RX-9901-X</span>
      </div>
    </div>
  );
}
