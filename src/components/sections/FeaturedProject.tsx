"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, ExternalLink, Sparkles, Terminal, Layers } from "lucide-react";
import { projectsData } from "@/data/projects";
import { registerGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { Magnetic } from "@/components/animations/Magnetic";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function FeaturedProject() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { playHover, playClick } = useSoundEffects();

  const featured = projectsData.find((p) => p.featured) || projectsData[0];

  useEffect(() => {
    registerGSAP();
    if (reducedMotion || !containerRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        {
          scale: 0.9,
          borderRadius: "32px",
        },
        {
          scale: 1,
          borderRadius: "16px",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "center 50%",
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#050505] py-20 px-6 md:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-[1px] w-6 bg-[#00F0FF]" />
            <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
              // SIGNATURE SYSTEM ARCHITECTURE
            </span>
          </div>
          <span className="font-mono text-xs text-neutral-500 uppercase">
            PROJECT {featured.number} / FEATURED
          </span>
        </div>

        {/* Expanding Showcase Frame */}
        <div
          ref={cardRef}
          onMouseEnter={playHover}
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0c0c0c] via-[#080808] to-[#040404] p-8 md:p-14 shadow-[0_0_80px_rgba(0,0,0,0.9)] transition-all duration-300 hover:border-[#00F0FF]/40"
        >
          {/* Background Ambient Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#00F0FF]/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="accent" dot>
                  {featured.category}
                </Badge>
                <span className="font-mono text-xs text-neutral-400">
                  {featured.year} // {featured.role}
                </span>
              </div>

              <h3 className="font-mono text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight leading-tight">
                {featured.title}
              </h3>

              <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed">
                {featured.description}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/[0.08] py-4 my-6">
                {featured.metrics.map((m, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="font-mono text-xl sm:text-2xl font-bold text-[#00F0FF]">
                      {m.value}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-500 uppercase mt-0.5">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {featured.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.3}>
                  <Link
                    href={`/work/${featured.slug}`}
                    onClick={() => playClick()}
                    data-cursor="CASE STUDY"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 font-mono text-xs font-bold text-black transition-all hover:bg-[#00F0FF] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]"
                  >
                    <span>EXPLORE ARCHITECTURE CASE STUDY</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </Link>
                </Magnetic>

                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="DEMO"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3.5 font-mono text-xs text-neutral-300 hover:text-white hover:border-[#00F0FF]/40 transition-colors"
                  >
                    <span>LIVE PREVIEW</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Interactive Architecture Spec Graphic */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="rounded-2xl border border-white/10 bg-[#070707] p-6 shadow-2xl space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-[#00F0FF]" />
                    <span className="text-neutral-300 font-bold">SYSTEM_SPEC.DAG</span>
                  </div>
                  <span className="text-[10px] text-emerald-400">● LIVE RUNNER</span>
                </div>

                <div className="space-y-3 text-neutral-400 text-[11px] leading-relaxed">
                  <div className="flex items-start gap-2">
                    <span className="text-[#00F0FF]">&gt;</span>
                    <span>Multi-Agent Async Event Bus on Redis Streams (Cluster)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#00F0FF]">&gt;</span>
                    <span>HNSW Vector Indexing on pgvector (38ms latency target)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#00F0FF]">&gt;</span>
                    <span>Server-Sent Events with optimistic React state rollback</span>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/[0.08] bg-black/50 p-3">
                  <div className="text-[10px] text-neutral-500 mb-1">SYSTEM FLOW SUMMARY</div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-300">
                    <div>Throughput: 2.4M tok/min</div>
                    <div>Active Agents: 10,000+</div>
                    <div>State Store: Postgres + Prisma</div>
                    <div>Reliability: 99.98%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
