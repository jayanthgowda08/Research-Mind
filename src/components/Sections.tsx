"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, HelpCircle, Activity, Globe, MessageSquare, Terminal, ChevronRight } from "lucide-react";

// Testimonials Data
const testimonials = [
  {
    quote: "ResearchMind completely transformed how our lab synthesizes new publications. We resolved a bottleneck in drug candidate discovery by mapping connected pathways that simple keyword searches had missed entirely.",
    author: "Dr. Elena Rostova",
    role: "Lead Biochemist, Stanford Stanford Bio-Hub",
    avatar: "bg-gradient-to-br from-primary to-accent"
  },
  {
    quote: "The Reasoning Pipeline's vector embeddings are incredibly precise. I can upload five disparate papers on climate modeling and instantly extract a cohesive, cross-referenced timeline of empirical results.",
    author: "Prof. Marcus Vance",
    role: "Director of Research, MIT Climate Initiative",
    avatar: "bg-gradient-to-br from-success to-primary"
  },
  {
    quote: "Entering ResearchMind feels less like using software and more like entering a high-fidelity laboratory workspace. It bridges the gap between raw data and cognitive insight.",
    author: "Sarah Jenkins",
    role: "Principal AI Engineer, OpenAI Reasoning Team",
    avatar: "bg-gradient-to-br from-accent to-[#A78BFA]"
  }
];

// Pricing Data
const pricingTiers = [
  {
    name: "Sandboxed Lab",
    price: "0",
    desc: "Experience the universe of human knowledge boundaries.",
    features: [
      "Access to open Knowledge Galaxy",
      "5 manuscript uploads per month",
      "Standard vector mappings",
      "Community log support"
    ],
    cta: "Access Sandbox",
    popular: false
  },
  {
    name: "Principal Investigator",
    price: "29",
    desc: "Power your daily research workflow with automated cognitive synthesis.",
    features: [
      "Unlimited manuscript uploads",
      "Continuous Co-Pilot reasoning logs",
      "Cross-graph contradiction search",
      "Custom citation formats export",
      "Prioritized GPU ingestion priority"
    ],
    cta: "Initialize Workspace",
    popular: true
  },
  {
    name: "Institution / Enterprise",
    price: "Custom",
    desc: "Connect your lab's private repository with enterprise-grade compute.",
    features: [
      "SSO & private secure storage",
      "Custom local-only LLM models integrations",
      "Dedicated high-throughput GPU nodes",
      "Advanced API querying endpoints",
      "Dedicated support scientists"
    ],
    cta: "Establish Link",
    popular: false
  }
];

// FAQs Data
const faqs = [
  {
    question: "How does the Knowledge Galaxy differ from typical keyword-based searches?",
    answer: "Traditional engines match exact text strings, missing semantic overlap. ResearchMind models semantic content into a 1536-dimensional vector space. The Knowledge Galaxy charts papers, datasets, authors, and methodologies based on conceptual distance, highlighting indirect correlations and citations."
  },
  {
    question: "Is my uploaded research data safe and secure?",
    answer: "Completely. All data uploaded in the laboratory workspace is encrypted in transit and at rest. For Principal Investigators and Institution tiers, you can configure workspace silos, ensuring your private drafts, findings, and notes are never used in training sets."
  },
  {
    question: "Can I host ResearchMind on my lab's private local cluster?",
    answer: "Yes. Our Enterprise tier offers an on-premise installation package compatible with local slurm clusters, private AWS/GCP buckets, or air-gapped laboratory networks. It connects seamlessly with local inference endpoints like vLLM."
  },
  {
    question: "How is the automated Literature Review generated?",
    answer: "Once a collection of source manuscripts is vectorized in your Workspace folder, the co-pilot synthesizes a markdown draft. It extracts key methodologies, compares quantitative results, reports conflicting findings, and embeds citation anchors."
  }
];

export default function Sections() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      {/* 1. TESTIMONIALS SECTION */}
      <section className="py-24 px-4 bg-[#0B0F14] border-t border-white/5 flex flex-col items-center">
        <div className="w-full max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#7C3AED] font-mono uppercase block mb-2">
              PEER REVIEWED
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Tested by the Frontier
            </h2>
            <p className="text-muted max-w-xl mx-auto text-sm">
              Discover how leading researchers and engineering labs leverage the platform to accelerate discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="p-6 rounded-xl border border-white/5 bg-[#161B22]/30 backdrop-blur-sm flex flex-col justify-between"
              >
                <p className="text-sm text-muted leading-relaxed italic mb-8">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${t.avatar} flex-shrink-0 opacity-80`} />
                  <div>
                    <h4 className="text-xs font-bold text-white">{t.author}</h4>
                    <span className="text-[10px] text-primary font-mono">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PRICING SECTION */}
      <section id="pricing-section" className="py-24 px-4 bg-[#0B0F14]/90 border-t border-white/5 flex flex-col items-center">
        <div className="w-full max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-[#5B8CFF] font-mono uppercase block mb-2">
              SCALING ACCESS
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Access the Future of Research
            </h2>
            <p className="text-muted max-w-xl mx-auto text-sm mb-8">
              Choose the computational scale required for your laboratory exploration pipeline.
            </p>

            {/* Toggle pricing */}
            <div className="inline-flex items-center gap-2 px-1 py-1 rounded-lg border border-white/10 bg-[#161B22]/50">
              <button
                onClick={() => setIsYearly(false)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  !isYearly ? "bg-[#5B8CFF] text-[#0B0F14]" : "text-muted hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  isYearly ? "bg-[#5B8CFF] text-[#0B0F14]" : "text-muted hover:text-white"
                }`}
              >
                Yearly (-20%)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {pricingTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-xl border flex flex-col justify-between relative ${
                  tier.popular
                    ? "border-[#7C3AED] bg-[#7C3AED]/5 glow-accent"
                    : "border-white/5 bg-[#161B22]/20"
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#7C3AED] text-white text-[9px] font-bold font-mono tracking-widest uppercase">
                    MOST POPULAR
                  </span>
                )}
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{tier.name}</h3>
                  <p className="text-xs text-muted leading-relaxed mb-6">{tier.desc}</p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-extrabold text-white">
                      {tier.price !== "Custom" && "$"}
                      {tier.price === "Custom"
                        ? "Custom"
                        : isYearly
                        ? Math.floor(parseInt(tier.price) * 0.8)
                        : tier.price}
                    </span>
                    {tier.price !== "Custom" && (
                      <span className="text-xs text-muted font-mono">/ month</span>
                    )}
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-muted leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full py-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 ${
                    tier.popular
                      ? "bg-[#7C3AED] text-white hover:bg-white hover:text-accent hover:shadow-[0_4px_20px_rgba(124,58,237,0.4)]"
                      : "border border-white/10 hover:bg-white/5 text-white"
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FAQ SECTION (Apple Elegant Accordions) */}
      <section id="faq-section" className="py-24 px-4 bg-[#0B0F14] border-t border-white/5 flex flex-col items-center">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#7C3AED] font-mono uppercase block mb-2">
              FAQ
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Laboratory Logs & Ledger
            </h2>
            <p className="text-muted text-sm max-w-xl mx-auto">
              Answers regarding vector mappings, hardware requirements, and data storage compliance.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-white/5 bg-[#161B22]/10 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="text-sm font-bold text-white">{faq.question}</span>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                      <ChevronRight className="w-4 h-4 text-muted" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-2 text-xs text-muted leading-relaxed border-t border-white/5 bg-black/10">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FOOTER & REAL-TIME SYSTEM TELEMETRY */}
      <footer className="w-full bg-[#0B0F14] border-t border-white/10 px-6 py-12 flex flex-col items-center">
        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand block */}
          <div className="space-y-4">
            <span className="font-extrabold tracking-tight text-lg text-white">ResearchMind</span>
            <p className="text-xs text-muted leading-relaxed max-w-xs">
              Next-generation scientific knowledge discovery platform mapping human research boundaries with advanced semantic models.
            </p>
          </div>

          {/* Nav links col 1 */}
          <div className="flex flex-col gap-2.5 text-xs text-muted">
            <span className="font-bold text-white uppercase tracking-wider text-[10px] font-mono mb-2">// COGNITIVE PLATFORM</span>
            <a href="#galaxy-section" className="hover:text-primary transition-colors">Knowledge Galaxy</a>
            <a href="#pipeline-section" className="hover:text-primary transition-colors">Reasoning Engine</a>
            <a href="#dashboard-section" className="hover:text-primary transition-colors">Workspace</a>
            <a href="#pricing-section" className="hover:text-primary transition-colors">Lab Costs</a>
          </div>

          {/* Nav links col 2 */}
          <div className="flex flex-col gap-2.5 text-xs text-muted">
            <span className="font-bold text-white uppercase tracking-wider text-[10px] font-mono mb-2">// DOCUMENTATION</span>
            <a href="#" className="hover:text-primary transition-colors">API Specs</a>
            <a href="#" className="hover:text-primary transition-colors">Vector Schemas</a>
            <a href="#" className="hover:text-primary transition-colors">SLURM Deployment</a>
            <a href="#" className="hover:text-primary transition-colors">Data Security</a>
          </div>

          {/* Legal / Contact */}
          <div className="flex flex-col gap-2.5 text-xs text-muted">
            <span className="font-bold text-white uppercase tracking-wider text-[10px] font-mono mb-2">// LEGAL & LOGISTICS</span>
            <a href="#" className="hover:text-primary transition-colors">Compliance Log</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Silos</a>
            <a href="mailto:support@researchmind.ai" className="hover:text-primary transition-colors">support@researchmind.ai</a>
          </div>
        </div>

        {/* Live Lab System Telemetry Panel */}
        <div className="w-full max-w-7xl border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-[10px] font-mono text-muted">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-success" />
              <span>TELEMETRY: ALL SERVICES OPTIMAL</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-primary" />
              <span>LATENCY: 42MS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span>COGNITIVE ENGINE: v2.4-GRPO</span>
            </div>
          </div>

          <span className="text-[10px] font-mono text-muted">
            &copy; {new Date().getFullYear()} ResearchMind AI Inc. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  );
}
