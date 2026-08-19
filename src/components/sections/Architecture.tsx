"use client";

import React, { useState } from "react";
import {
  Globe,
  ShieldCheck,
  Server,
  Layers,
  Database,
  Bot,
  Zap,
  Radio,
  ArrowRight,
  Info,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface ArchitectureNode {
  id: string;
  name: string;
  category: "Client / Edge" | "Gateway" | "Services" | "Message Stream" | "Data & AI";
  tech: string;
  role: string;
  latency: string;
  throughput: string;
  description: string;
  icon: React.ReactNode;
}

export function Architecture() {
  const [activeNode, setActiveNode] = useState<string>("services");
  const { playHover, playClick } = useSoundEffects();

  const nodes: Record<string, ArchitectureNode> = {
    edge: {
      id: "edge",
      name: "Global Edge & CDN Layer",
      category: "Client / Edge",
      tech: "Cloudflare Workers + Vercel Edge",
      role: "TLS Termination, Static Asset Delivery, DDoS Mitigation, Geolocation Routing",
      latency: "< 15ms TTFB",
      throughput: "Multi-region Global Anycast",
      description:
        "Incoming requests hit localized edge nodes with JWT signature verification, automated rate-limiting, and cached static asset delivery before reaching core microservices.",
      icon: <Globe className="h-5 w-5 text-[#00F0FF]" />,
    },
    gateway: {
      id: "gateway",
      name: "API Gateway & Security Proxy",
      category: "Gateway",
      tech: "Envoy / Traefik + Next.js Server Actions",
      role: "Traffic Orchestration, Auth Validation, Schema Sanitization, Protocol Routing",
      latency: "< 4ms Proxy Overhead",
      throughput: "100,000+ RPS",
      description:
        "Centralized routing proxy enforcing strict OpenAPI/JSON schemas, WebSocket connection upgrades, and gRPC payload transcoding into internal service meshes.",
      icon: <ShieldCheck className="h-5 w-5 text-indigo-400" />,
    },
    services: {
      id: "services",
      name: "Distributed Microservice Mesh",
      category: "Services",
      tech: "Node.js / Bun + Go Microservices + K8s",
      role: "Business Domain Logic, Transaction Orchestration, Asynchronous Job Dispatch",
      latency: "< 12ms Execution",
      throughput: "Auto-scaled Pod Replicas",
      description:
        "Horizontally partitioned containerized services adhering to strict domain boundaries with circuit breakers and automated health checks.",
      icon: <Server className="h-5 w-5 text-emerald-400" />,
    },
    streaming: {
      id: "streaming",
      name: "Event Sourcing & Message Bus",
      category: "Message Stream",
      tech: "Apache Kafka + Redis Streams",
      role: "Deterministic State Mutation, Event Distribution, Asynchronous Task Queue",
      latency: "< 2ms Ingestion",
      throughput: "250,000+ Events/sec",
      description:
        "Immutable write-ahead logging ensuring zero event loss, ordered ledger commits, and decoupled pub/sub notification channels across backend workers.",
      icon: <Radio className="h-5 w-5 text-amber-400" />,
    },
    database: {
      id: "database",
      name: "Relational & Vector Data Lake",
      category: "Data & AI",
      tech: "PostgreSQL (pgvector) + ClickHouse + Redis",
      role: "ACID Ledger Consistency, Vector Embeddings Retrieval, OLAP Telemetry Storage",
      latency: "Sub-40ms Vector / Sub-5ms Key-Val",
      throughput: "Read Replicas + Columnar Sharding",
      description:
        "Tiered storage topology combining ACID-compliant PostgreSQL tables with HNSW vector indices and lightning-fast in-memory caching tiers.",
      icon: <Database className="h-5 w-5 text-violet-400" />,
    },
    ai_pipeline: {
      id: "ai_pipeline",
      name: "AI Autonomous Agent Swarm",
      category: "Data & AI",
      tech: "LangGraph + Python Workers + SSE Streaming",
      role: "Cognitive Reasoning, Document Extraction, Real-Time Token Generation",
      latency: "Sub-50ms First Token",
      throughput: "10,000+ Concurrent Agents",
      description:
        "Asynchronous reasoning loop executing DAG workflows, dynamically selecting tools, and streaming tokens back through bidirectional channels.",
      icon: <Bot className="h-5 w-5 text-[#00F0FF]" />,
    },
  };

  const current = nodes[activeNode] || nodes.services;

  return (
    <section
      id="architecture"
      className="relative w-full bg-[#070707] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 04 TECHNICAL DEPTH & ARCHITECTURE
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              DISTRIBUTED SYSTEM TOPOLOGY
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-xs">
            Interactive visualization of scalable, fault-tolerant enterprise infrastructure.
          </div>
        </div>

        {/* Interactive Diagram Canvas + Spec Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Diagram Flow Nodes */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {Object.values(nodes).map((node, idx) => {
              const isSelected = activeNode === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => {
                    playClick();
                    setActiveNode(node.id);
                  }}
                  onMouseEnter={playHover}
                  className={`group relative flex items-center justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#00F0FF] bg-[#00F0FF]/[0.06] shadow-[0_0_30px_rgba(0,240,255,0.12)]"
                      : "border-white/[0.08] bg-[#0c0c0c] hover:border-white/20 hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? "border-[#00F0FF]/50 bg-[#00F0FF]/20"
                          : "border-white/10 bg-white/[0.03] group-hover:border-white/20"
                      }`}
                    >
                      {node.icon}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-neutral-500 uppercase">
                          LAYER 0{idx + 1}
                        </span>
                        <span className="text-neutral-600">•</span>
                        <span className="font-mono text-[10px] text-[#00F0FF]">
                          {node.category}
                        </span>
                      </div>
                      <div className="font-mono text-base font-bold text-white group-hover:text-white">
                        {node.name}
                      </div>
                      <div className="font-mono text-xs text-neutral-400">
                        {node.tech}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline font-mono text-xs text-neutral-500">
                      {node.latency}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected ? "text-[#00F0FF] translate-x-1" : "text-neutral-600"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Spec Inspector */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-3xl border border-white/15 bg-[#0c0c0c] p-8 shadow-2xl space-y-6">
              {/* Inspector Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-[#00F0FF]" />
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    SPECIFICATION INSPECTOR
                  </span>
                </div>
                <Badge variant="accent" dot>
                  ACTIVE LAYER
                </Badge>
              </div>

              {/* Node Title & Category */}
              <div>
                <div className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
                  {current.category}
                </div>
                <h3 className="font-mono text-2xl font-extrabold text-white mt-1">
                  {current.name}
                </h3>
                <div className="mt-1 font-mono text-xs text-[#00F0FF]">
                  {current.tech}
                </div>
              </div>

              {/* Detailed Description */}
              <p className="text-sm text-neutral-300 leading-relaxed">
                {current.description}
              </p>

              {/* Specs Breakdown Table */}
              <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-black/60 p-4 font-mono text-xs">
                <div className="flex justify-between border-b border-white/[0.06] pb-2">
                  <span className="text-neutral-500">PRIMARY ROLE:</span>
                  <span className="text-neutral-200 text-right max-w-[200px]">{current.role}</span>
                </div>
                <div className="flex justify-between border-b border-white/[0.06] pb-2">
                  <span className="text-neutral-500">TARGET LATENCY:</span>
                  <span className="text-[#00F0FF]">{current.latency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">THROUGHPUT CAPACITY:</span>
                  <span className="text-emerald-400">{current.throughput}</span>
                </div>
              </div>

              {/* Architectural Resilience Guarantee */}
              <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3 text-xs text-emerald-300 font-mono">
                <Zap className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Zero single point of failure • Automated circuit breaking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
