"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Cpu, Activity, Disc } from "lucide-react";

export default function Navbar() {
  const [nodeCount, setNodeCount] = useState(14892104);
  const [systemLoad, setSystemLoad] = useState(12);

  // Real-time ticking effect to feel alive
  useEffect(() => {
    const nodeInterval = setInterval(() => {
      setNodeCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 3000);

    const loadInterval = setInterval(() => {
      setSystemLoad((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const next = prev + delta;
        return Math.max(5, Math.min(25, next));
      });
    }, 5000);

    return () => {
      clearInterval(nodeInterval);
      clearInterval(loadInterval);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 pointer-events-none"
    >
      <div className="w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-xl border border-white/10 bg-surface/75 backdrop-blur-md shadow-[0_4px_35px_rgba(0,0,0,0.3)] pointer-events-auto">
        {/* Logo and Lab Identity */}
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg border border-primary/20 bg-primary/5 overflow-hidden">
              <Disc className="w-4 h-4 text-primary animate-spin-slow group-hover:text-accent transition-colors duration-300" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-bold tracking-tight text-lg bg-gradient-to-r from-[#F8FAFC] to-[#94A3B8] bg-clip-text text-transparent group-hover:from-white group-hover:to-primary transition-all duration-300">
              ResearchMind
            </span>
          </a>

          {/* Real-time System Load / Node Count (Laboratory Feel) */}
          <div className="hidden lg:flex items-center gap-4 pl-6 border-l border-white/5 text-[11px] font-mono text-muted">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-primary" />
              <span>NODES INDEXED:</span>
              <span className="text-primary tabular-nums font-semibold">
                {nodeCount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-success" />
              <span>SYSTEM LOAD:</span>
              <span className="text-success tabular-nums font-semibold">
                {systemLoad}%
              </span>
            </div>
          </div>
        </div>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
          <a
            href="#galaxy-section"
            className="hover:text-[#F8FAFC] transition-colors duration-200"
          >
            Explore Galaxy
          </a>
          <a
            href="#pipeline-section"
            className="hover:text-[#F8FAFC] transition-colors duration-200"
          >
            Reasoning Engine
          </a>
          <a
            href="#dashboard-section"
            className="hover:text-[#F8FAFC] transition-colors duration-200"
          >
            Virtual Lab
          </a>
          <a
            href="#pricing-section"
            className="hover:text-[#F8FAFC] transition-colors duration-200"
          >
            Pricing
          </a>
          <a
            href="#faq-section"
            className="hover:text-[#F8FAFC] transition-colors duration-200"
          >
            FAQ
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-muted hover:text-[#F8FAFC] hover:bg-white/5 transition-all duration-200"
            title="GitHub Repository"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="#auth"
            className="hidden sm:inline-block text-sm font-medium text-muted hover:text-[#F8FAFC] transition-colors duration-200"
          >
            Sign In
          </a>
          <motion.a
            href="#dashboard-section"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative px-4 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase overflow-hidden border border-primary/30 bg-primary/10 text-primary hover:text-white transition-colors duration-300"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              Initialize Lab
            </span>
            <motion.div
              className="absolute inset-0 bg-primary opacity-0 hover:opacity-100"
              initial={false}
              transition={{ duration: 0.3 }}
              style={{
                background: "linear-gradient(135deg, #5B8CFF 0%, #7C3AED 100%)",
              }}
              whileHover={{ opacity: 1 }}
            />
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
