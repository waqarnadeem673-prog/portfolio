"use client";

import React, { useState } from "react";
import { Bot, Sparkles, Terminal, Cpu, ArrowRight, Play, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function FutureTech() {
  const [selectedAgent, setSelectedAgent] = useState<number>(0);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);
  const { playClick, playHover, playSuccess } = useSoundEffects();

  const scenarios = [
    {
      title: "Autonomous Code Refactoring Agent",
      prompt: "Deconstruct monolith user-service into typed Rust/WASM edge functions with zero downtime.",
      steps: [
        "Analyzing AST abstract syntax trees across 42 modules...",
        "Identifying domain boundaries and decoupled SQL queries...",
        "Generating strict TypeScript contracts & WASM bindings...",
        "Simulating 10k parallel requests: 0 regressions, p99 latency reduced by 64%.",
      ],
      result: "STATUS: PASS • 42 modules refactored • Sub-10ms edge execution achieved.",
    },
    {
      title: "Self-Healing Distributed Cache Agent",
      prompt: "Detect multi-region cache stampedes and synthesize dynamic stale-while-revalidate locks.",
      steps: [
        "Monitoring Redis memory fragmentations and hit/miss ratios...",
        "Detecting 14,000 req/sec spike on hot key 'account_balance_v2'...",
        "Deploying dynamic probabilistic early expiration algorithm...",
        "Backpressure dissipated: Cache hit ratio restored to 99.8%.",
      ],
      result: "STATUS: OPTIMIZED • Zero database saturation • Stampede eliminated.",
    },
    {
      title: "Multimodal Vector Retrieval Pipeline",
      prompt: "Index 500,000 technical architecture diagrams with hybrid dense-sparse embeddings.",
      steps: [
        "Ingesting visual diagrams and OCR text tokens...",
        "Computing 1536-dimensional CLIP embeddings...",
        "Constructing HNSW graph with pgvector partitioned buckets...",
        "Search benchmark: 100 queries evaluated in 28ms average latency.",
      ],
      result: "STATUS: READY • 500k documents indexed • Recall accuracy 97.4%.",
    },
  ];

  const handleRun = () => {
    playClick();
    setIsExecuting(true);
    setExecutionOutput(null);

    setTimeout(() => {
      setIsExecuting(false);
      setExecutionOutput(scenarios[selectedAgent].result);
      playSuccess();
    }, 1200);
  };

  const current = scenarios[selectedAgent];

  return (
    <section
      id="future"
      className="relative w-full bg-[#070707] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 08 BUILDING FOR WHAT'S NEXT
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              AI & AUTONOMOUS SYSTEMS
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-xs">
            Designing cognitive pipelines, multi-agent swarms, and intelligent digital infrastructure.
          </div>
        </div>

        {/* Interactive Scenario Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Scenario Switcher */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {scenarios.map((sc, idx) => (
              <button
                key={idx}
                onClick={() => {
                  playClick();
                  setSelectedAgent(idx);
                  setExecutionOutput(null);
                }}
                onMouseEnter={playHover}
                className={`flex flex-col text-left rounded-2xl border p-6 transition-all duration-300 ${
                  selectedAgent === idx
                    ? "border-[#00F0FF] bg-[#00F0FF]/[0.06] shadow-[0_0_30px_rgba(0,240,255,0.12)]"
                    : "border-white/[0.08] bg-[#0c0c0c] hover:border-white/20 hover:bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase">
                    AGENT SIMULATION 0{idx + 1}
                  </span>
                  <Badge variant={selectedAgent === idx ? "accent" : "outline"} size="sm">
                    {selectedAgent === idx ? "SELECTED" : "IDLE"}
                  </Badge>
                </div>
                <div className="font-mono text-base font-bold text-white">
                  {sc.title}
                </div>
                <p className="mt-2 text-xs text-neutral-400 font-mono line-clamp-2">
                  {sc.prompt}
                </p>
              </button>
            ))}
          </div>

          {/* Right Live Terminal Sandbox */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-[#050505] p-6 md:p-8 shadow-2xl space-y-6">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-neutral-400">
                    agent-sandbox.runtime
                  </span>
                </div>
                <button
                  onClick={handleRun}
                  disabled={isExecuting}
                  className="flex items-center gap-2 rounded-lg bg-[#00F0FF] px-4 py-1.5 font-mono text-xs font-bold text-black hover:bg-[#00F0FF]/90 transition-all disabled:opacity-50"
                >
                  {isExecuting ? (
                    <>
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      <span>EXECUTING...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-black" />
                      <span>RUN WORKFLOW</span>
                    </>
                  )}
                </button>
              </div>

              {/* Goal Input Display */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-4 font-mono text-xs space-y-2">
                <div className="text-[10px] text-[#00F0FF] uppercase tracking-wider">
                  &gt; GOAL DISPATCHED TO SWARM
                </div>
                <div className="text-white font-medium">{current.prompt}</div>
              </div>

              {/* Execution Trace Steps */}
              <div className="space-y-3 font-mono text-xs">
                <div className="text-[10px] text-neutral-500 uppercase tracking-wider">
                  EXECUTION TRACE:
                </div>
                {current.steps.map((step, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-3 text-neutral-300">
                    <span className="text-[#00F0FF] font-bold">0{sIdx + 1}.</span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>

              {/* Execution Outcome */}
              {executionOutput && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 font-mono text-xs text-emerald-300 animate-fade-in flex items-center justify-between">
                  <span>{executionOutput}</span>
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
