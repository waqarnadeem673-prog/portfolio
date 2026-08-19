"use client";

import React from "react";
import { Layout, Server, Cloud, Cpu, CheckCircle2, ArrowRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export function About() {
  const { playHover } = useSoundEffects();

  const iconMap: Record<string, React.ReactNode> = {
    Layout: <Layout className="h-5 w-5 text-[#00F0FF]" />,
    Server: <Server className="h-5 w-5 text-indigo-400" />,
    Cloud: <Cloud className="h-5 w-5 text-emerald-400" />,
    Cpu: <Cpu className="h-5 w-5 text-violet-400" />,
  };

  return (
    <section
      id="about"
      className="relative w-full bg-[#050505] py-24 md:py-36 px-6 md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00F0FF] uppercase">
                // 01 ARCHITECTURAL IDENTITY
              </span>
            </div>
            <h2 className="font-mono text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
              ENGINEERING AT THE EDGE OF SCALE
            </h2>
          </div>
          <div className="font-mono text-xs text-neutral-400 max-w-xs">
            10+ years transforming complex technical requirements into high-availability systems.
          </div>
        </div>

        {/* Narrative & Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 space-y-6 text-neutral-300 leading-relaxed text-base sm:text-lg">
            <p className="font-mono text-xl sm:text-2xl font-bold text-white leading-snug">
              {profileData.aboutNarrative.intro}
            </p>
            <p className="text-neutral-400 text-base">
              {profileData.aboutNarrative.body1}
            </p>
            <p className="text-neutral-400 text-base">
              {profileData.aboutNarrative.body2}
            </p>

            <div className="pt-4 flex flex-wrap gap-2">
              <Badge variant="default">Microservices</Badge>
              <Badge variant="default">Event Sourcing</Badge>
              <Badge variant="default">Next.js RSC</Badge>
              <Badge variant="default">pgvector</Badge>
              <Badge variant="default">Kubernetes</Badge>
              <Badge variant="default">Zero-Lock Ledgers</Badge>
            </div>
          </div>

          {/* Right Core Competency Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileData.aboutNarrative.focusAreas.map((item, idx) => (
              <div
                key={idx}
                onMouseEnter={playHover}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#00F0FF]/40 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(0,240,255,0.1)]"
              >
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] group-hover:border-[#00F0FF]/40 group-hover:bg-[#00F0FF]/10 transition-colors">
                    {iconMap[item.icon] || <CheckCircle2 className="h-5 w-5 text-[#00F0FF]" />}
                  </div>
                  <h3 className="font-mono text-base font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1 font-mono text-[11px] text-neutral-500 uppercase tracking-widest group-hover:text-neutral-300">
                  <span>CAPABILITY PILLAR 0{idx + 1}</span>
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#00F0FF]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
