import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import KnowledgeGalaxy from "@/components/KnowledgeGalaxy";
import ReasoningPipeline from "@/components/ReasoningPipeline";
import DashboardSimulation from "@/components/DashboardSimulation";
import Sections from "@/components/Sections";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-background text-[#F8FAFC]">
      {/* Immersive background stars grid */}
      <div className="fixed inset-0 pointer-events-none lab-dot-grid opacity-10" />

      {/* Laboratory Control Bar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Main interactive presentation flow */}
      <main className="w-full flex-1">
        
        {/* Interactive Knowledge Galaxy */}
        <KnowledgeGalaxy />

        {/* Cognitive Ingestion/Reasoning Pipeline */}
        <ReasoningPipeline />

        {/* Live Lab Workspace Mockup */}
        <DashboardSimulation />

        {/* Peer Reviews, Subscriptions, Accordion FAQ, Telemetry Footer */}
        <Sections />

      </main>
    </div>
  );
}
