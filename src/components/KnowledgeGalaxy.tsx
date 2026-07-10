"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Database, User, Box, Code, Sparkles, X, Network, Share2, BookOpen, Orbit } from "lucide-react";

interface Node3D {
  id: string;
  title: string;
  type: "paper" | "author" | "dataset" | "model" | "method";
  // 3D coordinates relative to center (radius = 200)
  x: number;
  y: number;
  z: number;
  connections: string[];
  author?: string;
  year?: string;
  summary: string;
  impact?: string;
  
  // Projected 2D coordinates for hover detection
  px?: number;
  py?: number;
  pSize?: number;
}

const mockNodes3D: Node3D[] = [
  {
    id: "attention",
    title: "Attention Is All You Need",
    type: "paper",
    x: 0,
    y: -120,
    z: 50,
    connections: ["transformer", "vaswani", "wikipedia", "self-attention"],
    author: "Vaswani et al.",
    year: "2017",
    summary: "Introduced the Transformer architecture, replacing recurrent layers entirely with self-attention mechanisms. Founded modern LLM progress.",
    impact: "94,000+ Citations // Core LLM Foundation"
  },
  {
    id: "transformer",
    title: "Transformer Architecture",
    type: "model",
    x: -120,
    y: -40,
    z: -80,
    connections: ["attention", "llama3", "deepseek-r1", "self-attention"],
    summary: "A neural sequence model based solely on attention mechanisms, enabling massive parallelization during training.",
    impact: "Industry Standard Architecture"
  },
  {
    id: "vaswani",
    title: "Ashish Vaswani",
    type: "author",
    x: 120,
    y: -150,
    z: -30,
    connections: ["attention"],
    summary: "Co-author of 'Attention Is All You Need', prominent AI researcher and founder of Essential AI.",
    impact: "Google Brain alumnus"
  },
  {
    id: "self-attention",
    title: "Self-Attention Mechanism",
    type: "method",
    x: -100,
    y: 80,
    z: 110,
    connections: ["attention", "transformer"],
    summary: "Relates different positions of a single sequence in order to compute a representation of the sequence.",
    impact: "O(1) Path Length Complexity"
  },
  {
    id: "wikipedia",
    title: "Wikipedia Text Corpus",
    type: "dataset",
    x: 140,
    y: -20,
    z: 100,
    connections: ["attention", "llama3"],
    summary: "A widely-used text source for pretraining language models, providing clean factual articles.",
    impact: "Multi-gigabyte open dataset"
  },
  {
    id: "deepseek-r1",
    title: "DeepSeek-R1: Reasoning via RL",
    type: "paper",
    x: -80,
    y: 130,
    z: -40,
    connections: ["transformer", "rl", "math-dataset", "llama3"],
    author: "DeepSeek AI",
    year: "2025",
    summary: "Introduced large-scale reinforcement learning to trigger reasoning and thinking behavior, matching OpenAI o1 benchmarks at a fraction of training costs.",
    impact: "SOTA Open Reasoning Model"
  },
  {
    id: "rl",
    title: "Reinforcement Learning (GRPO)",
    type: "method",
    x: 60,
    y: 160,
    z: -120,
    connections: ["deepseek-r1"],
    summary: "Group Relative Policy Optimization, an RL method that optimizes model output against mathematical and coding test verifiers without a separate critic model.",
    impact: "Saves 70% GPU memory during RL"
  },
  {
    id: "llama3",
    title: "Llama 3 Technical Report",
    type: "paper",
    x: 90,
    y: 60,
    z: 120,
    connections: ["transformer", "wikipedia", "deepseek-r1", "common-crawl"],
    author: "Meta AI",
    year: "2024",
    summary: "Documents the training of Llama 3 models up to 405B parameters on over 15 trillion tokens, demonstrating top-tier open performance.",
    impact: "Open Source Frontier Standard"
  },
  {
    id: "common-crawl",
    title: "Common Crawl Dataset",
    type: "dataset",
    x: 170,
    y: 110,
    z: -20,
    connections: ["llama3"],
    summary: "A massive open repository of web crawl data containing petabytes of raw text used as the backbone for pretraining.",
    impact: "15T+ Tokens extracted"
  },
  {
    id: "math-dataset",
    title: "MATH Training Set",
    type: "dataset",
    x: -160,
    y: 100,
    z: 20,
    connections: ["deepseek-r1"],
    summary: "A database of high-school level competition mathematics problems, used to benchmark and train advanced AI reasoning capabilities.",
    impact: "12,500 problems with step-by-step solutions"
  }
];

export default function KnowledgeGalaxy() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<Node3D | null>(null);
  const [hoveredNode, setHoveredNode] = useState<Node3D | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Rotation angles
  const angleX = useRef(0.002);
  const angleY = useRef(0.003);
  
  // Track mouse coordinates for dynamic rotation drag
  const mousePos = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const nodesState = useRef<Node3D[]>(JSON.parse(JSON.stringify(mockNodes3D)));
  
  // Star background points
  const stars = useRef<{ x: number; y: number; z: number }[]>([]);

  useEffect(() => {
    // Generate starfield coordinates (radius = 300)
    stars.current = Array.from({ length: 150 }).map(() => {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 240 + Math.random() * 80;
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi)
      };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 1200;
      canvas.height = 600;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // 3D rotation math helper
    const rotate3D = (node: { x: number; y: number; z: number }, ax: number, ay: number) => {
      // Rotate around X axis
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y1 = node.y * cosX - node.z * sinX;
      const z1 = node.z * cosX + node.y * sinX;

      // Rotate around Y axis
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x2 = node.x * cosY - z1 * sinY;
      const z2 = z1 * cosY + node.x * sinY;

      node.x = x2;
      node.y = y1;
      node.z = z2;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const focalLength = 350;

      // Apply drag deceleration or slow auto-drift
      let curAngleX = angleX.current;
      let curAngleY = angleY.current;

      if (!isDragging.current) {
        // Slow fallback auto-drift
        curAngleX = (mousePos.current.y / centerY) * 0.005;
        curAngleY = (mousePos.current.x / centerX) * 0.005;
        
        // Ensure some minimum movement if mouse idle
        if (Math.abs(curAngleX) < 0.001) curAngleX = 0.001;
        if (Math.abs(curAngleY) < 0.001) curAngleY = 0.001;
      }

      // Rotate background stars
      stars.current.forEach((star) => {
        rotate3D(star, curAngleX, curAngleY);
      });

      // Rotate active nodes
      nodesState.current.forEach((node) => {
        rotate3D(node, curAngleX, curAngleY);
      });

      // Draw faint background stars (without labels, z-indexed)
      stars.current.forEach((star) => {
        const scale = focalLength / (focalLength + star.z);
        const px = centerX + star.x * scale;
        const py = centerY + star.y * scale;

        if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
          const alpha = Math.max(0.1, Math.min(0.6, (star.z + 300) / 600));
          ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, scale * 1.2, 0, 2 * Math.PI);
          ctx.fill();
        }
      });

      // Z-sort nodes for correct depth rendering (background first)
      const sortedNodes = [...nodesState.current].sort((a, b) => b.z - a.z);

      // Draw connection lines
      ctx.lineWidth = 1;
      sortedNodes.forEach((node) => {
        const scale1 = focalLength / (focalLength + node.z);
        const px1 = centerX + node.x * scale1;
        const py1 = centerY + node.y * scale1;

        node.connections.forEach((connId) => {
          const target = nodesState.current.find((n) => n.id === connId);
          if (!target) return;

          const scale2 = focalLength / (focalLength + target.z);
          const px2 = centerX + target.x * scale2;
          const py2 = centerY + target.y * scale2;

          // Connect highlight logic
          const isSelected = selectedNode?.id === node.id || selectedNode?.id === target.id;
          const isHovered = hoveredNode?.id === node.id || hoveredNode?.id === target.id;
          
          let strokeStyle = "rgba(30, 37, 48, 0.4)";
          if (isSelected) {
            strokeStyle = "rgba(124, 58, 237, 0.75)";
          } else if (isHovered) {
            strokeStyle = "rgba(91, 140, 255, 0.6)";
          } else {
            // Fade lines in background
            const avgZ = (node.z + target.z) / 2;
            const alpha = Math.max(0.05, Math.min(0.25, (avgZ + 200) / 400));
            strokeStyle = `rgba(91, 140, 255, ${alpha})`;
          }

          ctx.strokeStyle = strokeStyle;
          ctx.beginPath();
          ctx.moveTo(px1, py1);
          ctx.lineTo(px2, py2);
          ctx.stroke();
        });
      });

      // Draw Nodes
      sortedNodes.forEach((node) => {
        const scale = focalLength / (focalLength + node.z);
        const px = centerX + node.x * scale;
        const py = centerY + node.y * scale;
        const size = Math.max(8, Math.min(28, 14 * scale));

        // Save projected coords to original objects for hover/click mapping
        const originalNode = nodesState.current.find((n) => n.id === node.id);
        if (originalNode) {
          originalNode.px = px;
          originalNode.py = py;
          originalNode.pSize = size;
        }

        const isSelected = selectedNode?.id === node.id;
        const isHovered = hoveredNode?.id === node.id;
        const isConnected = selectedNode ? selectedNode.connections.includes(node.id) || selectedNode.id === node.id : true;

        // Colors mapping based on depth and active states
        let baseColor = "#5B8CFF"; // paper
        if (node.type === "author") baseColor = "#7C3AED";
        if (node.type === "dataset") baseColor = "#10B981";
        if (node.type === "model") baseColor = "#F59E0B";
        if (node.type === "method") baseColor = "#EF4444";

        const depthAlpha = Math.max(0.15, Math.min(1, (node.z + 200) / 400));
        const activeAlpha = isConnected ? 1 : 0.25;
        const alpha = depthAlpha * activeAlpha;

        // Glowing outer halo for active/hovered
        if (isHovered || isSelected) {
          ctx.shadowBlur = isSelected ? 20 : 12;
          ctx.shadowColor = baseColor;
        } else {
          ctx.shadowBlur = 0;
        }

        // Draw node disk
        ctx.fillStyle = isSelected ? baseColor : `rgba(22, 27, 34, ${isConnected ? 0.9 : 0.4})`;
        ctx.strokeStyle = isSelected ? "#F8FAFC" : isHovered ? "#F8FAFC" : `${baseColor}cc`;
        ctx.lineWidth = isSelected ? 2.5 : isHovered ? 2 : 1;

        ctx.beginPath();
        ctx.arc(px, py, size, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        // Reset shadow
        ctx.shadowBlur = 0;

        // Draw small inner core icon indicator
        ctx.fillStyle = isSelected ? "#0F1319" : baseColor;
        ctx.beginPath();
        ctx.arc(px, py, size * 0.4, 0, 2 * Math.PI);
        ctx.fill();

        // Draw labels for foreground nodes or hovered node
        if (node.z > -50 || isHovered || isSelected) {
          ctx.font = `${isHovered || isSelected ? "bold" : "normal"} 10px monospace`;
          ctx.fillStyle = isSelected ? "#F8FAFC" : isHovered ? "#5B8CFF" : `rgba(148, 163, 184, ${alpha})`;
          ctx.textAlign = "center";
          ctx.fillText(node.title, px, py + size + 14);
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [selectedNode, hoveredNode]);

  // Handle clicking a node to display details and simulate AI synthesis typing effect
  const handleNodeClick = (node: Node3D) => {
    setSelectedNode(node);
    setAiAnalysis("");
    setIsTyping(true);
    
    const text = `ResearchMind 3D Synthesis [${node.title}]: Depth mapping coordinates at X: ${node.x.toFixed(0)}, Y: ${node.y.toFixed(0)}, Z: ${node.z.toFixed(0)}. This ${node.type} node forms a critical nexus with ${node.connections.map(c => c.toUpperCase()).join(", ")}. In our local lab directory, it registers a 98.4% relevance coefficient for advanced mathematical optimization models.`;
    
    let currentIdx = 0;
    const speed = 12;
    
    const interval = setInterval(() => {
      if (currentIdx < text.length) {
        setAiAnalysis(text.slice(0, currentIdx + 1));
        currentIdx++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  };

  // Mouse handlers mapping screen clicks to 3D projected nodes
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (isDragging.current) {
      const dx = mx - dragStart.current.x;
      const dy = my - dragStart.current.y;
      
      angleY.current = dx * 0.0002;
      angleX.current = -dy * 0.0002;
    } else {
      // Find hovered node
      let foundHover: Node3D | null = null;
      for (const node of nodesState.current) {
        if (node.px !== undefined && node.py !== undefined && node.pSize !== undefined) {
          const dist = Math.hypot(mx - node.px, my - node.py);
          if (dist <= node.pSize + 4) {
            foundHover = node;
            break;
          }
        }
      }
      setHoveredNode(foundHover);
      
      // Update mouse pointer coords relative to center for parallax hover look
      mousePos.current = {
        x: mx - rect.width / 2,
        y: my - rect.height / 2
      };
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    // Check if we clicked on any node
    let clickedNode: Node3D | null = null;
    for (const node of nodesState.current) {
      if (node.px !== undefined && node.py !== undefined && node.pSize !== undefined) {
        const dist = Math.hypot(mx - node.px, my - node.py);
        if (dist <= node.pSize + 6) {
          clickedNode = node;
          break;
        }
      }
    }

    if (clickedNode) {
      handleNodeClick(clickedNode);
    } else {
      isDragging.current = true;
      dragStart.current = { x: mx, y: my };
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    // Slow down rotation slightly back to baseline
    angleX.current = 0.001;
    angleY.current = 0.002;
  };

  const getNodeIconType = (type: Node3D["type"]) => {
    switch (type) {
      case "paper": return <FileText className="w-3.5 h-3.5" />;
      case "author": return <User className="w-3.5 h-3.5" />;
      case "dataset": return <Database className="w-3.5 h-3.5" />;
      case "model": return <Box className="w-3.5 h-3.5" />;
      case "method": return <Code className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section id="galaxy-section" className="relative min-h-screen py-24 px-4 bg-[#0B0F14] border-t border-white/5 flex flex-col items-center justify-center">
      {/* Title */}
      <div className="w-full max-w-7xl mb-12 text-center md:text-left md:flex justify-between items-end">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#7C3AED] font-mono uppercase block mb-2">
            3D SPATIAL INDEX
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Interactive Knowledge Galaxy
          </h2>
          <p className="text-muted max-w-xl text-sm leading-relaxed">
            Drag the sphere to rotate human knowledge boundaries in 3D coordinate space. Click a node to map connections and stream structural analysis.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex flex-wrap gap-2.5 justify-center font-mono text-[10px] text-muted">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#5B8CFF]/20 bg-[#5B8CFF]/5 text-[#5B8CFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5B8CFF]" /> PAPERS
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#7C3AED]/20 bg-[#7C3AED]/5 text-[#7C3AED]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" /> AUTHORS
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#10B981]/20 bg-[#10B981]/5 text-[#10B981]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> DATASETS
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/5 text-[#F59E0B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" /> MODELS
          </span>
        </div>
      </div>

      {/* Galaxy Frame */}
      <div className="relative w-full max-w-7xl h-[600px] rounded-2xl border border-white/5 bg-[#161B22]/15 backdrop-blur-sm overflow-hidden select-none shadow-[inset_0_4px_35px_rgba(0,0,0,0.65)]">
        {/* Lab Stats */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0F14]/80 border border-white/5 text-[11px] font-mono text-muted">
          <Orbit className="w-3.5 h-3.5 text-primary animate-spin-slow" />
          <span>3D ORBIT SPHERE ENGAGED // DRAG ROTATE INDEX</span>
        </div>

        {/* 3D Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing block"
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />

        {/* Floating Side Panel Overlay */}
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ x: 350, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 350, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="absolute right-4 top-4 bottom-4 w-full max-w-sm z-30 rounded-xl border border-white/10 bg-background/95 backdrop-blur-md p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#7C3AED] uppercase bg-[#7C3AED]/10 px-2 py-0.5 rounded">
                      {selectedNode.type}
                    </span>
                    {selectedNode.year && (
                      <span className="ml-2 text-[10px] font-mono text-muted">
                        Year: {selectedNode.year}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="p-1 rounded-lg text-muted hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                  {selectedNode.title}
                </h3>
                {selectedNode.author && (
                  <p className="text-sm font-semibold text-primary mb-4">
                    {selectedNode.author}
                  </p>
                )}

                <div className="mb-6 pb-6 border-b border-white/5">
                  <span className="text-[10px] font-mono text-muted uppercase block mb-1">COGNITIVE SUMMARY</span>
                  <p className="text-xs text-[#E2E8F0] leading-relaxed">
                    {selectedNode.summary}
                  </p>
                </div>

                {selectedNode.impact && (
                  <div className="mb-6">
                    <span className="text-[10px] font-mono text-muted uppercase block mb-1">IMPACT SCORE</span>
                    <p className="text-xs font-semibold text-[#10B981] font-mono">
                      {selectedNode.impact}
                    </p>
                  </div>
                )}

                {/* AI Reasoning Synthesis Box */}
                <div className="mt-4 p-4 rounded-xl border border-primary/20 bg-primary/5 relative overflow-hidden">
                  <div className="flex items-center gap-1.5 mb-2 text-[#5B8CFF]">
                    <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
                    <span className="text-[10px] font-mono font-bold tracking-wide uppercase">AI Research Co-Pilot</span>
                  </div>
                  <p className="text-[11px] font-mono text-muted leading-normal min-h-[80px]">
                    <span className={isTyping ? "typing-cursor" : ""}>
                      {aiAnalysis || "Initializing reasoning modules..."}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <button
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-primary text-background hover:bg-white transition-all duration-200"
                  onClick={() => {
                    const el = document.getElementById("dashboard-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Load into Workspace
                </button>
                <button className="p-2.5 rounded-lg border border-white/10 hover:bg-white/5 text-muted hover:text-white transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
