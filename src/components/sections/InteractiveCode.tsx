"use client";

import React, { useState } from "react";
import { Code2, Check, Copy, Terminal, Play, Cpu, Layers } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function InteractiveCode() {
  const [activeTab, setActiveTab] = useState<"architecture" | "engine" | "benchmark">("architecture");
  const [copied, setCopied] = useState(false);
  const { playClick, playHover } = useSoundEffects();

  const snippets = {
    architecture: `// Distributed High-Throughput Event Sourcing Ledger
import { KafkaProducer, RedisCluster, PostgresClient } from '@core/infrastructure';

export async function processTransaction(tx: SignedTransaction): Promise<SettlementResult> {
  // 1. Verify cryptographic HMAC signature
  await tx.verifySignature();

  // 2. Lockless account partition routing
  const partitionKey = tx.senderAccountId;
  const event = {
    type: 'LEDGER_DEBIT_CREDIT',
    debitAccount: tx.senderAccountId,
    creditAccount: tx.recipientAccountId,
    amount: tx.amount,
    currency: tx.currency,
    timestamp: Date.now()
  };

  // 3. Commit immutable event to partitioned Kafka cluster
  await KafkaProducer.send({
    topic: 'ledger.transactions',
    partition: partitionKey,
    messages: [event]
  });

  // 4. Update in-memory Redis state machine
  const newBalance = await RedisCluster.evalLua(SETTLE_SCRIPT, [tx.senderAccountId, tx.amount]);
  return { status: 'SETTLED', txHash: tx.hash, latencyMs: 14.2 };
}`,
    engine: `// Autonomous Multi-Agent Execution Loop with SSE Streaming
import { LangGraph, VectorStore, ToolRegistry } from '@ai/orchestrator';

export async function* runAutonomousTask(goal: string): AsyncGenerator<AgentEvent> {
  const planner = new DAGPlanner(goal);
  const vectorContext = await VectorStore.similaritySearch(goal, { topK: 5, threshold: 0.88 });

  for await (const node of planner.getTopologicalOrder()) {
    yield { type: 'NODE_EXECUTE', name: node.name, time: performance.now() };

    const response = await node.execute({
      context: vectorContext,
      tools: ToolRegistry.getAvailableTools()
    });

    yield { type: 'TOKEN_STREAM', content: response.outputToken };
  }
}`,
    benchmark: `// Real-Time System Telemetry & Benchmark Ingestion
import { ClickHouse, WorkerPool } from '@systems/telemetry';

export async function ingestTelemetryStream(batch: TelemetryPacket[]): Promise<BenchmarkSummary> {
  const t0 = performance.now();
  
  // Parallel batch decoding across Worker threads
  const decoded = await WorkerPool.dispatch('DECODE_PROTOBUF', batch);

  // Columnar bulk write into ClickHouse with LZ4 compression
  await ClickHouse.insert({
    table: 'iot_sensor_telemetry',
    values: decoded,
    format: 'JSONEachRow'
  });

  const duration = performance.now() - t0;
  return {
    rowsProcessed: batch.length,
    elapsedMs: duration,
    throughput: Math.round(batch.length / (duration / 1000)) + ' events/sec'
  };
}`,
  };

  const copyCode = () => {
    playClick();
    navigator.clipboard.writeText(snippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="code"
      className="relative w-full bg-[#050505] py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 09 PRODUCTION CODE CRAFTSMANSHIP
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              HOW THE SYSTEM IS BUILT
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-xs">
            Clean domain boundaries, strict TypeScript typing, and high-performance algorithms.
          </div>
        </div>

        {/* Code Editor Window */}
        <div className="rounded-3xl border border-white/15 bg-[#0a0a0a] shadow-2xl overflow-hidden">
          {/* Editor Header */}
          <div className="flex flex-wrap items-center justify-between border-b border-white/10 bg-[#070707] px-6 py-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 font-mono text-xs text-neutral-400">
                src/core/{activeTab}.ts
              </span>
            </div>

            {/* Snippet Tabs */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  playClick();
                  setActiveTab("architecture");
                }}
                onMouseEnter={playHover}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeTab === "architecture"
                    ? "bg-white/[0.08] text-[#00F0FF] border border-[#00F0FF]/30 font-bold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                01 Architecture
              </button>
              <button
                onClick={() => {
                  playClick();
                  setActiveTab("engine");
                }}
                onMouseEnter={playHover}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeTab === "engine"
                    ? "bg-white/[0.08] text-[#00F0FF] border border-[#00F0FF]/30 font-bold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                02 AI Engine
              </button>
              <button
                onClick={() => {
                  playClick();
                  setActiveTab("benchmark");
                }}
                onMouseEnter={playHover}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeTab === "benchmark"
                    ? "bg-white/[0.08] text-[#00F0FF] border border-[#00F0FF]/30 font-bold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                03 Telemetry
              </button>

              <button
                onClick={copyCode}
                className="ml-2 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-neutral-400 hover:text-white transition-colors"
                title="Copy code"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "COPIED" : "COPY"}</span>
              </button>
            </div>
          </div>

          {/* Editor Body */}
          <div className="p-6 md:p-8 overflow-x-auto bg-[#070707]">
            <pre className="font-mono text-xs md:text-sm text-neutral-300 leading-relaxed">
              <code>{snippets[activeTab]}</code>
            </pre>
          </div>

          {/* Editor Status Bar */}
          <div className="flex items-center justify-between border-t border-white/10 bg-[#050505] px-6 py-2.5 font-mono text-[11px] text-neutral-500">
            <div className="flex items-center gap-4">
              <span>TYPESCRIPT STRICT MODE</span>
              <span>UTF-8</span>
            </div>
            <div className="flex items-center gap-2 text-[#00F0FF]">
              <Cpu className="h-3.5 w-3.5" />
              <span>V8 ENGINE COMPILED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
