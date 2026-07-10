"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, MessageSquare, Terminal, ChevronRight, CornerDownLeft, Sparkles, Check, X, ShieldAlert, Cpu } from "lucide-react";

interface Document {
  id: string;
  name: string;
  title: string;
  authors: string;
  content: string;
  originalText: string;
  diffText: string;
  highlightText: string;
}

const mockDocs: Document[] = [
  {
    id: "deepseek",
    name: "DeepSeek_R1.pdf",
    title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
    authors: "DeepSeek AI (2025)",
    content: "We introduce DeepSeek-R1-Zero and DeepSeek-R1. DeepSeek-R1-Zero is trained via pure reinforcement learning (RL) without supervised fine-tuning (SFT) as a baseline. The model develops reasoning capabilities including self-correction, planning, and writing detailed steps during the reasoning process. DeepSeek-R1 achieves performance matching OpenAI o1 on math, coding, and logical reasoning benchmarks. To enhance readability, we utilize Group Relative Policy Optimization (GRPO) which significantly saves memory costs compared to traditional actor-critic models.",
    highlightText: "Group Relative Policy Optimization (GRPO) which significantly saves memory costs",
    originalText: "To enhance readability, we utilize Group Relative Policy Optimization (GRPO) which significantly saves memory costs compared to traditional actor-critic models.",
    diffText: "To improve memory usage, we apply a new reinforcement policy named GRPO. This algorithm calculates rewards across sample groups, removing the need for a separate critic model and cutting GPU overhead by 70%."
  },
  {
    id: "attention",
    name: "Attention_Is_All_You_Need.pdf",
    title: "Attention Is All You Need",
    authors: "Vaswani et al. (2017)",
    content: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks in an encoder-decoder configuration. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments show these models to be superior in quality while being more parallelizable and requiring significantly less time to train. The self-attention layer relates different positions of a single sequence in order to compute a representation of the sequence.",
    highlightText: "dispensing with recurrence and convolutions entirely",
    originalText: "We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
    diffText: "We introduce the Transformer, a novel framework constructed entirely from self-attention blocks. It completely bypasses sequential RNN/CNN loops, allowing full training parallelization."
  }
];

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
  citations?: string[];
}

export default function DashboardSimulation() {
  const [activeDoc, setActiveDoc] = useState<Document>(mockDocs[0]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Workspace loaded. Select highlighted text to trigger the inline Cursor AI diff editor, or run commands in the terminal console below.",
    }
  ]);
  
  // Cursor inline diff states
  const [isEditing, setIsEditing] = useState(false);
  const [promptInput, setPromptInput] = useState("");
  const [diffApplied, setDiffApplied] = useState(false);
  const [isGeneratingDiff, setIsGeneratingDiff] = useState(false);
  const [docTextState, setDocTextState] = useState<"original" | "diff" | "editing">("original");

  // Terminal stats
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "researchmind init --workspace=98402",
    "Loading local index database... Done [14.8M nodes]",
    "Synched with cognitive cluster (GRPO engine v2.4)",
    "Ready for instruction input."
  ]);
  const [terminalInput, setTerminalInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  // Auto scroll terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalLogs]);

  // Handle document switch reset
  useEffect(() => {
    setIsEditing(false);
    setDiffApplied(false);
    setDocTextState("original");
    setPromptInput("");
  }, [activeDoc]);

  // Trigger terminal command
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim();
    setTerminalLogs((prev) => [...prev, `> ${cmd}`]);
    setTerminalInput("");

    // Simulate terminal outputs
    setTimeout(() => {
      if (cmd.startsWith("/index")) {
        setTerminalLogs((prev) => [
          ...prev,
          "Scanning local folder...",
          "Found 4 files.",
          "Indexing complete. +14,803 connections resolved."
        ]);
      } else if (cmd.startsWith("/explain")) {
        setTerminalLogs((prev) => [
          ...prev,
          `Analyzing context: "${activeDoc.name}"`,
          "Loading model parameters... Done.",
          "Tokens processed: 182 // Similarity Score: 0.942"
        ]);
      } else if (cmd.startsWith("/clear")) {
        setTerminalLogs([]);
      } else {
        setTerminalLogs((prev) => [
          ...prev,
          `Executing task: ${cmd}`,
          "Reasoning route planned. Connection established.",
          "Check Co-Pilot console for synthesized breakdown output."
        ]);
        
        // Push result to chat sidebar
        setChatMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: `Output for terminal task [${cmd}]: The local context has been mapped into the vector space. The current node matches mathematical structures in ${activeDoc.name}.`,
            citations: [activeDoc.name]
          }
        ]);
      }
    }, 400);
  };

  const handlePresetQuery = (query: string, replyText: string, citations: string[]) => {
    if (isTyping) return;
    setChatMessages((prev) => [...prev, { sender: "user", text: query }]);
    setIsTyping(true);

    setTimeout(() => {
      let currentIdx = 0;
      const speed = 10;
      setChatMessages((prev) => [...prev, { sender: "bot", text: "", citations }]);
      
      const interval = setInterval(() => {
        if (currentIdx < replyText.length) {
          setChatMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last && last.sender === "bot") {
              last.text = replyText.slice(0, currentIdx + 1);
            }
            return next;
          });
          currentIdx++;
        } else {
          setIsTyping(false);
          clearInterval(interval);
        }
      }, speed);
    }, 800);
  };

  // Trigger inline editing
  const triggerInlineEdit = () => {
    setIsEditing(true);
    setDocTextState("editing");
  };

  const handleGenerateDiffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setIsGeneratingDiff(true);
    
    setTimeout(() => {
      setIsGeneratingDiff(false);
      setDocTextState("diff");
    }, 1500);
  };

  const acceptDiff = () => {
    setDiffApplied(true);
    setDocTextState("original");
    setIsEditing(false);
    
    // Log to chat
    setChatMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: `Inline prompt "${promptInput}" applied successfully. Modified the reader document context in-memory.`,
        citations: [activeDoc.name]
      }
    ]);
  };

  const rejectDiff = () => {
    setDocTextState("original");
    setIsEditing(false);
    setPromptInput("");
  };

  return (
    <section id="dashboard-section" className="relative min-h-screen py-24 px-4 bg-[#0B0F14] border-t border-white/5 flex flex-col items-center justify-center">
      <div className="w-full max-w-7xl mb-12 text-center">
        <span className="text-xs font-semibold tracking-widest text-[#7C3AED] font-mono uppercase block mb-2">
          INNOVATIVE INTERACTIONS
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          Live Laboratory Dashboard
        </h2>
        <p className="text-muted max-w-xl mx-auto text-sm leading-relaxed">
          Test Cursor-style inline AI code diffs inside the paper reader, or execute scripts inside the active laboratory command-line terminal.
        </p>
      </div>

      {/* Simulator Wrapper Window */}
      <div className="w-full max-w-7xl rounded-2xl border border-white/10 bg-[#161B22]/30 backdrop-blur-md overflow-hidden flex flex-col shadow-2xl">
        
        {/* Mock Browser Header (Arc/Apple inspired) */}
        <div className="px-6 py-3 border-b border-white/10 bg-[#0B0F14]/50 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56] opacity-75" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E] opacity-75" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F] opacity-75" />
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#161B22]/80 border border-white/5 w-96 text-xs text-muted font-mono justify-center">
            <Cpu className="w-3.5 h-3.5 text-primary" />
            <span className="text-glow">lab.researchmind.ai/workspace/cluster-98402</span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-success bg-success/5 border border-success/20 px-2 py-0.5 rounded">
            <span className="w-1.5 h-1.5 bg-success rounded-full animate-ping" />
            <span>CONNECTED TO GPU_0</span>
          </div>
        </div>

        {/* Dashboard Grid Workspace */}
        <div className="flex flex-col lg:flex-row h-[580px] items-stretch">
          
          {/* Column 1: Source Index Sidebar + Lab Terminal Console */}
          <div className="w-full lg:w-64 border-r border-white/10 bg-[#0B0F14]/40 flex flex-col justify-between overflow-hidden h-full">
            {/* Top portion: Folder Tree */}
            <div className="p-4 flex-1 overflow-y-auto space-y-4">
              <div className="text-[11px] font-mono text-muted uppercase tracking-wider pb-2 border-b border-white/5">
                WORKSPACE PAPERS
              </div>

              <div className="space-y-1">
                {mockDocs.map((doc) => {
                  const isActive = activeDoc.id === doc.id;
                  return (
                    <button
                      key={doc.id}
                      onClick={() => setActiveDoc(doc)}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs font-mono transition-all ${
                        isActive
                          ? "bg-primary/10 border border-primary/20 text-primary"
                          : "text-muted hover:bg-white/5 hover:text-white border border-transparent"
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{doc.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom portion: Interactive Lab Terminal */}
            <div className="border-t border-white/10 bg-black/30 p-4 h-60 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted uppercase tracking-widest pb-1 border-b border-white/5">
                <Terminal className="w-3 h-3 text-primary" />
                <span>Lab Command Terminal</span>
              </div>

              <div className="flex-1 overflow-y-auto font-mono text-[9px] text-[#A78BFA] space-y-1.5 py-3 pr-1">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed whitespace-pre-wrap break-all">
                    {log}
                  </div>
                ))}
                <div ref={terminalEndRef} />
              </div>

              <form onSubmit={handleTerminalSubmit} className="flex gap-1 items-center border border-white/10 rounded px-2 py-1 bg-[#0B0F14]">
                <span className="text-[10px] text-muted font-mono">&gt;</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="Type /explain or /index..."
                  className="flex-1 bg-transparent border-none text-[10px] font-mono text-white placeholder-muted focus:outline-none"
                />
                <button type="submit" className="text-muted hover:text-white" title="Run command">
                  <CornerDownLeft className="w-3 h-3" />
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Document Reader (With Cursor Inline Diff Simulator) */}
          <div className="flex-1 border-r border-white/10 bg-[#161B22]/10 p-6 flex flex-col justify-between overflow-y-auto relative">
            <div>
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white leading-snug">{activeDoc.title}</h3>
                <span className="text-xs text-primary font-mono">{activeDoc.authors}</span>
              </div>

              {/* Document Paragraph block */}
              <div className="relative text-sm text-[#E2E8F0] leading-relaxed select-text font-normal space-y-4 pt-4 border-t border-white/5">
                
                {/* Paragraph Content Rendered based on Diff States */}
                {docTextState === "original" && (
                  <p>
                    {activeDoc.content.replace(activeDoc.originalText, "")}
                    {diffApplied ? (
                      <span className="text-success border-b border-success/30 font-semibold">
                        {activeDoc.diffText}
                      </span>
                    ) : (
                      <span
                        onClick={triggerInlineEdit}
                        className="bg-primary/20 hover:bg-primary/45 border-b border-primary text-[#F8FAFC] px-1 cursor-pointer transition-colors relative font-semibold"
                        title="Click to trigger Cursor AI Diff Editor"
                      >
                        {activeDoc.originalText}
                      </span>
                    )}
                  </p>
                )}

                {docTextState === "editing" && (
                  <div>
                    <p className="opacity-40">
                      {activeDoc.content.replace(activeDoc.originalText, "")}
                      <span className="border-b border-dashed border-primary bg-primary/5">
                        {activeDoc.originalText}
                      </span>
                    </p>
                    
                    {/* Inline Cursor Input box floating inside text editor */}
                    <div className="mt-4 p-4 rounded-xl border border-primary bg-[#0B0F14]/90 shadow-2xl max-w-lg">
                      <div className="flex items-center gap-1.5 mb-2 text-[#5B8CFF] text-[10px] font-mono">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        <span>CURSOR INLINE AI CO-PILOT</span>
                      </div>
                      
                      <form onSubmit={handleGenerateDiffSubmit} className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={promptInput}
                          onChange={(e) => setPromptInput(e.target.value)}
                          placeholder="Explain this complex algorithm in simple terms..."
                          className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-1.5 text-xs text-white placeholder-muted focus:outline-none focus:border-primary"
                        />
                        <button
                          type="submit"
                          disabled={isGeneratingDiff}
                          className="px-3 py-1.5 bg-primary text-[#0B0F14] text-xs font-bold rounded hover:bg-white transition-colors"
                        >
                          {isGeneratingDiff ? "Generating..." : "Generate Diff"}
                        </button>
                      </form>
                    </div>
                  </div>
                )}

                {docTextState === "diff" && (
                  <div>
                    <p className="opacity-40">{activeDoc.content.replace(activeDoc.originalText, "")}</p>
                    
                    {/* Visual Diff rendering */}
                    <div className="my-4 border border-[#EF4444]/20 rounded-xl overflow-hidden font-mono text-xs">
                      {/* Deleted line (Red) */}
                      <div className="bg-[#EF4444]/10 border-b border-[#EF4444]/10 p-3 text-[#EF4444] line-through flex items-start gap-2">
                        <span>-</span>
                        <span>{activeDoc.originalText}</span>
                      </div>
                      {/* Added line (Green) */}
                      <div className="bg-[#10B981]/10 p-3 text-[#10B981] flex items-start gap-2">
                        <span>+</span>
                        <span>{activeDoc.diffText}</span>
                      </div>
                    </div>

                    {/* Cursor Accept/Reject HUD floating */}
                    <div className="flex gap-2 items-center bg-[#0B0F14] border border-white/10 p-2.5 rounded-lg max-w-xs shadow-2xl">
                      <span className="text-[10px] font-mono text-muted mr-2">CURSOR LENS:</span>
                      <button
                        onClick={acceptDiff}
                        className="px-2.5 py-1 rounded bg-[#10B981] text-[#0B0F14] text-[10px] font-bold hover:bg-white flex items-center gap-1 transition-colors"
                      >
                        <Check className="w-3 h-3" /> Accept (Tab)
                      </button>
                      <button
                        onClick={rejectDiff}
                        className="px-2.5 py-1 rounded border border-white/10 text-muted hover:text-white text-[10px] flex items-center gap-1 transition-colors"
                      >
                        <X className="w-3 h-3" /> Reject (Esc)
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>

            <div className="text-[10px] font-mono text-muted border-t border-white/5 pt-4 flex justify-between">
              <span>CLICK HIGHLIGHTED BLUE TEXT TO TRIGGER SIMULATED CURSOR DIFF EDITS</span>
              <span>INDEX: SECTION_3.2</span>
            </div>
          </div>

          {/* Column 3: Co-Pilot reasoning chat */}
          <div className="w-full lg:w-96 bg-[#0B0F14]/30 flex flex-col justify-between p-4 overflow-hidden h-full">
            <div className="flex items-center gap-2 pb-3 border-b border-white/10">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold font-mono uppercase text-white">Co-Pilot Reasoning Log</span>
            </div>

            {/* Message log wrapper */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 text-xs font-mono">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col max-w-[90%] p-3 rounded-lg border leading-relaxed ${
                    msg.sender === "user"
                      ? "ml-auto bg-primary/10 border-primary/20 text-primary"
                      : "bg-white/5 border-white/5 text-muted"
                  }`}
                >
                  <span className="text-[9px] text-[#A78BFA] font-bold mb-1">
                    {msg.sender === "user" ? "USER" : "CO-PILOT"}
                  </span>
                  <p>{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-white/5 flex flex-wrap gap-1">
                      {msg.citations.map((c, i) => (
                        <span key={i} className="text-[8px] bg-white/10 px-1 rounded text-white flex items-center gap-1">
                          <FileText className="w-2.5 h-2.5 text-primary" /> {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col max-w-[80%] p-3 rounded-lg border bg-white/5 border-white/5 text-muted">
                  <span className="text-[9px] text-[#A78BFA] font-bold mb-1">CO-PILOT</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Presets query selector grid */}
            <div className="space-y-2 border-t border-white/10 pt-4">
              <span className="text-[9px] font-mono text-muted uppercase tracking-widest block mb-1">PRESET CONSOLE CHECKS</span>
              <div className="grid grid-cols-1 gap-1.5">
                <button
                  onClick={() =>
                    handlePresetQuery(
                      "Find contradictions in climate or training methodology indexes.",
                      "Scanning the current workspace, we identify a logical mismatch: Vaswani et al. argues sequence learning is optimized through attention parallelism. In contrast, standard adaptive optimization moments in Adam presume learning rates are rescaled diagonally. This causes weight limits when learning rate bounds are too small.",
                      ["Attention_Is_All_You_Need.pdf", "Adam_Optimization.pdf"]
                    )
                  }
                  className="w-full text-left p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-[10px] text-white transition-colors truncate font-mono"
                >
                  Find contradictions in indexes
                </button>
                <button
                  onClick={() =>
                    handlePresetQuery(
                      "Compare DeepSeek-R1 GRPO memory limits.",
                      "DeepSeek-R1 implements Group Relative Policy Optimization (GRPO). While traditional models use actor-critic training, GRPO generates sample outputs per group, replacing the separate critic. This aligns reasoning accuracy with OpenAI o1 while decreasing memory usage by 70%.",
                      ["DeepSeek_R1.pdf"]
                    )
                  }
                  className="w-full text-left p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-[10px] text-white transition-colors truncate font-mono"
                >
                  Compare GRPO memory limits
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
