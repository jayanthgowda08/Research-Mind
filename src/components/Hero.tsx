"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, Eye } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-20">
      {/* Background grids and glowing elements */}
      <div className="absolute inset-0 lab-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 lab-dot-grid opacity-40 pointer-events-none" />
      
      {/* Glowing atmospheric circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center">
        {/* Lab Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6 flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium font-mono uppercase tracking-widest backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Lab Version 2.4 // Live Node Network
        </motion.div>

        {/* Immersive Main Title */}
        <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none mb-6">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="block text-[#F8FAFC]"
          >
            Discover Knowledge.
          </motion.span>
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="block bg-gradient-to-r from-primary via-accent to-[#A78BFA] bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(91,140,255,0.25)]"
          >
            Not Just Papers.
          </motion.span>
        </h1>

        {/* Elegant Descriptive Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed font-normal"
        >
          ResearchMind transforms research papers into connected knowledge using AI, semantic search, knowledge graphs, and intelligent reasoning.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <motion.a
            href="#galaxy-section"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold bg-[#5B8CFF] text-background hover:bg-white hover:text-primary transition-all duration-300 shadow-[0_4px_20px_rgba(91,140,255,0.4)] hover:shadow-[0_4px_25px_rgba(255,255,255,0.4)]"
          >
            Start Researching
            <ArrowRight className="w-4 h-4" />
          </motion.a>
          
          <motion.a
            href="#pipeline-section"
            whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold border border-white/10 bg-transparent text-white transition-all duration-300"
          >
            <Play className="w-4 h-4 text-primary fill-primary" />
            Watch Demo
          </motion.a>
        </motion.div>

        {/* Indicator to scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted text-xs font-mono"
        >
          <span className="tracking-widest uppercase opacity-75">EXPLORE THE UNIVERSE</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </motion.div>
      </div>
    </section>
  );
}
