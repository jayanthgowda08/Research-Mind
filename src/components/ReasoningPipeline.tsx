"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Cpu, Database, Network, ArrowRight, Play, RefreshCw, CheckCircle, Sparkles } from "lucide-react";

type Stage = "ingest" | "extract" | "embed" | "synthesize";

export default function ReasoningPipeline() {
  const [activeStage, setActiveStage] = useState<Stage>("ingest");
  const [isPlaying, setIsPlaying] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [extractedTokens, setExtractedTokens] = useState<string[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  
  // Scatter points for embedding step
  const [scatterPoints, setScatterPoints] = useState<{x: number, y: number, color: string, active: boolean}[]>([]);

  useEffect(() => {
    // Generate initial scatter plot points
    const colors = ["#5B8CFF", "#7C3AED", "#10B981", "#F59E0B", "#EF4444"];
    const points = Array.from({ length: 22 }).map(() => ({
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      color: colors[Math.floor(Math.random() * colors.length)],
      active: false
    }));
    setScatterPoints(points);
  }, []);

  // Autoplay flow
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (activeStage === "ingest") {
        setActiveStage("extract");
      } else if (activeStage === "extract") {
        setActiveStage("embed");
      } else if (activeStage === "embed") {
        setActiveStage("synthesize");
      } else {
        setIsPlaying(false);
        setActiveStage("ingest"); // loop reset
      }
    }, 6000);

    return () => clearTimeout(timer);
  }, [isPlaying, activeStage]);

  // Stage: Ingest Sim
  const triggerUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setActiveStage("extract");
          }, 600);
          return 100;
        }
        return p + 10;
      });
    }, 150);
  };

  // Stage: Extract Sim
  useEffect(() => {
    if (activeStage !== "extract") {
      setIsExtracting(false);
      setExtractedTokens([]);
      return;
    }

    setIsExtracting(true);
    const tokens = [
      "TRANSFORMER", "REINFORCEMENT", "REASONING", "COGNITIVE", 
      "SEMANTIC", "EMBEDDING", "VECTOR", "GRAPH", "HYPOTHESIS",
      "SYNTHESIS", "CITATION", "ATTENTION", "PARAMETERS", "DATASET"
    ];
    
    let cur = 0;
    const interval = setInterval(() => {
      if (cur < tokens.length) {
        setExtractedTokens(prev => [...prev, tokens[cur]]);
        cur++;
      } else {
        clearInterval(interval);
      }
    }, 250);

    return () => clearInterval(interval);
  }, [activeStage]);

  // Stage: Embed Sim (drifting/shuffling coordinate points)
  useEffect(() => {
    if (activeStage !== "embed") return;
    
    const interval = setInterval(() => {
      setScatterPoints(prev =>
        prev.map(pt => ({
          ...pt,
          x: Math.max(5, Math.min(95, pt.x + (Math.random() - 0.5) * 8)),
          y: Math.max(5, Math.min(95, pt.y + (Math.random() - 0.5) * 8)),
          active: Math.random() > 0.6
        }))
      );
    }, 400);

    return () => clearInterval(interval);
  }, [activeStage]);

  const stages = [
    { id: "ingest", name: "1. Ingest Paper", icon: Upload },
    { id: "extract", name: "2. Extract Knowledge", icon: Cpu },
    { id: "embed", name: "3. Embed Vectors", icon: Database },
    { id: "synthesize", name: "4. Synthesize Insights", icon: Network },
  ];

  return (
    <section id="pipeline-section" className="relative min-h-screen py-24 px-4 bg-background/90 border-t border-white/10 flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl text-center mb-16">
        <span className="text-xs font-semibold tracking-widest text-[#5B8CFF] font-mono uppercase block mb-2">
          THE ENGINE IN MOTION
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          Cognitive Reasoning Pipeline
        </h2>
        <p className="text-muted max-w-xl mx-auto text-sm leading-relaxed">
          Watch research transform into semantic nodes. Click any pipeline stage to manually trigger its subprocess, or execute the autoplay engine.
        </p>

        {/* Autoplay controllers */}
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-200"
          >
            <Play className={`w-3.5 h-3.5 text-primary ${isPlaying ? "animate-ping" : ""}`} />
            {isPlaying ? "PAUSE PIPELINE" : "AUTOPLAY ENGINE"}
          </button>
          <button
            onClick={() => {
              setActiveStage("ingest");
              setIsPlaying(false);
              setUploadProgress(0);
              setExtractedTokens([]);
            }}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-muted hover:text-white transition-colors"
            title="Reset Pipeline"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Board Container */}
      <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Side: Stage Selectors */}
        <div className="w-full lg:w-1/3 flex flex-col gap-3">
          {stages.map((stage) => {
            const Icon = stage.icon;
            const isActive = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => {
                  setActiveStage(stage.id as Stage);
                  setIsPlaying(false);
                }}
                className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary/5 text-white glow-primary"
                    : "border-white/5 bg-[#161B22]/20 text-muted hover:bg-[#161B22]/50 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg border transition-colors ${
                    isActive ? "border-primary/30 bg-primary/10 text-primary" : "border-white/10 bg-white/5"
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold tracking-wide">{stage.name}</span>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? "translate-x-1 text-primary" : "opacity-0"}`} />
              </button>
            );
          })}
        </div>

        {/* Right Side: Immersive Live Graphic Simulation */}
        <div className="flex-1 min-h-[400px] rounded-2xl border border-white/5 bg-[#161B22]/20 backdrop-blur-sm p-8 flex flex-col justify-between relative overflow-hidden shadow-[inset_0_4px_30px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 right-0 p-3 text-[10px] font-mono text-muted/50 uppercase select-none tracking-widest">
            SIMULATION // STAGE_{activeStage.toUpperCase()}
          </div>

          <div className="flex-1 flex items-center justify-center relative w-full h-full">
            <AnimatePresence mode="wait">
              {/* STAGE 1: INGEST */}
              {activeStage === "ingest" && (
                <motion.div
                  key="ingest"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center max-w-sm text-center"
                >
                  <div className="relative w-20 h-24 border border-white/10 rounded-lg bg-background flex flex-col items-center justify-center mb-6 shadow-2xl group overflow-hidden">
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 bg-primary/20"
                      animate={{ height: `${uploadProgress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                    <FileText className="w-8 h-8 text-primary z-10 animate-bounce" />
                    {isUploading && (
                      <span className="absolute z-10 text-[10px] font-mono text-white tracking-widest bottom-2">
                        {uploadProgress}%
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Ingest Research PDF</h3>
                  <p className="text-xs text-muted leading-relaxed mb-6">
                    Click below to drag a research manuscript into our ingestion chamber to convert abstract data into structural tokens.
                  </p>
                  <button
                    disabled={isUploading}
                    onClick={triggerUpload}
                    className="w-full py-2.5 rounded-lg border border-primary/30 bg-primary/10 text-primary text-xs font-semibold hover:bg-primary hover:text-background transition-all duration-300 flex items-center justify-center gap-1.5"
                  >
                    {isUploading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Ingesting Manuscript...
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" /> Use Sample Paper (DeepSeek_R1.pdf)
                      </>
                    )}
                  </button>
                </motion.div>
              )}

              {/* STAGE 2: EXTRACT */}
              {activeStage === "extract" && (
                <motion.div
                  key="extract"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-md h-full flex flex-col md:flex-row items-center gap-6"
                >
                  {/* Mock Paper */}
                  <div className="flex-1 w-full border border-white/10 rounded-xl bg-background/80 p-4 h-64 overflow-hidden relative shadow-2xl">
                    <div className="w-12 h-2 rounded bg-white/20 mb-3" />
                    <div className="space-y-2">
                      <div className="h-3 rounded bg-primary/20 w-full relative overflow-hidden">
                        <motion.div className="absolute inset-0 bg-primary/40" animate={{ x: ["-100%", "100%"] }} transition={{ duration: 2, repeat: Infinity }} />
                      </div>
                      <div className="h-3 rounded bg-white/5 w-5/6" />
                      <div className="h-3 rounded bg-[#7C3AED]/20 w-full relative overflow-hidden">
                        <motion.div className="absolute inset-0 bg-accent/40" animate={{ x: ["-100%", "100%"] }} transition={{ duration: 2, delay: 0.5, repeat: Infinity }} />
                      </div>
                      <div className="h-3 rounded bg-white/5 w-4/5" />
                      <div className="h-3 rounded bg-white/5 w-full" />
                      <div className="h-3 rounded bg-white/5 w-3/4" />
                    </div>
                  </div>

                  {/* Flow Particles indicator */}
                  <div className="hidden md:flex flex-col items-center">
                    <motion.div
                      animate={{ x: [0, 15, 0], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5 text-primary" />
                    </motion.div>
                  </div>

                  {/* Synthesized Token Chamber */}
                  <div className="flex-1 w-full border border-white/10 rounded-xl bg-background p-4 h-64 overflow-y-auto font-mono text-[10px] space-y-1">
                    <span className="text-[#EF4444] text-[9px] uppercase tracking-wider block mb-2">// TOKENS STREAMING</span>
                    {extractedTokens.map((t, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex justify-between border-b border-white/5 py-1 text-primary"
                      >
                        <span>&gt; {t}</span>
                        <span className="text-success">[EXTRACTED]</span>
                      </motion.div>
                    ))}
                    {isExtracting && (
                      <motion.div
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="text-muted"
                      >
                        _ Reading next sentence
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STAGE 3: EMBED */}
              {activeStage === "embed" && (
                <motion.div
                  key="embed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col md:flex-row items-center gap-6"
                >
                  {/* The Vector Grid Plot */}
                  <div className="flex-1 w-full h-64 border border-white/10 rounded-xl bg-background relative overflow-hidden shadow-2xl flex items-center justify-center">
                    {/* Crosshair grids */}
                    <div className="absolute inset-0 border-b border-t border-white/5 flex flex-col justify-between" />
                    <div className="absolute inset-0 border-l border-r border-white/5 flex justify-between" />

                    {scatterPoints.map((pt, idx) => (
                      <motion.div
                        key={idx}
                        className="absolute w-2 h-2 rounded-full cursor-pointer"
                        style={{
                          left: `${pt.x}%`,
                          top: `${pt.y}%`,
                          backgroundColor: pt.color,
                          boxShadow: pt.active ? `0 0 10px ${pt.color}` : "none",
                        }}
                        animate={{
                          scale: pt.active ? 1.5 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </div>

                  {/* Calculations readout */}
                  <div className="w-full md:w-56 h-64 border border-white/10 rounded-xl bg-background p-4 flex flex-col justify-between font-mono text-[9px] text-muted overflow-hidden">
                    <div>
                      <span className="text-accent text-[9px] uppercase tracking-wider block mb-2">// COGNITIVE VECTORS</span>
                      <div className="space-y-1.5">
                        <div>DIMENSION: 1,536 (Float32)</div>
                        <div>DISTANCE: Cosine Similarity</div>
                        <div className="text-white bg-white/5 p-1 rounded font-mono text-[8px] leading-tight">
                          [0.1824, -0.9902, 0.4412, 0.0093, 0.1294, -0.6621, 0.9023, 0.3129, -0.0084, 0.2210]
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[#10B981]">
                      <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-ping" />
                      <span>COORDINATES PROJECTED</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STAGE 4: SYNTHESIZE */}
              {activeStage === "synthesize" && (
                <motion.div
                  key="synthesize"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center max-w-sm text-center"
                >
                  <div className="relative w-20 h-20 rounded-full border-2 border-success/30 bg-success/5 flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-success" />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-success/80"
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Cross-Reference Synthesized</h3>
                  <p className="text-xs text-muted leading-relaxed mb-6">
                    Manuscript embeddings compared with 14.8M nodes. 4 new conceptual coordinates mapped. Citations resolved, and hypothesis graph generated.
                  </p>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-success/20 bg-success/5 text-success text-[10px] font-mono">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>LATEST NODE ID: #RM-DEEPSEEK-R1</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Simple step readout */}
          <div className="mt-6 flex justify-between items-center text-xs font-mono border-t border-white/5 pt-4">
            <span className="text-muted">SYSTEM REPORT: READY</span>
            <span className="text-primary font-semibold uppercase">ACTIVE STAGE: {activeStage}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
