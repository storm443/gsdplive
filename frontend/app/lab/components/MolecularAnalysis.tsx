"use client";

import React, { useEffect, useRef, useState } from "react";
import { Loader2, Box, RotateCcw, Share2, Layers, Search } from "lucide-react";
import { useTheme } from "next-themes";

declare global {
  interface Window {
    $3Dmol: any;
  }
}

interface MolecularAnalysisProps {
  externalPdbId?: string | null;
}

export default function MolecularAnalysis({ externalPdbId }: MolecularAnalysisProps) {
  const { theme, resolvedTheme } = useTheme();
  const viewerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [pdbId, setPdbId] = useState("1BNA"); // Default: DNA Double Helix
  const [style, setStyle] = useState("cartoon");
  const glviewer = useRef<any>(null);

  useEffect(() => {
    if (externalPdbId && externalPdbId !== pdbId) {
      setPdbId(externalPdbId);
      loadStructure(externalPdbId);
    }
  }, [externalPdbId]);

  useEffect(() => {
    // Dynamically load 3Dmol script to ensure it's available
    const script = document.createElement("script");
    script.src = "https://3Dmol.org/build/3Dmol-min.js";
    script.async = true;
    script.onload = () => initViewer();
    script.onerror = () => {
      setLoading(false);
      console.error("Failed to load 3Dmol.js script");
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const initViewer = () => {
    if (!viewerRef.current || !window.$3Dmol) return;

    // Clear existing viewer if any
    viewerRef.current.innerHTML = "";
    
    const bgColor = resolvedTheme === "dark" ? "#050810" : "#f8fafc";
    
    const viewer = window.$3Dmol.createViewer(viewerRef.current, {
      backgroundColor: bgColor,
    });
    glviewer.current = viewer;
    loadStructure(pdbId);
  };

  const loadStructure = (id: string) => {
    if (!glviewer.current) return;
    
    setLoading(true);
    glviewer.current.clear();
    
    window.$3Dmol.download(`pdb:${id}`, glviewer.current, {}, () => {
      applyStyle();
      glviewer.current.zoomTo();
      setLoading(false);
    }, (err: any) => {
      setLoading(false);
      console.error("3Dmol download error:", err);
    });
  };

  const applyStyle = () => {
    if (!glviewer.current) return;
    
    glviewer.current.setStyle({}, { [style]: { color: "spectrum" } });
    glviewer.current.render();
  };

  useEffect(() => {
    if (glviewer.current) {
      const bgColor = resolvedTheme === "dark" ? "#050810" : "#f8fafc";
      glviewer.current.setBackgroundColor(bgColor);
      applyStyle();
    }
  }, [style, resolvedTheme]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadStructure(pdbId);
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#00f5ff]/10 rounded-lg">
            <Box className="w-5 h-5 text-[#00f5ff]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white uppercase tracking-tight">Molecular Analysis</h2>
            <p className="text-xs text-slate-400">Interactive 3D Protein & DNA Visualizer</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              value={pdbId}
              onChange={(e) => setPdbId(e.target.value.toUpperCase())}
              placeholder="PDB ID (e.g. 1BNA)"
              className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#00f5ff]/50 transition-colors"
            />
          </div>
          <button 
            type="submit"
            className="px-4 py-2 bg-[#00f5ff] hover:bg-[#00d8e2] text-white dark:text-[#0a0e1a] font-bold rounded-lg text-sm transition-colors shadow-lg dark:shadow-none"
          >
            Load
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-[500px]">
        {/* Viewer Area */}
        <div className="lg:col-span-3 relative bg-slate-50 dark:bg-[#050810] rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden group shadow-inner dark:shadow-none">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-[#050810]/80 backdrop-blur-sm z-10 text-[#00f5ff]">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin" />
                <span className="text-xs font-mono uppercase tracking-widest">Fetching structural data...</span>
              </div>
            </div>
          )}
          
          <div ref={viewerRef} className="w-full h-full min-h-[500px]" />
          
          {/* Controls overlay */}
          <div className="absolute bottom-6 left-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              onClick={() => glviewer.current?.zoomTo()}
              className="p-2 bg-slate-200/50 dark:bg-white/10 hover:bg-slate-300/50 dark:hover:bg-white/20 backdrop-blur-md rounded-lg text-slate-700 dark:text-white transition-colors border border-slate-300 dark:border-white/10"
              title="Recenter"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button 
              className="p-2 bg-slate-200/50 dark:bg-white/10 hover:bg-slate-300/50 dark:hover:bg-white/20 backdrop-blur-md rounded-lg text-slate-700 dark:text-white transition-colors border border-slate-300 dark:border-white/10"
              title="Share View"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute top-6 right-6">
            <div className="px-3 py-1 bg-white/40 dark:bg-black/40 backdrop-blur-md rounded-full border border-slate-200 dark:border-white/10 text-[10px] text-[#00f5ff] font-mono shadow-sm">
              RENDER ENGINE: WebGL 2.0
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5 space-y-4 shadow-sm dark:shadow-none">
             <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Layers className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Representation</span>
             </div>
             
             <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'cartoon', label: 'Cartoon' },
                  { id: 'stick', label: 'Stick' },
                  { id: 'sphere', label: 'Sphere' },
                  { id: 'line', label: 'Line' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setStyle(m.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-medium text-left transition-all ${
                      style === m.id 
                        ? "bg-[#00f5ff]/20 text-[#00f5ff] border border-[#00f5ff]/30" 
                        : "bg-white dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-100 dark:border-transparent shadow-sm dark:shadow-none"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
             </div>
          </div>

          <div className="bg-gradient-to-br from-[#00f5ff]/10 to-transparent border border-[#00f5ff]/20 rounded-2xl p-5">
            <h4 className="text-xs font-bold text-[#00f5ff] mb-2 uppercase">Quick Info: {pdbId}</h4>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              PDB structures provide 3D atomic coordinates of biological macromolecules. Use the viewer to explore ligand binding sites and secondary structures.
            </p>
            <div className="flex justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500">
              <span>RESOLUTION</span>
              <span className="text-slate-700 dark:text-slate-300">2.1 Å</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
